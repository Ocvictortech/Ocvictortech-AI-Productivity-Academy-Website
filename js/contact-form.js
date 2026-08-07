/* ============================================
   AI Productivity Academy — contact-form.js
   Formspree AJAX submission for Contact page
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var statusEl = document.getElementById('contact-form-status');
  var submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var formData = new FormData(form);
    var originalBtnText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) {
        if (response.ok) {
          statusEl.textContent = "Thanks! Your message has been sent. We'll get back to you soon.";
          statusEl.className = 'form-status is-success';
          form.reset();
        } else {
          return response.json().then(function (data) {
            var message = (data && data.errors && data.errors.length)
              ? data.errors.map(function (err) { return err.message; }).join(', ')
              : 'Something went wrong. Please try again or reach us on WhatsApp.';
            throw new Error(message);
          });
        }
      })
      .catch(function (err) {
        statusEl.textContent = err.message || 'Something went wrong. Please try again or reach us on WhatsApp.';
        statusEl.className = 'form-status is-error';
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      });
  });
});
