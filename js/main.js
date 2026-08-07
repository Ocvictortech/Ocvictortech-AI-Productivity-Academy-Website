/* ============================================
   AI Productivity Academy — main.js
   Mobile navigation toggle + shared behaviors
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.querySelector('.hamburger');
  var navMobile = document.querySelector('.nav-mobile');
  var body = document.body;

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!isOpen));
      navMobile.classList.toggle('is-open', !isOpen);
      body.classList.toggle('nav-open', !isOpen);
    });

    // Close mobile nav when a link is tapped
    navMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.setAttribute('aria-expanded', 'false');
        navMobile.classList.remove('is-open');
        body.classList.remove('nav-open');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMobile.classList.contains('is-open')) {
        hamburger.setAttribute('aria-expanded', 'false');
        navMobile.classList.remove('is-open');
        body.classList.remove('nav-open');
        hamburger.focus();
      }
    });
  }

  // Set current year in footer
  var yearEls = document.querySelectorAll('[data-current-year]');
  yearEls.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
