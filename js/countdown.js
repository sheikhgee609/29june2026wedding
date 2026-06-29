/**
 * countdown.js — Live countdown to wedding date
 */

function startCountdown() {
  function updateTimer() {
    const wDate = new Date(CONFIG.weddingDate + 'T09:00:00');
    const now   = new Date();
    const diff  = wDate - now;

    if (diff <= 0) {
      // Wedding day!
      setText('cdDays', '00');
      setText('cdHours', '00');
      setText('cdMinutes', '00');
      setText('cdSeconds', '00');
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setText('cdDays',    pad(days));
    setText('cdHours',   pad(hours));
    setText('cdMinutes', pad(minutes));
    setText('cdSeconds', pad(seconds));
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
