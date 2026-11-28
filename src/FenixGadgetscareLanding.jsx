import { createElement, useEffect, useState } from "react";
import {
  ArrowDownRight, ArrowRight, BatteryCharging, Check, ChevronDown, Clock3,
  Cpu, Headphones, Laptop, MapPin, Menu, MessageCircle, Monitor, Phone,
  ShieldCheck, Smartphone, Sparkles, Tablet, Wrench, X,
} from "lucide-react";

const PHONE = "919566886679";
const PHONE_DISPLAY = "95668 86679";
const MAPS = "https://maps.app.goo.gl/EhvYQzZy8WRfv4Uj9";
const SHEETS_ENDPOINT = import.meta.env.VITE_GOOGLE_SHEETS_ENDPOINT || "";
const whatsapp = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const services = [
  [Smartphone, "Mobile repair", "Screen, battery, charging, camera and software support."],
  [Laptop, "Laptop service", "Diagnostics, repairs and upgrades for everyday laptops."],
  [Cpu, "Chip-level repair", "Board-level diagnosis and repair, where applicable."],
  [Tablet, "iPad & tablet", "Display, battery, charging and performance support."],
  [Monitor, "Desktop support", "Troubleshooting, component upgrades and repairs."],
  [Headphones, "Accessories & more", "Help with common gadget and connectivity issues."],
];

const posts = [
  { tag: "DEVICE CARE", title: "5 signs your phone battery needs attention", copy: "Unexpected shutdowns, heat and fast battery drain can all be useful clues.", date: "Device care · 4 min read" },
  { tag: "IPHONE GUIDE", title: "What to do when your iPhone screen is damaged", copy: "A few practical steps can help protect your data and device while you arrange service.", date: "iPhone guide · 3 min read" },
  { tag: "PROTECTION", title: "ADLD and extended warranty, explained", copy: "Understand the difference between accidental damage cover and extended warranty.", date: "Protection · 5 min read" },
];

function BlogPage({ onHome, onBooking }) {
  return <main className="blog-page">
    <header className="site-header"><a className="brand" href="#home" onClick={onHome}><img className="brand-logo" src={`${import.meta.env.BASE_URL}fenix-official-logo.jpg`} alt="Fenix Gadgets Care"/></a><a href="#home" className="nav-call" onClick={onHome}>Back to home <ArrowRight size={16}/></a></header>
    <section className="blog-hero"><p className="eyebrow"><Sparkles size={15}/> THE FENIX JOURNAL</p><h1>Better care for<br/><em>everyday tech.</em></h1><p>Useful guides for keeping your devices working, understanding repairs and choosing protection.</p></section>
    <section className="blog-list section"><p className="section-kicker">LATEST GUIDES</p><div className="blog-grid">{posts.map((post, i) => <article className="blog-card" key={post.title}><div className={`blog-art blog-art-${i + 1}`}><span>{[<BatteryCharging/>, <Smartphone/>, <ShieldCheck/>][i]}</span><b>FENIX<br/>FIELD NOTES</b></div><div className="blog-card-copy"><p className="section-kicker">{post.tag}</p><h2>{post.title}</h2><p>{post.copy}</p><span>{post.date}</span></div></article>)}</div></section>
    <footer><div className="footer-brand"><a className="brand" href="#home" onClick={onHome}><img className="brand-logo" src={`${import.meta.env.BASE_URL}fenix-official-logo.jpg`} alt="Fenix Gadgets Care"/></a><p>Multi-brand device service and repair support in Tiruppur.</p></div><div><h3>Contact</h3><a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a><a href={whatsapp("Hello Fenix Gadgets Care, I have a question.")}>WhatsApp us</a><a href={MAPS}>Google Maps</a></div><div><h3>Explore</h3><a href="#home" onClick={onHome}>Home</a><a href="#booking" onClick={onBooking}>Repair booking</a></div><p className="copyright">© {new Date().getFullYear()} Fenix Gadgets Care. All rights reserved.</p></footer>
  </main>;
}

