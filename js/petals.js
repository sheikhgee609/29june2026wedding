/**
 * petals.js — Falling flower petals animation
 */

const PETAL_COLORS = ['#f9c6d0','#f7a8b8','#fbd5e0','#fce4ec','#f48fb1','#f8bbd9','#fff0f5'];

function createPetal(container) {
  const petal = document.createElement('div');
  petal.className = 'petal';

  const size = Math.random() * 12 + 6;
  const left = Math.random() * 100;
  const delay = Math.random() * 8;
  const duration = Math.random() * 6 + 6;
  const color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
  const rotate = Math.random() * 360;

  petal.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size * 0.7}px;
    background: ${color};
    border-radius: 50% 0 50% 0;
    left: ${left}%;
    top: -20px;
    opacity: ${Math.random() * 0.6 + 0.4};
    transform: rotate(${rotate}deg);
    animation: petalFall ${duration}s ${delay}s linear infinite;
    pointer-events: none;
  `;

  container.appendChild(petal);
  return petal;
}

function startEnvelopePetals() {
  const bg = document.getElementById('petalsBg');
  if (!bg) return;
  bg.innerHTML = '';
  for (let i = 0; i < 20; i++) createPetal(bg);
}

function startHeroPetals() {
  const bg = document.getElementById('petalsHero');
  if (!bg) return;
  bg.innerHTML = '';
  for (let i = 0; i < 30; i++) createPetal(bg);
}

// Inject keyframes
(function injectPetalCSS() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes petalFall {
      0%   { transform: translateY(-20px) rotate(0deg) translateX(0); opacity: 0.9; }
      25%  { transform: translateY(25vh) rotate(90deg) translateX(30px); }
      50%  { transform: translateY(50vh) rotate(180deg) translateX(-20px); }
      75%  { transform: translateY(75vh) rotate(270deg) translateX(25px); }
      100% { transform: translateY(110vh) rotate(360deg) translateX(0); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();
