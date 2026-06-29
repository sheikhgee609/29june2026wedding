/**
 * lang.js — Language switcher (English & Bahasa Malaysia only)
 */

const LANG_STRINGS = {
  en: {
    'txt-together':    'Together with their families',
    'txt-invite':      'request the honour of your presence at their wedding celebration',
    'txt-venue':       'VENUE',
    'txt-hint':        'Tap to open',
    'txt-hero-sub':    'The Wedding of',
    'txt-bismillah':   'In the name of Allah, the Most Gracious, the Most Merciful',
    'txt-para1':       'With great joy and humble hearts, we invite you to share in the celebration of our union. Your presence will make this day even more special and memorable.',
    'txt-son':         'Son of',
    'txt-daughter':    'Daughter of',
    'txt-events-title':'Event Details',
    'txt-akad':        'Akad Nikah',
    'txt-reception':   'Wedding Reception',
    'txt-countdown':   'Counting Down To Our Special Day',
    'txt-days':        'Days',
    'txt-hours':       'Hours',
    'txt-minutes':     'Minutes',
    'txt-seconds':     'Seconds',
    'txt-rsvp-title':  'RSVP',
    'txt-rsvp-sub':    'Kindly confirm your attendance',
    'lbl-name':        'Your Name',
    'lbl-phone':       'Phone Number',
    'lbl-guests':      'Number of Guests',
    'lbl-attend':      'Will you attend?',
    'txt-yes':         "Yes, I'll be there! 🎉",
    'txt-no':          "Sorry, can't make it 😔",
    'lbl-msg':         'Message / Wishes (optional)',
    'btn-rsvp':        'Send RSVP ✨',
    'rsvp-success-msg':'Thank you! We look forward to seeing you 💕',
    'txt-wishes-title':'Wishes & Prayers',
    'txt-footer-quote':'With Love & Gratitude 💕',
    'openInviteBtn':   'Open Invitation',
    'akadMapBtn':      '📍 Get Directions',
    'receptionMapBtn': '📍 Get Directions',
    rsvpNamePlaceholder: 'Enter your name',
    rsvpPhonePlaceholder: '+60 12-345 6789',
    rsvpMsgPlaceholder: 'Your wishes for the couple...',
  },
  ms: {
    'txt-together':    'Bersama keluarga mereka',
    'txt-invite':      'menjemput anda ke majlis perkahwinan mereka',
    'txt-venue':       'TEMPAT',
    'txt-hint':        'Ketuk untuk buka',
    'txt-hero-sub':    'Perkahwinan',
    'txt-bismillah':   'Dengan nama Allah Yang Maha Pemurah lagi Maha Mengasihani',
    'txt-para1':       'Dengan penuh kegembiraan dan hati yang rendah diri, kami menjemput anda untuk berkongsi kegembiraan penyatuan kami. Kehadiran anda akan menjadikan hari ini lebih istimewa dan bermakna.',
    'txt-son':         'Putera',
    'txt-daughter':    'Puteri',
    'txt-events-title':'Butiran Majlis',
    'txt-akad':        'Akad Nikah',
    'txt-reception':   'Majlis Perkahwinan',
    'txt-countdown':   'Mengira Hari Menuju Hari Istimewa Kami',
    'txt-days':        'Hari',
    'txt-hours':       'Jam',
    'txt-minutes':     'Minit',
    'txt-seconds':     'Saat',
    'txt-rsvp-title':  'Pengesahan Kehadiran',
    'txt-rsvp-sub':    'Sila sahkan kehadiran anda',
    'lbl-name':        'Nama Anda',
    'lbl-phone':       'Nombor Telefon',
    'lbl-guests':      'Bilangan Tetamu',
    'lbl-attend':      'Adakah anda akan hadir?',
    'txt-yes':         'Ya, saya akan hadir! 🎉',
    'txt-no':          'Maaf, tidak dapat hadir 😔',
    'lbl-msg':         'Pesanan / Ucapan (pilihan)',
    'btn-rsvp':        'Hantar Pengesahan ✨',
    'rsvp-success-msg':'Terima kasih! Kami tidak sabar untuk bertemu anda 💕',
    'txt-wishes-title':'Ucapan & Doa',
    'txt-footer-quote':'Dengan Kasih & Rasa Syukur 💕',
    'openInviteBtn':   'Buka Jemputan',
    'akadMapBtn':      '📍 Dapatkan Arah',
    'receptionMapBtn': '📍 Dapatkan Arah',
    rsvpNamePlaceholder: 'Masukkan nama anda',
    rsvpPhonePlaceholder: '+60 12-345 6789',
    rsvpMsgPlaceholder: 'Ucapan anda untuk pasangan...',
  }
};

let currentLang = 'en';

function setLang(lang) {
  if (lang !== 'en' && lang !== 'ms') lang = 'en';
  currentLang = lang;

  const strings = LANG_STRINGS[lang];
  if (!strings) return;

  // Update all text elements by ID
  Object.entries(strings).forEach(([id, text]) => {
    if (id.endsWith('Placeholder')) return; // handle separately
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  });

  // Placeholders
  const rsvpName = document.getElementById('rsvpName');
  if (rsvpName) rsvpName.placeholder = strings.rsvpNamePlaceholder || '';
  const rsvpPhone = document.getElementById('rsvpPhone');
  if (rsvpPhone) rsvpPhone.placeholder = strings.rsvpPhonePlaceholder || '';
  const rsvpMsg = document.getElementById('rsvpMsg');
  if (rsvpMsg) rsvpMsg.placeholder = strings.rsvpMsgPlaceholder || '';

  // Update active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update html lang attr
  document.documentElement.lang = lang === 'ms' ? 'ms' : 'en';
}
