// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Menu tabs
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(target)?.classList.add('active');
  });
});

// Star rating input
const starGroup = document.querySelector('.star-input');
if (starGroup) {
  const stars = starGroup.querySelectorAll('span');
  let current = 0;
  stars.forEach((s, i) => {
    s.addEventListener('click', () => {
      current = i + 1;
      stars.forEach((x, j) => x.classList.toggle('active', j < current));
      const hidden = document.getElementById('rating-value');
      if (hidden) hidden.value = current;
    });
    s.addEventListener('mouseenter', () => {
      stars.forEach((x, j) => x.classList.toggle('active', j <= i));
    });
  });
  starGroup.addEventListener('mouseleave', () => {
    stars.forEach((x, j) => x.classList.toggle('active', j < current));
  });
}

// Form submit handlers (demo — no backend)
function flashSuccess(form, message) {
  const note = document.createElement('div');
  note.style.cssText = 'background:#e9f5ec;border-left:3px solid #2d5a3d;color:#0f2e22;padding:14px 18px;border-radius:6px;margin-top:18px;font-size:0.94rem;';
  note.textContent = message;
  form.appendChild(note);
  form.reset();
  setTimeout(() => note.remove(), 5000);
}

document.querySelectorAll('form[data-demo]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = form.dataset.success || 'Thank you — we will get back to you shortly.';
    flashSuccess(form, msg);
  });
});

// Set min date on reservation
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
