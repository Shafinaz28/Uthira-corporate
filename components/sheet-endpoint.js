/* Shared by the Contact, Get Quote and Home Enquiry forms.
   Paste your Google Apps Script Web app URL (ends in /exec) below.
   While it is empty, the forms fall back to opening the visitor's email app. */
window.SHEET_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwL0l4aBDLiwufgU8azyF0t2IjitN-GaB0cKfmbUGktRDmH0oV8ViM67TBjfNDF8v6p/exec';

/* SweetAlert2 popups: loading while sending, then success or error.
   Loaded on demand, so pages only need this file. If it can't load, the forms still work without popups. */
(() => {
  if (window.Swal || document.querySelector('script[data-swal]')) return;
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/sweetalert2@11';
  s.dataset.swal = '';
  document.head.appendChild(s);
})();

const SWAL_THEME = {
  confirmButtonColor: '#F5232D',
  color: '#0b1b3a',
  customClass: { popup: 'rounded-2xl', confirmButton: 'rounded-lg' }
};

/* Sends one submission to the Google Sheet. Throws if it was not saved.
   text/plain avoids the browser's CORS preflight, which Apps Script cannot answer. */
window.sendToSheet = async (form, fields) => {
  const Swal = window.Swal;
  if (Swal) {
    Swal.fire({
      ...SWAL_THEME,
      title: 'Sending…',
      text: 'Please wait while we submit your details.',
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => Swal.showLoading()
    });
  }
  try {
    const res = await fetch(window.SHEET_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ form, page: location.href, ...fields })
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.ok) throw new Error(out.error || 'Request failed');
    if (Swal) {
      Swal.fire({
        ...SWAL_THEME,
        icon: 'success',
        title: 'Thank you!',
        text: 'Your details have been submitted. Our team will get back to you within one working day.',
        confirmButtonText: 'OK'
      });
    }
  } catch (err) {
    if (Swal) {
      Swal.fire({
        ...SWAL_THEME,
        icon: 'error',
        title: 'Could not submit',
        html: 'Something went wrong. Please try again, or call <a href="tel:+919845192255" style="color:#F5232D;font-weight:600">+91 98451 92255</a>.',
        confirmButtonText: 'Try again'
      });
    }
    err.shownInPopup = Boolean(Swal);
    throw err;
  }
};
