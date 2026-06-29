/**
 * bgm.js — Background music control
 *
 * HOW TO CHANGE MUSIC:
 * 1. Put your mp3 file inside the /audio/ folder
 * 2. Open js/config.js
 * 3. Change: bgmFile: "audio/your-song-name.mp3"
 * 4. Change: bgmLabel: "Song Title"
 */

let bgmPlaying = false;
let bgmStarted = false;

function toggleBGM() {
  const audio = document.getElementById('bgmAudio');
  const btn   = document.getElementById('bgmBtn');
  if (!audio) return;

  if (bgmPlaying) {
    audio.pause();
    bgmPlaying = false;
    btn.classList.remove('playing');
    btn.title = 'Play Music';
  } else {
    audio.play().then(() => {
      bgmPlaying = true;
      bgmStarted = true;
      btn.classList.add('playing');
      btn.title = 'Pause Music';
    }).catch(err => {
      console.warn('BGM autoplay blocked:', err);
    });
  }
}

// Auto-start BGM on first user interaction
function tryAutoplay() {
  if (bgmStarted) return;
  const audio = document.getElementById('bgmAudio');
  if (!audio) return;
  audio.volume = 0.5;
  audio.play().then(() => {
    bgmPlaying = true;
    bgmStarted = true;
    const btn = document.getElementById('bgmBtn');
    if (btn) {
      btn.classList.add('playing');
      btn.title = 'Pause Music';
    }
  }).catch(() => {
    // Browser blocked autoplay — user must click manually
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Try to autoplay when user first clicks/touches anywhere
  document.addEventListener('click',     tryAutoplay, { once: true });
  document.addEventListener('touchstart', tryAutoplay, { once: true });
});
