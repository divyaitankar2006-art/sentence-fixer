import { soundEngine } from '../audio/soundEngine.js';
import { renderWorldEnvironment } from '../components/environments.js';
import { renderTopBar } from '../components/header.js';
import { renderStarSVG } from '../components/illustrations.js';
import { renderDetectiveSVG } from '../components/mascot.js';
import { WORLDS } from '../data/levels.js';
import {
  MAX_TOTAL_STARS,
  TOTAL_LEVELS,
  getDetectiveRank,
  getTotalScore,
  getTotalStars,
  loadProgress
} from '../utils/storage.js';

export function renderHomeScreen({ navigate }) {
  const state = loadProgress();
  const totalStars = getTotalStars(state);
  const totalScore = getTotalScore(state);
  const completedCount = state.completedLevels.length;
  const rank = getDetectiveRank(totalStars);

  const container = document.createElement('div');
  container.className = 'screen screen-home';
  container.insertAdjacentHTML('beforeend', renderWorldEnvironment(1));

  container.appendChild(renderTopBar({ showStats: false }));

  const main = document.createElement('main');
  main.className = 'home-hero';

  const worldBadgesHtml = WORLDS.map((w) => {
    const [start, end] = w.levelRange;
    let clearedInWorld = 0;
    for (let id = start; id <= end; id += 1) {
      if (state.completedLevels.includes(id)) clearedInWorld += 1;
    }
    const isCleared = clearedInWorld === 5;
    return `
      <div class="home-world-pill ${isCleared ? 'is-cleared' : 'is-active'}">
        <span>${w.badgeEmoji}</span>
        <span>${w.shortName}</span>
        <span>${isCleared ? '✓' : `${clearedInWorld}/5`}</span>
      </div>
    `;
  }).join('');

  main.innerHTML = `
    <div class="home-card">
      <div class="home-floating-badges" aria-hidden="true">
        <span class="badge-float bf-1">Aa</span>
        <span class="badge-float bf-2">?</span>
        <span class="badge-float bf-3">!</span>
        <span class="badge-float bf-4">★</span>
      </div>

      <div class="home-badge-row">
        <span class="pill-tag">🕵️‍♂️ 3D Detective Adventure • 4 Worlds • 20 Unlocked Levels</span>
      </div>

      <div class="home-logo-wrap">
        <div class="logo-emblem" aria-hidden="true">🔍</div>
        <h1 class="game-logo">
          <span class="logo-word logo-word-1">SENTENCE</span>
          <span class="logo-word logo-word-2">FIXER</span>
        </h1>
        <p class="game-subtitle">Become a Sentence Detective!</p>
      </div>

      <div class="home-center-stage">
        <div class="home-mascot-box">
          <div class="mascot-spotlight"></div>
          <div class="mascot-float">
            ${renderDetectiveSVG({ mood: 'excited', size: 185 })}
          </div>
          <div class="home-bubble">
            <p>✨ Explore all <strong>4 Worlds &amp; 20 Levels</strong> right now to fix broken sentences!</p>
          </div>
        </div>

        <div class="home-actions-col">
          <button type="button" class="btn-3d btn-play-now btn-play-pulse" id="home-play-btn">
            <span class="btn-icon">▶</span>
            <span>PLAY NOW</span>
            <span class="btn-sparkle" aria-hidden="true">✨</span>
          </button>

          <button type="button" class="btn-3d btn-how-to-play" id="home-howto-btn">
            <span class="btn-icon">📖</span>
            <span>How to Play</span>
          </button>

          <div class="home-progress-panel">
            <div class="progress-panel-head">
              <span class="rank-pill">🎖️ ${rank}</span>
              <span class="levels-pill">${completedCount} / ${TOTAL_LEVELS} Levels</span>
            </div>

            <div class="progress-stats-row">
              <div class="home-stat-box">
                <div class="home-stat-value">
                  ${renderStarSVG({ filled: true, size: 24 })}
                  <span>${totalStars} <small>/ ${MAX_TOTAL_STARS}</small></span>
                </div>
                <span class="home-stat-label">Stars Earned</span>
              </div>

              <div class="home-stat-box">
                <div class="home-stat-value">
                  <span aria-hidden="true">🏆</span>
                  <span>${totalScore}</span>
                </div>
                <span class="home-stat-label">Total Score</span>
              </div>
            </div>

            <div class="mini-progress-track" aria-label="Adventure progress ${completedCount} of ${TOTAL_LEVELS} levels">
              <div class="mini-progress-fill" style="width: ${(completedCount / TOTAL_LEVELS) * 100}%"></div>
            </div>

            <div class="home-worlds-strip">
              ${worldBadgesHtml}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.appendChild(main);

  container.querySelector('#home-play-btn').addEventListener('click', () => {
    soundEngine.playClick();
    navigate('levelSelect');
  });

  container.querySelector('#home-howto-btn').addEventListener('click', () => {
    soundEngine.playClick();
    navigate('howToPlay');
  });

  return container;
}
