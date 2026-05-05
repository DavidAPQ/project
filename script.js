/* ===========================
   DS STORE — script.js
   =========================== */

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = parseInt(entry.target.dataset.delay || 0);
    setTimeout(() => entry.target.classList.add('revealed'), delay);
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('[data-reveal]').forEach((el, _, arr) => {
  const siblings = Array.from(el.parentElement.querySelectorAll('[data-reveal]'));
  el.dataset.delay = siblings.indexOf(el) * 90;
  revealObserver.observe(el);
});

// ===== CARDS FADE IN ON SCROLL =====
const cardsGrid = document.getElementById('cardsGrid');
if (cardsGrid) {
  cardsGrid.querySelectorAll('.card').forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s ease, background 0.3s';
  });

  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.card').forEach((card, i) => {
        setTimeout(() => {
          card.style.opacity   = '1';
          card.style.transform = 'translateY(0)';
        }, i * 70);
      });
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.04 });

  cardObserver.observe(cardsGrid);
}

// ===== COUNT-UP =====
function countUp(el, target, duration = 1600) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    countUp(entry.target, parseInt(entry.target.dataset.count, 10));
    countObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

// ===== MODAL =====
const cardDetails = {
  'MacBook Pro M4 Max':       'Batería hasta 22 h, MagSafe 3, 3× Thunderbolt 5, HDMI 2.1, lector SD. macOS Sequoia 15. Disponible en 16, 24 o 96 GB de memoria unificada.',
  'Zephyrus G16 2025':        'Refrigeración Tri-Fan con 3 ventiladores. ROG Armoury Crate para perfiles de rendimiento. Pantalla QHD+ OLED táctil 100% DCI-P3.',
  'XPS 15 2025':              'Certificado Intel Evo. Thunderbolt 4, USB-C 3.2, lector SD y huella digital en encendido. Acabado platino frío o negro grafito.',
  'ThinkPad X1 Carbon Gen 13':'Certificación MIL-STD-810H. Garantía on-site 3 años. Compatible con Lenovo AI Core. Disponible con 4G LTE o 5G.',
  'Blade 16 2025':            'Chasis CNC aluminio 6063, 17.99 mm de grosor. 4× USB-A, 2× Thunderbolt 5, HDMI 2.1, SD card. Teclado per-key Razer Chroma RGB.',
  'Spectre x360 14 2025':     'Bisagra 360° para modo tablet. HP Tile integrado. HP Sure View Reflect para privacidad. Cámara IR 9MP con IA.'
};

// Build modal once
const modalEl = document.createElement('div');
modalEl.id = 'dsModal';
modalEl.innerHTML = `
  <div class="modal-box">
    <button class="modal-close" id="modalClose">×</button>
    <p class="modal-brand"  id="mBrand"></p>
    <h3 class="modal-title" id="mTitle"></h3>
    <p class="modal-desc"   id="mDesc"></p>
    <p class="modal-extra"  id="mExtra"></p>
    <p class="modal-price"  id="mPrice"></p>
  </div>`;
document.body.appendChild(modalEl);

function openModal(card) {
  const name  = card.querySelector('.card-name').textContent;
  document.getElementById('mBrand').textContent  = card.querySelector('.card-brand').textContent;
  document.getElementById('mTitle').textContent  = name;
  document.getElementById('mDesc').textContent   = card.querySelector('.card-desc').textContent;
  document.getElementById('mExtra').textContent  = cardDetails[name] || '';
  document.getElementById('mPrice').textContent  = card.querySelector('.card-price').textContent;
  modalEl.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modalEl.style.display = 'none';
  document.body.style.overflow = '';
}

document.querySelectorAll('.card-btn').forEach(btn =>
  btn.addEventListener('click', () => openModal(btn.closest('.card')))
);
document.getElementById('modalClose').addEventListener('click', closeModal);
modalEl.addEventListener('click', e => { if (e.target === modalEl) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
