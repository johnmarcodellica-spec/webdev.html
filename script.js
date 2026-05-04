// ── NAV TOGGLE ──
const navToggle = document.getElementById('navToggle');
const navList = document.querySelector('.nav-list');

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navList?.classList.toggle('open');
});

// ── CONTACT FORM ──
document.getElementById('contactForm')?.addEventListener('submit', (event) => {
  event.preventDefault();

  const status = document.getElementById('formStatus');
  if (status) {
    status.textContent = 'Thank you! Your message has been received.';
  }

  const form = event.target;
  if (form && typeof form.reset === 'function') {
    form.reset();
  }
});