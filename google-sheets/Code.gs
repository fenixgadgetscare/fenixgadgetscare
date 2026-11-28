/**
 * Optional Google Apps Script web app endpoint for repair booking enquiries.
 * Attach this script to the destination spreadsheet, then deploy as a web app.
 */
function doPost(e) {
  const booking = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Submitted at", "Name", "Phone", "Device", "Model", "Issue", "Preferred date", "Notes", "Source"]);
  }
  sheet.appendRow([
    booking.submittedAt || new Date().toISOString(),
    booking.name || "",
    booking.phone || "",
    booking.device || "",
    booking.model || "",
    booking.issue || "",
    booking.date || "",
    booking.notes || "",
    booking.source || "Website",
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
