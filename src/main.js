import './styles/base.css';
import './styles/screens.css';

import { soundEngine } from './audio/soundEngine.js';
import { clearConfetti } from './components/confetti.js';
import { renderFinalWinScreen } from './screens/finalWin.js';
import { renderGameplayScreen } from './screens/gameplay.js';
import { renderHomeScreen } from './screens/home.js';
import { renderHowToPlayScreen } from './screens/howToPlay.js';
import { renderLevelCompleteScreen } from './screens/levelComplete.js';
import { renderLevelSelectScreen } from './screens/levelSelect.js';

function populateFloatingDecor() {
  const decor = document.getElementById('bg-decor');
  if (!decor) return;

  const items = [
    { char: 'A', top: '8%', left: '6%', size: '3.2rem', color: '#FF6B6B', dur: '13s', delay: '0s' },
    { char: '?', top: '16%', left: '88%', size: '3.6rem', color: '#6C4EFF', dur: '15s', delay: '-2s' },
    { char: '!', top: '72%', left: '7%', size: '3.4rem', color: '#F59E0B', dur: '12s', delay: '-4s' },
    { char: '★', top: '26%', left: '14%', size: '2.4rem', color: '#FFD166', dur: '16s', delay: '-6s' },
    { char: 'B', top: '64%', left: '91%', size: '3.1rem', color: '#2EC4B6', dur: '14s', delay: '-3s' },
    { char: '.', top: '82%', left: '78%', size: '4.5rem', color: '#FF6B9D', dur: '11s', delay: '-1s' },
    { char: 'Q', top: '44%', left: '4%', size: '2.8rem', color: '#38BDF8', dur: '17s', delay: '-5s' },
    { char: '★', top: '48%', left: '94%', size: '2.6rem', color: '#FF8C42', dur: '13s', delay: '-7s' },
    { char: '!', top: '10%', left: '52%', size: '2.5rem', color: '#2EC4B6', dur: '18s', delay: '-8s' },
    { char: '?', top: '88%', left: '34%', size: '2.9rem', color: '#6C4EFF', dur: '15s', delay: '-4s' }
  ];

  decor.innerHTML = items
    .map(
      (item) => `
      <span
        class="floating-glyph"
        style="top:${item.top};left:${item.left};font-size:${item.size};color:${item.color};--dur:${item.dur};--delay:${item.delay};"
      >${item.char}</span>
    `
    )
    .join('');
}

function setupAudioUnlock() {
  const unlock = () => {
    soundEngine.unlockFromGesture();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
}

function setup3DParallax() {
  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--px', targetX.toFixed(3));
          document.documentElement.style.setProperty('--py', targetY.toFixed(3));
          rafId = null;
        });
      }
    },
    { passive: true }
  );
}

function createApp() {
  const appRoot = document.getElementById('app');

  function navigate(screenName, params = {}) {
    clearConfetti();
    appRoot.innerHTML = '';

    let screenEl;
    switch (screenName) {
      case 'home':
        screenEl = renderHomeScreen({ navigate });
        break;
      case 'howToPlay':
        screenEl = renderHowToPlayScreen({ navigate });
        break;
      case 'levelSelect':
        screenEl = renderLevelSelectScreen({ navigate, ...params });
        break;
      case 'gameplay':
        screenEl = renderGameplayScreen({ navigate, ...params });
        break;
      case 'levelComplete':
        screenEl = renderLevelCompleteScreen({ navigate, ...params });
        break;
      case 'finalWin':
        screenEl = renderFinalWinScreen({ navigate });
        break;
      default:
        screenEl = renderHomeScreen({ navigate });
        break;
    }

    appRoot.appendChild(screenEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  populateFloatingDecor();
  setupAudioUnlock();
  setup3DParallax();
  navigate('home');
}

createApp();

