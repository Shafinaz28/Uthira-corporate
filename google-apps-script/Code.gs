/**
 * Uthira Corp – website form collector
 * Saves the Contact, Get Quote and Home Enquiry forms into ONE Google Sheet tab.
 *
 * SETUP (one time)
 *  1. Create a new Google Sheet (e.g. "Uthira Website Leads").
 *  2. In the sheet: Extensions > Apps Script. Delete the sample code, paste this whole file, Save.
 *  3. Click Deploy > New deployment > type "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, approve the permissions, and copy the Web app URL (ends in /exec).
 *  4. Paste that URL into components/sheet-endpoint.js on the website and publish the site.
 *
 * After editing this script later, use Deploy > Manage deployments > Edit (pencil) >
 * Version: "New version" > Deploy, so the same URL keeps working with the new code.
 */

const SHEET_NAME = 'Submissions';

// Email alert for every new submission. Set to '' to turn alerts off.
const NOTIFY_EMAIL = 'uthiracorpvt@gmail.com';

// Column order in the sheet. Keys match what the website sends.
const COLUMNS = [
  ['timestamp', 'Timestamp'],
  ['form', 'Form'],
  ['name', 'Name'],
  ['company', 'Company'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['division', 'Division / Service'],
  ['location', 'Location'],
  ['timeline', 'Timeline'],
  ['message', 'Message / Details'],
  ['page', 'Page URL'],
];

const MAX_LEN = 5000; // longest value stored per cell

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = parseBody_(e);

    // Hidden "website" field: real visitors leave it empty, bots usually fill it.
    if (data.website) return json_({ ok: true });

    if (!clean_(data.name) || !clean_(data.email)) {
      return json_({ ok: false, error: 'Name and email are required.' });
    }

    lock.waitLock(10000);
    const sheet = getSheet_();
    const row = COLUMNS.map(([key]) => (key === 'timestamp' ? new Date() : clean_(data[key])));
    sheet.appendRow(row);
    lock.releaseLock();

    notify_(row);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Could not save the submission.' });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

// Opening the /exec URL in a browser shows this; handy to check the deployment is live.
function doGet() {
  return json_({ ok: true, message: 'Uthira Corp form endpoint is running.' });
}

function parseBody_(e) {
  if (e && e.postData && e.postData.contents) {
    try { return JSON.parse(e.postData.contents); } catch (ignored) {}
  }
  return (e && e.parameter) || {};
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(([, header]) => header));
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#0b1b3a').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(COLUMNS.findIndex(([k]) => k === 'message') + 1, 400);
  }
  return sheet;
}

// Trims, limits length, and stops values like "=HYPERLINK(...)" from running as formulas.
function clean_(value) {
  if (value === undefined || value === null) return '';
  let s = String(value).trim().slice(0, MAX_LEN);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function notify_(row) {
  if (!NOTIFY_EMAIL) return;
  try {
    const get = (key) => row[COLUMNS.findIndex(([k]) => k === key)];
    const body = COLUMNS.slice(1).map(([key, header]) => `${header}: ${get(key) || '-'}`).join('\n');
    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email')) ? get('email') : undefined;
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: `New ${get('form')} submission – ${get('name')}`,
      body: body + '\n\nSheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      replyTo,
    });
  } catch (err) {
    console.error('Email alert failed: ' + err); // the row is already saved
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
