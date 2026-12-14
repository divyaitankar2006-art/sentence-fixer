import { soundEngine } from '../audio/soundEngine.js';
import { renderWorldEnvironment } from '../components/environments.js';
import { renderTopBar } from '../components/header.js';
import { renderStarSVG } from '../components/illustrations.js';
import { renderMascotHelper } from '../components/mascot.js';
import { LEVELS, WORLDS } from '../data/levels.js';
import {
  MAX_TOTAL_STARS,
  TOTAL_LEVELS,
  getTotalStars,
  loadProgress,
  resetProgress
} from '../utils/storage.js';

export function renderLevelSelectScreen({ navigate, newlyUnlockedLevel = null }) {
  const state = loadProgress();
  const totalStars = getTotalStars(state);
  const completedCount = state.completedLevels.length;
  const completionPct = Math.round((completedCount / TOTAL_LEVELS) * 100);

  const container = document.createElement('div');
  container.className = 'screen screen-map';

  container.appendChild(
    renderTopBar({
      backLabel: 'Home',
      onBack: () => navigate('home'),
      title: 'Adventure Map'
    })
  );

  const main = document.createElement('main');
  main.className = 'map-main';

  const mascotLine = newlyUnlockedLevel
    ? `Woohoo! Level ${newlyUnlockedLevel} is now unlocked! Tap it to keep going!`
    : completedCount === TOTAL_LEVELS
    ? 'Incredible! You conquered all 3 worlds and 15 levels! Claim your Trophy or replay any stage!'
    : `Choose a world stop! Level ${state.unlockedLevel} is ready for you!`;

  const worldsHtml = WORLDS.map((world) => {
    const worldLevels = LEVELS.filter((l) => l.worldId === world.id);
    const [startLvl] = world.levelRange;
    const isWorldUnlocked = state.unlockedLevel >= startLvl;
    const worldStars = worldLevels.reduce((sum, l) => sum + (state.stars[l.id] || 0), 0);

    const nodesHtml = worldLevels
      .map((level, idx) => {
        const isUnlocked = level.id <= state.unlockedLevel;
        const isCompleted = state.completedLevels.includes(level.id);
        const starsEarned = state.stars[level.id] || 0;
        const isJustUnlocked = newlyUnlockedLevel === level.id;
        const offsetClass = idx % 2 === 0 ? 'node-offset-up' : 'node-offset-down';

        return `
          <div class="map-node-slot ${offsetClass} ${level.isBoss ? 'is-boss-slot' : ''}">
            ${
              idx > 0
                ? `<div class="path-connector ${isUnlocked ? 'is-lit' : ''}" aria-hidden="true">
                     <span>•</span><span>•</span><span>•</span>
                   </div>`
                : ''
            }
            <div
              class="map-node-card ${isUnlocked ? 'is-unlocked' : 'is-locked'} ${
          isCompleted ? 'is-completed' : ''
        } ${isJustUnlocked ? 'is-just-unlocked' : ''} ${level.isBoss ? 'is-boss-node' : ''} ${
          level.isFinalBoss ? 'is-final-boss-node' : ''
        }"
              style="--node-color: ${level.themeColor}; --node-accent: ${level.accentColor}"
              data-level-id="${level.id}"
            >
              ${
                level.isBoss
                  ? `<div class="boss-crown-tag">${
                      level.isFinalBoss ? '👑 FINAL BOSS' : '⚔️ BOSS'
                    }</div>`
                  : ''
              }

              <button
                type="button"
                class="circle-level-btn"
                data-start-level="${level.id}"
                ${isUnlocked ? '' : 'disabled'}
                aria-label="Level ${level.id}: ${level.name}${isUnlocked ? '' : ' (Locked)'}"
              >
                <span class="circle-icon" aria-hidden="true">${isUnlocked ? level.iconEmoji : '🔒'}</span>
                <span class="circle-num">${level.id}</span>
                ${
                  isCompleted
                    ? '<span class="node-completed-badge" title="Completed">✓</span>'
                    : ''
                }
              </button>

              <div class="node-stars-row" aria-label="${starsEarned} of 3 stars">
                ${[1, 2, 3]
                  .map((n) => renderStarSVG({ filled: n <= starsEarned, size: level.isBoss ? 24 : 20 }))
                  .join('')}
              </div>

              <div class="node-label-box">
                <strong class="node-title">${level.name}</strong>
                <span class="node-mode">${level.gameplayLabel}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <section
        class="world-zone world-${world.slug} ${world.isDark ? 'is-dark-world' : ''} ${
      isWorldUnlocked ? 'is-world-open' : 'is-world-locked'
    }"
        id="world-section-${world.id}"
        style="background: ${world.bgGradient}; --world-accent: ${world.accentColor}"
      >
        ${renderWorldEnvironment(world.id)}

        <div class="world-zone-inner">
          <div class="world-banner-header">
            <div class="world-title-group">
              <span class="world-pill">WORLD ${world.id} • LEVELS ${world.levelRange[0]}–${
      world.levelRange[1]
    }</span>
              <h2 class="world-heading">${world.badgeEmoji} ${world.name}</h2>
              <p class="world-tagline">${world.tagline}</p>
            </div>

            <div class="world-progress-pill">
              ${renderStarSVG({ filled: true, size: 22 })}
              <span><strong>${worldStars}</strong> / 15 Stars</span>
              ${!isWorldUnlocked ? '<span class="world-lock-chip">🔒 Locked</span>' : ''}
            </div>
          </div>

          <div class="adventure-trail-row">
            ${nodesHtml}
          </div>
        </div>
      </section>
    `;
  }).join('');

  main.innerHTML = `
    <div class="map-container">
      <div class="map-header-row">
        <div class="map-title-block">
          <h1 class="section-title">Magical Adventure Map 🗺️</h1>
          <div class="overall-progress-card">
            <div class="overall-progress-top">
              <span class="progress-label">Journey Progress: <strong>${completedCount} / ${TOTAL_LEVELS} Levels (${completionPct}%)</strong></span>
              <span class="progress-stars-summary">⭐ ${totalStars} / ${MAX_TOTAL_STARS} Stars</span>
            </div>
            <div class="overall-progress-track">
              <div class="overall-progress-fill" style="width: ${completionPct}%"></div>
            </div>
          </div>

          <div class="world-jump-bar" aria-label="Jump to World">
            ${WORLDS.map(
              (w) => `
              <button type="button" class="btn-pill btn-world-jump" data-jump-world="${w.id}">
                <span>${w.badgeEmoji}</span>
                <span>World ${w.id}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        ${renderMascotHelper({
          mood: newlyUnlockedLevel ? 'excited' : 'happy',
          size: 92,
          message: mascotLine
        })}
      </div>

      <div class="worlds-stack">
        ${worldsHtml}
      </div>

      <div class="map-bottom-actions">
        ${
          completedCount === TOTAL_LEVELS
            ? `<button type="button" class="btn-3d btn-trophy-view" id="view-final-win-btn">
                 🏆 View Grand Trophy Screen
               </button>`
            : ''
        }
        <button type="button" class="btn-pill btn-reset-progress" id="reset-progress-btn">
          🔄 Reset Progress
        </button>
      </div>
    </div>

    <div class="modal-backdrop hidden" id="reset-modal" role="dialog" aria-modal="true" aria-labelledby="reset-modal-title">
      <div class="modal-card">
        <div class="modal-emoji">🧭</div>
        <h2 id="reset-modal-title">Start a Fresh Adventure?</h2>
        <p>This will clear your stars and lock Levels 2–15 again so you can replay from Beginner Village.</p>
        <div class="modal-actions">
          <button type="button" class="btn-3d btn-modal-cancel" id="cancel-reset-btn">Keep My Stars</button>
          <button type="button" class="btn-3d btn-modal-confirm" id="confirm-reset-btn">Yes, Reset!</button>
        </div>
      </div>
    </div>
  `;

  container.appendChild(main);

  if (newlyUnlockedLevel) {
    soundEngine.playUnlock();
  }

  main.querySelectorAll('[data-jump-world]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      const target = main.querySelector(`#world-section-${btn.dataset.jumpWorld}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  main.querySelectorAll('[data-start-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const id = Number(btn.getAttribute('data-start-level'));
      soundEngine.playClick();
      navigate('gameplay', { levelId: id });
    });
  });

  const finalWinBtn = main.querySelector('#view-final-win-btn');
  if (finalWinBtn) {
    finalWinBtn.addEventListener('click', () => {
      soundEngine.playClick();
      navigate('finalWin');
    });
  }

  const resetModal = main.querySelector('#reset-modal');
  main.querySelector('#reset-progress-btn').addEventListener('click', () => {
    soundEngine.playClick();
    resetModal.classList.remove('hidden');
  });
  main.querySelector('#cancel-reset-btn').addEventListener('click', () => {
    soundEngine.playClick();
    resetModal.classList.add('hidden');
  });
  main.querySelector('#confirm-reset-btn').addEventListener('click', () => {
    soundEngine.playClick();
    resetProgress();
    navigate('levelSelect');
  });

  return container;
}
