// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Active nav link
const links = document.querySelectorAll('[data-nav]');
const path = location.pathname.split('/').pop() || 'index.html';
links.forEach(l => {
  const href = l.getAttribute('href');
  if ((path === '' && href === 'index.html') || (href && path === href)) {
    l.classList.add('active');
    l.setAttribute('aria-current', 'page');
  }
});

// Smooth scroll for hash links (enhanced)
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.tagName === 'A' && t.getAttribute('href')?.startsWith('#')) {
    const id = t.getAttribute('href').substring(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
});

// Subscribe form handling
const form = document.getElementById('subscribe-form');
const msg = document.getElementById('subscribe-msg');
if (form && msg) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = /** @type {HTMLInputElement} */(form.querySelector('#email')).value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = '#b91c1c';
      return;
    }
    // Simulate submission
    msg.textContent = 'Thanks! You\'re subscribed for updates.';
    msg.style.color = '#047857';
    form.reset();
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}