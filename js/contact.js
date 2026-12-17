/* contact.js - form validation, sending, WhatsApp link.
   ---------------- CONFIGURE HERE ----------------
   FORM_ENDPOINT : paste your Formspree URL (https://formspree.io/f/xxxx)
                   to send messages directly. Leave "" to use the mailto fallback,
                   which opens the visitor's email app (nothing is sent to a server).
   WHATSAPP_NUMBER: digits only with country code, e.g. "8801XXXXXXXXX". Leave "" until you add yours. */
const FORM_ENDPOINT = "";
const WHATSAPP_NUMBER = "";
const TO_EMAIL = "arafnan006@gmail.com";

(function () {
  'use strict';
  const form = document.getElementById('contact-form'), status = document.getElementById('form-status');

  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address, like name@example.com.',
    subject: v => v.trim().length >= 3 || 'Enter a subject (at least 3 characters).',
    message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
  };
  function check(f) {
    const r = rules[f.name](f.value), ok = r === true;
    f.setAttribute('aria-invalid', !ok);
    f.setAttribute('aria-describedby', 'err-' + f.name);
    document.getElementById('err-' + f.name).textContent = ok ? '' : r;
    return ok;
  }
  Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', e => check(e.target)));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.textContent = '';
    const fields = Object.keys(rules).map(n => form.elements[n]);
    const bad = fields.filter(f => !check(f));
    if (bad.length) { bad[0].focus(); return; }
    if (form.elements._gotcha.value) return; // spam trap
    const data = Object.fromEntries(fields.map(f => [f.name, f.value.trim()]));

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error();
        form.reset(); status.textContent = 'Message sent. I will reply to your email soon.';
      } catch { status.textContent = 'Message not sent. Please try again or email ' + TO_EMAIL + ' directly.'; }
    } else {
      const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
      location.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Your email app should open with the message ready. Press send there to finish.';
    }
  });

  // WhatsApp button
  const wa = document.getElementById('whatsapp');
  if (WHATSAPP_NUMBER) { wa.href = 'https://wa.me/' + WHATSAPP_NUMBER; wa.target = '_blank'; wa.rel = 'noopener noreferrer'; }
  else wa.addEventListener('click', e => {
    e.preventDefault();
    status.textContent = 'WhatsApp is not set up yet. Please use this form or email ' + TO_EMAIL + '.';
    form.scrollIntoView({ block: 'center' });
  });
})();
