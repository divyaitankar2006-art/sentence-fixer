import { soundEngine } from '../audio/soundEngine.js';
import { launchConfetti } from '../components/confetti.js';
import { renderWorldEnvironment } from '../components/environments.js';
import { renderTopBar } from '../components/header.js';
import { renderStarSVG, renderTrophySVG } from '../components/illustrations.js';
import { renderDetectiveSVG } from '../components/mascot.js';
import {
  MAX_TOTAL_STARS,
  TOTAL_LEVELS,
  getTotalScore,
  getTotalStars,
  loadProgress,
  resetProgress
} from '../utils/storage.js';

export function renderFinalWinScreen({ navigate }) {
  const state = loadProgress();
  const totalScore = getTotalScore(state);
  const totalStars = getTotalStars(state);
  const levelsCompleted = state.completedLevels.length;

  const container = document.createElement('div');
  container.className = 'screen screen-final-win';
  container.insertAdjacentHTML('beforeend', renderWorldEnvironment(4));

  container.appendChild(
    renderTopBar({
      backLabel: 'Map',
      onBack: () => {
        stopShower();
        navigate('levelSelect');
      },
      title: 'Grand Victory!',
      isDark: true
    })
  );

  const main = document.createElement('main');
  main.className = 'final-win-main';

  main.innerHTML = `
    <div class="final-win-card">
      <div class="win-crown-tag">👑 CASE CLOSED! ALL 4 WORLDS &amp; 20 LEVELS CONQUERED!</div>

      <h1 class="final-win-title">CONGRATULATIONS, SENTENCE MASTER!</h1>
      <p class="final-win-subtitle">
        You fixed every broken sentence across the Village, Forest, Fantasy City, and Detective Castle!
      </p>

      <div class="final-stage-visual">
        <div class="trophy-float-wrap">
          ${renderTrophySVG(175)}
        </div>
        <div class="final-mascot-cheer">
          ${renderDetectiveSVG({ mood: 'excited', size: 130 })}
        </div>
      </div>

      <div class="final-stats-grid">
        <div class="final-stat-card stat-gold">
          <span class="fs-icon">🏆</span>
          <strong class="fs-val">${totalScore}</strong>
          <span class="fs-lbl">Total Score</span>
        </div>

        <div class="final-stat-card stat-stars">
          <span class="fs-icon">${renderStarSVG({ filled: true, size: 32 })}</span>
          <strong class="fs-val">${totalStars} / ${MAX_TOTAL_STARS}</strong>
          <span class="fs-lbl">Total Stars Earned</span>
        </div>

        <div class="final-stat-card stat-levels">
          <span class="fs-icon">🗺️</span>
          <strong class="fs-val">${levelsCompleted} / ${TOTAL_LEVELS}</strong>
          <span class="fs-lbl">Levels Completed</span>
        </div>
      </div>

      <div class="final-win-actions">
        <button type="button" class="btn-3d btn-play-now" id="win-play-again-btn">
          🔄 Play Again
        </button>
        <button type="button" class="btn-3d btn-how-to-play" id="win-home-btn">
          🏠 Back to Home
        </button>
      </div>
    </div>
  `;

  container.appendChild(main);

  soundEngine.playCelebrate();
  launchConfetti({ count: 110, spread: 'shower' });

  const showerTimer = window.setInterval(() => {
    if (!document.body.contains(container)) {
      stopShower();
      return;
    }
    launchConfetti({ count: 35, spread: 'shower' });
  }, 1900);

  function stopShower() {
    clearInterval(showerTimer);
  }

  main.querySelector('#win-play-again-btn').addEventListener('click', () => {
    soundEngine.playClick();
    stopShower();
    resetProgress();
    navigate('levelSelect');
  });

  main.querySelector('#win-home-btn').addEventListener('click', () => {
    soundEngine.playClick();
    stopShower();
    navigate('home');
  });

  return container;
}
