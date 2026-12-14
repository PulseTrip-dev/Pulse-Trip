/**
 * Pulse Trip - receives website enquiries and appends them to this Google Sheet.
 * Paste into: Google Sheet > Extensions > Apps Script. See SETUP.md.
 * No secrets are stored here. Never collect medical records or passports.
 */
var SHEET_NAME = "Enquiries";
var HEADERS = ["Received (IST)", "Name", "Country", "Preferred contact", "Area of interest", "Message", "Status", "Notes"];

function clean_(v, max) {
  v = String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
  // Stop spreadsheet formula injection
  if (/^[=+\-@]/.test(v)) v = "'" + v;
  return v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var name = clean_(d.name, 100), country = clean_(d.country, 80), method = clean_(d.method, 30),
        interest = clean_(d.interest, 80), message = clean_(d.message, 600);
    if (!name || !country || !method || !interest) return json_({ ok: false, error: "missing" });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
      var now = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
      sh.appendRow([now, name, country, method, interest, message, "New", ""]);
    } finally { lock.releaseLock(); }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  }
}

function doGet() { return json_({ ok: true, service: "Pulse Trip enquiries" }); }
