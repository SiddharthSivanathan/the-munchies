// ===========================
// The Munchies — main.js
// ===========================

// ---------- Navbar scroll effect ----------
const navbar = document.querySelector('.navbar');
function updateNav() {
  if (!navbar) return;
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ---------- Mobile menu toggle ----------
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// ---------- Scroll reveal ----------
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

if (io) {
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

// ---------- Menu tabs ----------
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    if (!target) return;
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(target)?.classList.add('active');
  });
});

// ---------- Star rating input ----------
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

// ---------- Form submit with loading state ----------
function flashSuccess(form, message) {
  const note = document.createElement('div');
  note.style.cssText = 'background:#e9f5ec;border-left:3px solid #2d5a3d;color:#0f2e22;padding:14px 18px;border-radius:8px;margin-top:18px;font-size:0.94rem;display:flex;align-items:center;gap:10px;';
  note.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2d5a3d" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>${message}</span>`;
  form.appendChild(note);
  setTimeout(() => note.remove(), 6000);
}

document.querySelectorAll('form[data-demo]').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.dataset.loading = 'true';
      btn.innerHTML = 'Sending…';
    }
    await new Promise(r => setTimeout(r, 900));
    if (btn) {
      btn.dataset.loading = 'false';
      btn.innerHTML = originalText;
    }
    const msg = form.dataset.success || 'Thank you — we will get back to you shortly.';
    flashSuccess(form, msg);
    form.reset();
  });
});

// ---------- Min date on date inputs ----------
document.querySelectorAll('input[type="date"]').forEach(input => {
  const today = new Date().toISOString().split('T')[0];
  input.setAttribute('min', today);
});

// ===========================
// Inject site-wide UX widgets
// ===========================
(function injectWidgets() {
  const PHONE_DISPLAY = '+91 93638 67454';
  const PHONE_TEL = '+919363867454';
  const WHATSAPP_NUMBER = '919363867454';
  const WA_MSG = encodeURIComponent("Hi The Munchies! I'd like to make a reservation / enquiry.");

  // Skip-to-content link
  const skip = document.createElement('a');
  skip.href = '#main';
  skip.className = 'skip-link';
  skip.textContent = 'Skip to content';
  document.body.insertBefore(skip, document.body.firstChild);

  // Floating Call + WhatsApp buttons
  const fabHTML = `
    <div class="fab-stack" role="complementary" aria-label="Quick contact">
      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${WA_MSG}" class="fab whatsapp" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span class="fab-label">WhatsApp us</span>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.2-.7.2s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-.8-.4-1.7-.9-2.6-2-.2-.3 0-.3.3-.6.2-.2.4-.5.5-.7.1-.2.1-.4 0-.6 0-.1-.6-1.4-.8-1.9-.2-.5-.5-.4-.7-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1 0 1.3.9 2.5 1 2.6.1.2 1.8 2.7 4.3 3.8 2.4 1 2.5.7 3 .6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.2ZM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.4A10 10 0 0 0 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2Z"/></svg>
      </a>
      <a href="tel:${PHONE_TEL}" class="fab call" aria-label="Call ${PHONE_DISPLAY}">
        <span class="fab-label">Call ${PHONE_DISPLAY}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      </a>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', fabHTML);

  // Back to top button
  const btt = document.createElement('button');
  btt.className = 'back-to-top';
  btt.setAttribute('aria-label', 'Back to top');
  btt.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>';
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btt);

  window.addEventListener('scroll', () => {
    btt.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });

  // Set #main on first hero/header for skip-link target
  const main = document.querySelector('main, header.hero, .page-hero');
  if (main && !main.id) main.id = 'main';
})();

// ===========================
// Live "Open Now" status
// ===========================
(function liveStatus() {
  const els = document.querySelectorAll('[data-open-status]');
  if (!els.length) return;
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const isOpen = hour >= 11 && hour < 22;
  els.forEach(el => {
    el.classList.add('open-now', isOpen ? 'open' : 'closed');
    el.innerHTML = `<span class="dot"></span>${isOpen ? 'Open Now · until 10 PM' : 'Closed · opens at 11 AM'}`;
  });
})();
