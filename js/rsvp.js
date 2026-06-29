/**
 * rsvp.js — RSVP form submission via WhatsApp
 */

function submitRSVP() {
  const name    = document.getElementById('rsvpName')?.value.trim();
  const phone   = document.getElementById('rsvpPhone')?.value.trim();
  const guests  = document.getElementById('rsvpGuests')?.value;
  const attend  = document.querySelector('input[name="attend"]:checked')?.value;
  const msg     = document.getElementById('rsvpMsg')?.value.trim();
  const success = document.getElementById('rsvpSuccess');

  if (!name) {
    alert(currentLang === 'ms' ? 'Sila masukkan nama anda.' : 'Please enter your name.');
    return;
  }

  const attendText  = attend === 'yes'
    ? (currentLang === 'ms' ? 'Ya, akan hadir ✅' : 'Yes, will attend ✅')
    : (currentLang === 'ms' ? 'Tidak dapat hadir ❌' : 'Cannot attend ❌');

  const coupleName = CONFIG.coupleName || 'the couple';

  const waMsg = [
    `🌸 *RSVP — Wedding of ${coupleName}*`,
    ``,
    `👤 *Name:* ${name}`,
    phone   ? `📞 *Phone:* ${phone}` : null,
    `👥 *Guests:* ${guests}`,
    `📋 *Attendance:* ${attendText}`,
    msg     ? `💬 *Message:* ${msg}` : null,
  ].filter(Boolean).join('\n');

  const waNumber = CONFIG.whatsappNumber || '';
  const waUrl    = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMsg)}`;

  // Open WhatsApp
  window.open(waUrl, '_blank');

  // Show success message
  if (success) {
    success.classList.add('visible');
    setTimeout(() => success.classList.remove('visible'), 6000);
  }

  // Add wish to wall
  if (msg && name) {
    addWish(name, msg);
  }

  // Clear form
  document.getElementById('rsvpName').value = '';
  document.getElementById('rsvpPhone').value = '';
  document.getElementById('rsvpMsg').value = '';
}

function addWish(name, text) {
  const wall = document.getElementById('wishesWall');
  if (!wall) return;

  const card = document.createElement('div');
  card.className = 'wish-card new-wish';
  card.innerHTML = `
    <p class="wish-text">"${escapeHtml(text)}"</p>
    <p class="wish-from">— ${escapeHtml(name)}</p>
  `;
  wall.prepend(card);

  // Animate in
  setTimeout(() => card.classList.add('visible'), 50);
}

function escapeHtml(str) {
  return str
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}
