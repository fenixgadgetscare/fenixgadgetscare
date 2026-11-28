# Fenix Gadgets Care

React + Vite website for Fenix Gadgets Care, Tiruppur.

## Local development

```sh
npm install
npm run dev
```

Build the static site with `npm run build` and check source with `npm run lint`.

## Booking form and Google Sheets

The booking form opens WhatsApp with the enquiry details for the customer to review and send. To also record enquiries in a Google Sheet:

1. Create or open the destination Google Sheet.
2. In **Extensions → Apps Script**, paste `google-sheets/Code.gs` and save.
3. Deploy the script as a web app. Choose the account that should receive access to the sheet and allow the web app to execute as that account. Restrict access according to your operating requirements.
4. Copy the deployed web app URL into a local `.env` file as `VITE_GOOGLE_SHEETS_ENDPOINT=https://script.google.com/macros/s/.../exec`.
5. Restart Vite or rebuild after changing the environment value.

`.env.example` documents the configuration key. Vite embeds `VITE_` values in the public website bundle, so only use a public Apps Script endpoint intended to receive these booking submissions; never put a secret in that variable. The browser uses a no-cors form post because Apps Script web app responses do not provide a browser-readable confirmation. The UI therefore reports that the request was sent when the network accepts it, but cannot verify that Google appended the row. WhatsApp remains the reviewable customer path.

## Pages and contact links

The journal is available at `#/blog`, which works with the existing GitHub Pages deployment base. The phone number is `95668 86679`, and the Google Maps directions link is preserved in the site source.