export default function FenixGadgetscareLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isBlog, setIsBlog] = useState(window.location.hash === "#/blog");
  const [form, setForm] = useState({ name: "", phone: "", device: "", model: "", issue: "", date: "", notes: "" });
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const route = () => setIsBlog(window.location.hash === "#/blog");
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);

  useEffect(() => {
    if (isBlog) window.scrollTo({ top: 0, behavior: "instant" });
  }, [isBlog]);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const goHome = () => { setIsBlog(false); setMenuOpen(false); };
  const goToBooking = () => { setIsBlog(false); setMenuOpen(false); };
  const submitBooking = async (event) => {
    event.preventDefault();
    const payload = { ...form, submittedAt: new Date().toISOString(), source: "Fenix Gadgets Care website" };
    const message = `Hello Fenix Gadgets Care, I would like to book a repair.\n\nName: ${form.name}\nPhone / WhatsApp: ${form.phone}\nDevice: ${form.device}\nModel: ${form.model}\nIssue: ${form.issue}\nPreferred date: ${form.date || "Not specified"}\nNotes: ${form.notes || "None"}`;
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
    if (SHEETS_ENDPOINT) {
      try {
        await fetch(SHEETS_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
        setFormStatus("Your request has been prepared for WhatsApp and sent to our booking sheet. Please review and send the WhatsApp message to complete your enquiry.");
      } catch {
        setFormStatus("WhatsApp has opened with your details. The booking sheet could not be reached, so please send your enquiry in WhatsApp.");
      }
    } else {
      setFormStatus("WhatsApp has opened with your details. Review and send the message to complete your enquiry.");
    }
  };
  const closeMenu = () => setMenuOpen(false);

  if (isBlog) return <BlogPage onHome={goHome} onBooking={goToBooking}/>;

  return <main>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="topbar"><span>Multi-brand device care · Tiruppur, Tamil Nadu</span><a href={`tel:+${PHONE}`}><Phone size={13}/> {PHONE_DISPLAY}</a></div>
    <header className="site-header"><a className="brand" href="#home" aria-label="Fenix Gadgets Care home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}fenix-official-logo.jpg`} alt="Fenix Gadgets Care"/></a><button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button><nav className={menuOpen ? "open" : ""} aria-label="Main navigation">{[["Services", "#services"], ["iPhone", "#iphone"], ["Protection", "#protection"], ["Journal", "#/blog"], ["Visit us", "#location"]].map(([label, href]) => <a href={href} key={label} onClick={closeMenu}>{label}</a>)}<a className="nav-call" href="#booking" onClick={closeMenu}>Book a repair <ArrowRight size={15}/></a></nav></header>
    <section id="home" className="hero" aria-labelledby="hero-title"><div className="hero-content" id="main-content"><p className="eyebrow"><Sparkles size={14}/> A LITTLE MORE CARE FOR YOUR TECH</p><h1 id="hero-title">We bring your<br/><em>tech back to life.</em></h1><p className="hero-copy">Thoughtful repair support for the devices you depend on. Tell us what’s wrong and our Tiruppur team will help with the next step.</p><div className="hero-actions"><a className="button button-primary" href="#booking">Book a repair <ArrowRight size={17}/></a><a className="button button-outline-light" href={whatsapp("Hello Fenix Gadgets Care, I would like to enquire about a repair.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a></div><div className="hero-proof"><span><Check/> Multi-brand service</span><span><Check/> iPhone specialists</span><span><Check/> Local support</span></div></div><div className="hero-visual" aria-label="Illustration of a smartphone ready for repair"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-phone"><div className="phone-island"/><div className="phone-screen"><span>FENIX</span><Wrench size={53}/><small>REPAIR · RESTORE</small></div></div><div className="hero-sticker"><span>DEVICE<br/>CARE</span><ArrowDownRight size={23}/></div><p className="visual-caption">YOUR DEVICE, IN GOOD HANDS.</p></div><div className="hero-foot"><span>01 / REPAIR WITH CARE</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div></section>
    <section className="intro section"><p className="section-kicker">A SERVICE CENTRE THAT LISTENS</p><h2>Good repairs start<br/>with a <em>clear conversation.</em></h2><p>Whether it’s a cracked screen, a laptop that won’t start or a device that needs a closer look, we make it easy to tell us what’s happening.</p><a className="text-link" href="#booking">Tell us about your device <ArrowRight size={16}/></a></section>
    <section id="services" className="section services"><div className="section-heading"><div><p className="section-kicker">WHAT WE REPAIR</p><h2>Care for the tech<br/>you use every day.</h2></div><p>From a simple service enquiry to advanced diagnostics, our team will guide you to the right next step.</p></div><div className="service-grid">{services.map(([Icon, title, description], i) => <article className="service-card" key={title}><div className="service-number">0{i + 1}</div><span className="service-icon">{createElement(Icon, { size: 23 })}</span><h3>{title}</h3><p>{description}</p><a href="#booking" aria-label={`Enquire about ${title}`}>Enquire <ArrowRight size={15}/></a></article>)}</div></section>
    <section id="iphone" className="iphone section"><div className="iphone-image"><div className="iphone-shape"><div className="iphone-cameras"><i/><i/><i/></div><div className="iphone-flash"/></div><span className="iphone-label">IPHONE<br/>SPECIALIST</span><span className="iphone-stamp"><Wrench size={18}/> FENIX CARE</span></div><div className="iphone-copy"><p className="section-kicker">APPLE DEVICE CARE</p><h2>iPhone needs<br/><em>a specialist touch.</em></h2><p>From everyday iPhone repairs to careful diagnostics, we’ll listen first, explain the options and help you decide what to do next.</p><div className="iphone-items"><span><Check/> Display & back glass</span><span><Check/> Battery & charging</span><span><Check/> Camera, audio & buttons</span><span><Check/> Software & board diagnostics</span></div><a className="button button-dark" href="#booking">Book iPhone service <ArrowRight size={16}/></a></div></section>
    <section id="booking" className="booking section"><div className="booking-copy"><p className="section-kicker">YOUR REPAIR STARTS HERE</p><h2>Let’s figure out<br/>what’s going on.</h2><p>Share a few details and we’ll open WhatsApp with your enquiry ready to review. If configured, your request is also recorded in our booking sheet.</p><div className="booking-contact"><span className="contact-icon"><Phone size={17}/></span><span>Prefer to call?<small><a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a></small></span><Clock3 size={17}/></div><p className="hours-note">Mon–Sat · 10:00 am–8:30 pm<br/>Sunday · Closed</p></div><form className="booking-form" onSubmit={submitBooking}><div className="form-heading"><div><p className="section-kicker">REPAIR ENQUIRY</p><h3>Book a service visit</h3></div><span><ShieldCheck size={20}/></span></div><div className="form-grid"><label>Your name *<input required name="name" value={form.name} onChange={update} autoComplete="name" placeholder="Name"/></label><label>Phone / WhatsApp *<input required type="tel" name="phone" value={form.phone} onChange={update} autoComplete="tel" inputMode="tel" placeholder="Your number"/></label><label>Device *<span className="select-wrap"><select required name="device" value={form.device} onChange={update}><option value="">Choose device</option><option>iPhone</option><option>Android phone</option><option>MacBook</option><option>Laptop</option><option>iPad / tablet</option><option>Desktop</option><option>Other</option></select><ChevronDown/></span></label><label>Model<input name="model" value={form.model} onChange={update} placeholder="e.g. iPhone 14"/></label><label className="full">What seems to be the issue? *<input required name="issue" value={form.issue} onChange={update} placeholder="Tell us what happened"/></label><label>Preferred date<input type="date" name="date" value={form.date} onChange={update}/></label><label className="full">Anything else?<textarea name="notes" value={form.notes} onChange={update} rows="3" placeholder="Add a note for our team (optional)"/></label></div><button className="button button-primary submit" type="submit">Continue on WhatsApp <ArrowRight size={17}/></button>{formStatus && <p className="form-status" role="status">{formStatus}</p>}<p className="privacy-note">Your message opens in WhatsApp so you can review it before sending.</p></form></section>
    <section id="protection" className="protection section"><div className="section-heading"><div><p className="section-kicker">PEACE OF MIND, BUILT IN</p><h2>Protection for<br/>the unexpected.</h2></div><p>Ask our team about current options, device eligibility and terms for your device.</p></div><div className="plan-grid"><article className="plan"><div className="plan-top"><span>01 / ADLD</span><ShieldCheck size={22}/></div><h3>Accidents happen.<br/><em>Stay prepared.</em></h3><p>Ask about Accidental Damage and Liquid Damage protection plans for eligible devices.</p><ul><li><Check/> Accidental damage cover options</li><li><Check/> Liquid damage protection options</li><li><Check/> Eligibility guidance from our team</li></ul><a href={whatsapp("Hello Fenix Gadgets Care, please tell me about ADLD protection and eligibility.")} target="_blank" rel="noreferrer" className="text-link">Enquire about ADLD <ArrowRight size={15}/></a></article><article className="plan plan-red"><div className="plan-top"><span>02 / EXTENDED WARRANTY</span><Sparkles size={21}/></div><h3>A little more time.<br/><em>A lot more confidence.</em></h3><p>Explore extended warranty options that may help protect eligible devices beyond the standard warranty.</p><ul><li><Check/> Check plans available for your device</li><li><Check/> Understand coverage and terms</li><li><Check/> Get help with the next step</li></ul><a href={whatsapp("Hello Fenix Gadgets Care, I would like to check extended warranty options for my device.")} target="_blank" rel="noreferrer" className="text-link">Check your eligibility <ArrowRight size={15}/></a></article></div><p className="plan-disclaimer">Plan coverage, pricing and eligibility vary by device. Contact us for current details and terms.</p></section>
    <section className="journal-preview section"><div><p className="section-kicker">THE FENIX JOURNAL</p><h2>Small tips.<br/><em>Better device days.</em></h2><a href="#/blog" className="text-link">Read the journal <ArrowRight size={16}/></a></div><div className="journal-feature"><span>FEATURED GUIDE · DEVICE CARE</span><h3>Give your device a little more life.</h3><p>Simple habits that can help you get more from the tech you already own.</p><a href="#/blog" aria-label="Read the Fenix journal">Explore all guides <ArrowRight size={15}/></a></div></section>
    <section id="location" className="location section"><div className="location-copy"><p className="section-kicker">COME SAY HELLO</p><h2>Local care.<br/><em>Right here in Tiruppur.</em></h2><p>Planning a visit? Open your saved Google Maps location or give us a call first.</p><div className="location-actions"><a className="button button-dark" href={MAPS} target="_blank" rel="noreferrer"><MapPin size={16}/> Get directions</a><a className="text-link" href={`tel:+${PHONE}`}>Call {PHONE_DISPLAY}</a></div></div><a className="map-card" href={MAPS} target="_blank" rel="noreferrer" aria-label="Open Fenix Gadgets Care location in Google Maps"><div className="map-lines"/><span className="map-pin"><MapPin size={22}/></span><span className="map-card-label"><b>FENIX GADGETS CARE</b><small>TIRUPPUR · TAMIL NADU</small></span><ArrowRight size={20}/></a></section>
    <section className="bottom-cta"><p className="section-kicker">READY WHEN YOU ARE</p><h2>A little care goes<br/><em>a long way.</em></h2><a className="button button-primary" href="#booking">Tell us what’s wrong <ArrowRight size={17}/></a></section>
    <footer><div className="footer-brand"><a className="brand" href="#home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}fenix-official-logo.jpg`} alt="Fenix Gadgets Care"/></a><p>Thoughtful multi-brand device service and repair support in Tiruppur.</p></div><div><h3>GET IN TOUCH</h3><a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a><a href={whatsapp("Hello Fenix Gadgets Care, I have a question.")} target="_blank" rel="noreferrer">WhatsApp us</a><a href={MAPS} target="_blank" rel="noreferrer">Google Maps</a></div><div><h3>EXPLORE</h3><a href="#services">Services</a><a href="#iphone">iPhone specialist</a><a href="#protection">Protection plans</a><a href="#/blog">The journal</a></div><p className="copyright">© {new Date().getFullYear()} Fenix Gadgets Care. All rights reserved.</p></footer><a className="whatsapp-float" href={whatsapp("Hello Fenix Gadgets Care, I would like to know more about your services.")} target="_blank" rel="noreferrer" aria-label="Chat with Fenix Gadgets Care on WhatsApp"><MessageCircle size={22}/></a>
  </main>;
}
