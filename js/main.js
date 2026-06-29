/**
 * main.js — Core logic: envelope animation, config application
 */

// ─── Apply CONFIG values to DOM ──────────────────────────────────────────────
function applyConfig() {
  // Seal name
  const sealText = document.getElementById('sealText');
  if (sealText) sealText.textContent = CONFIG.sealName;

  // Names
  const names = ['cardNames','heroNames','footerNames'];
  names.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = CONFIG.coupleName;
  });

  // Individual names
  const g = document.getElementById('groomName');
  if (g) g.textContent = CONFIG.groomFullName;
  const b = document.getElementById('brideName');
  if (b) b.textContent = CONFIG.brideFullName;
  const gp = document.getElementById('groomParents');
  if (gp) gp.textContent = CONFIG.groomParents;
  const bp = document.getElementById('brideParents');
  if (bp) bp.textContent = CONFIG.brideParents;

  // Dates
  const cardDate = document.getElementById('cardDate');
  if (cardDate) cardDate.textContent = CONFIG.weddingDateDisplay;
  const cardDay = document.getElementById('cardDay');
  if (cardDay) cardDay.textContent = CONFIG.dayOfWeek;
  const heroBadge = document.getElementById('heroBadgeDate');
  if (heroBadge) heroBadge.textContent = CONFIG.weddingDateBadge;
  const footerDate = document.getElementById('footerDate');
  if (footerDate) footerDate.textContent = CONFIG.weddingDateBadge;

  // Events
  if (CONFIG.events) {
    const a = CONFIG.events.akad;
    if (a) {
      setText('akadDate', a.date);
      setText('akadTime', a.time);
      setText('akadVenue', a.venue);
      setText('akadAddr', a.address);
      const akadMap = document.getElementById('akadMapBtn');
      if (akadMap) akadMap.href = a.mapUrl;
    }
    const r = CONFIG.events.reception;
    if (r) {
      setText('receptionDate', r.date);
      setText('receptionTime', r.time);
      setText('receptionVenue', r.venue);
      setText('receptionAddr', r.address);
      const recMap = document.getElementById('receptionMapBtn');
      if (recMap) recMap.href = r.mapUrl;
    }
  }

  // Card time from reception
  const cardTime = document.getElementById('cardTime');
  if (cardTime && CONFIG.events && CONFIG.events.reception) {
    cardTime.textContent = CONFIG.events.reception.time;
  }
  const venueName = document.getElementById('venueName');
  if (venueName && CONFIG.events && CONFIG.events.reception) {
    venueName.textContent = CONFIG.events.reception.venue;
  }
  const venueAddr = document.getElementById('venueAddr');
  if (venueAddr && CONFIG.events && CONFIG.events.reception) {
    venueAddr.textContent = CONFIG.events.reception.address;
  }

  // Photos
  if (CONFIG.groomPhoto) {
    const gPhoto = document.querySelector('.groom-photo');
    if (gPhoto) {
      gPhoto.style.backgroundImage = `url('${CONFIG.groomPhoto}')`;
      gPhoto.innerHTML = '';
      gPhoto.style.backgroundSize = 'cover';
      gPhoto.style.backgroundPosition = 'center';
    }
  }
  if (CONFIG.bridePhoto) {
    const bPhoto = document.querySelector('.bride-photo');
    if (bPhoto) {
      bPhoto.style.backgroundImage = `url('${CONFIG.bridePhoto}')`;
      bPhoto.innerHTML = '';
      bPhoto.style.backgroundSize = 'cover';
      bPhoto.style.backgroundPosition = 'center';
    }
  }

  // BGM label
  const bgmLabel = document.getElementById('bgmLabel');
  if (bgmLabel && CONFIG.bgmLabel) bgmLabel.textContent = '♪ ' + CONFIG.bgmLabel;

  // Audio src
  const bgmAudio = document.getElementById('bgmAudio');
  if (bgmAudio && CONFIG.bgmFile) {
    bgmAudio.querySelector('source').src = CONFIG.bgmFile;
    bgmAudio.load();
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ─── ENVELOPE ANIMATION ───────────────────────────────────────────────────────
let envelopeOpened = false;

function initEnvelope() {
  const scene = document.getElementById('envelopeScene');
  const hint = document.getElementById('openHint');
  const flap = document.getElementById('envelopeFlap');
  const card = document.getElementById('inviteCard');
  const wax  = document.getElementById('waxSeal');

  // Reset state fully on every page load
  envelopeOpened = false;
  scene.style.display = 'flex';
  scene.classList.remove('fade-out');
  const full = document.getElementById('fullInvite');
  full.classList.remove('visible');
  full.style.display = 'none';

  // Entrance animation for envelope
  const wrapper = document.getElementById('envelopeWrapper');
  wrapper.style.opacity = '0';
  wrapper.style.transform = 'translateY(40px)';
  setTimeout(() => {
    wrapper.style.transition = 'opacity 1s ease, transform 1s ease';
    wrapper.style.opacity = '1';
    wrapper.style.transform = 'translateY(0)';
  }, 300);

  // Show hint after delay
  setTimeout(() => {
    if (hint) {
      hint.style.opacity = '0';
      hint.style.display = 'flex';
      hint.style.transition = 'opacity 0.8s ease';
      requestAnimationFrame(() => { hint.style.opacity = '1'; });
    }
  }, 1400);

  // Click envelope to open
  scene.addEventListener('click', handleEnvelopeClick);
}

function handleEnvelopeClick(e) {
  if (envelopeOpened) return;
  // Ignore clicks on lang switcher or bgm
  if (e.target.closest('.lang-switcher') || e.target.closest('.bgm-control')) return;

  envelopeOpened = true;

  const hint  = document.getElementById('openHint');
  const flap  = document.getElementById('envelopeFlap');
  const card  = document.getElementById('inviteCard');
  const wax   = document.getElementById('waxSeal');

  // Hide hint
  if (hint) { hint.style.opacity = '0'; }

  // 1. Open flap
  setTimeout(() => {
    flap.classList.add('open');
    wax.classList.add('break');
  }, 100);

  // 2. Card rises
  setTimeout(() => {
    card.classList.add('rise');
  }, 700);

  // 3. Fade out scene, show full invite
  setTimeout(() => {
    const scene = document.getElementById('envelopeScene');
    scene.style.transition = 'opacity 0.8s ease';
    scene.style.opacity = '0';
  }, 2000);

  setTimeout(() => {
    const scene = document.getElementById('envelopeScene');
    scene.style.display = 'none';
    showFullInvite();
  }, 2800);
}

function showFullInvite() {
  const full = document.getElementById('fullInvite');
  full.style.display = 'block';
  full.style.opacity = '0';
  full.style.transition = 'opacity 0.8s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      full.classList.add('visible');
      full.style.opacity = '1';
    });
  });
  // Scroll to top
  window.scrollTo({ top: 0 });
  // Start petals in hero
  if (typeof startHeroPetals === 'function') startHeroPetals();
}

function openFullInvite() {
  handleEnvelopeClick({ target: document.body });
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initEnvelope();
  // Set default language
  if (typeof setLang === 'function') {
    setLang(CONFIG.defaultLang || 'en');
  }
  // Init countdown
  if (typeof startCountdown === 'function') startCountdown();
  // Start envelope petals
  if (typeof startEnvelopePetals === 'function') startEnvelopePetals();
});
