// RSVP form: AJAX submit to Formspree, swap in a thank-you message on success.
const form = document.getElementById('rsvp-form');
const successEl = document.getElementById('form-success');
const errorEl = document.getElementById('form-error');
const btn = form?.querySelector('.btn');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.hidden = true;
    btn.disabled = true;
    btn.dataset.state = 'sending';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Submission failed (${res.status})`);
      showSuccess();
    } catch (err) {
      console.error('[RSVP]', err);
      errorEl.hidden = false;
      btn.disabled = false;
      btn.dataset.state = '';
    }
  });
}

function showSuccess() {
  form.hidden = true;
  successEl.hidden = false;
  successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
