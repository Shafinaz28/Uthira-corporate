/* Shared by the Contact, Get Quote and Home Enquiry forms.
   Paste your Google Apps Script Web app URL (ends in /exec) below.
   While it is empty, the forms fall back to opening the visitor's email app. */
window.SHEET_ENDPOINT = '';

/* Sends one submission to the Google Sheet. Throws if it was not saved.
   text/plain avoids the browser's CORS preflight, which Apps Script cannot answer. */
window.sendToSheet = async (form, fields) => {
  const res = await fetch(window.SHEET_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ form, page: location.href, ...fields })
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !out.ok) throw new Error(out.error || 'Request failed');
};
