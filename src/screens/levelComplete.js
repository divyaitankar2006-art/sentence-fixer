import { soundEngine } from '../audio/soundEngine.js';
import { launchConfetti } from '../components/confetti.js';
import { renderWorldEnvironment } from '../components/environments.js';
import { renderTopBar } from '../components/header.js';
import { renderStarSVG } from '../components/illustrations.js';
import { renderMascotHelper } from '../components/mascot.js';
import { getLevelById, getWorldForLevel } from '../data/levels.js';
import { TOTAL_LEVELS } from '../utils/storage.js';

export function renderLevelCompleteScreen({
  levelId,
  score,
  earnedStars,
  firstTryCount,
  totalQuestions,
  bestStreak,
  unlockedNew,
  navigate
}) {
  const level = getLevelById(levelId);
  const world = getWorldForLevel(levelId);
  const nextLevel = levelId < TOTAL_LEVELS ? getLevelById(levelId + 1) : null;
  const nextWorld = nextLevel ? getWorldForLevel(nextLevel.id) : null;

  const container = document.createElement('div');
  container.className = `screen screen-complete ${world.isDark ? 'is-mystery-theme' : ''}`;
  container.style.background = world.bgGradient;
  container.insertAdjacentHTML('beforeend', renderWorldEnvironment(world.id));

  container.appendChild(
    renderTopBar({
      backLabel: 'Map',
      onBack: () => navigate('levelSelect'),
      title: `${world.badgeEmoji} Level ${level.id} Complete!`,
      isDark: Boolean(world.isDark)
    })
  );

  const praiseTitle =
    earnedStars === 3
      ? 'Sentence Master! 🌟'
      : earnedStars === 2
      ? 'Super Detective! 🕵️‍♂️'
      : 'Great Job, Sleuth! 🎉';

  const main = document.createElement('main');
  main.className = 'complete-main';

  main.innerHTML = `
    <div class="complete-card">
      <div class="complete-ribbon">
        ${level.isBoss ? `👑 BOSS LEVEL ${level.id} DEFEATED!` : `LEVEL ${level.id} COMPLETE`}
      </div>
      <h1 class="complete-title">${praiseTitle}</h1>
      <p class="complete-subtitle">You solved <strong>${level.iconEmoji} ${level.name}</strong> in <em>${world.name}</em>!</p>

      <div class="complete-stars-stage" aria-label="Earned ${earnedStars} out of 3 stars">
        ${[1, 2, 3]
          .map(
            (n) => `
          <div class="complete-star-slot ${n <= earnedStars ? 'will-pop' : ''}" data-star-num="${n}">
            ${renderStarSVG({ filled: n <= earnedStars, size: 68 })}
          </div>
        `
          )
          .join('')}
      </div>

      ${
        unlockedNew
          ? `<div class="unlock-banner">
               <span>🔓</span>
               <span>Unlocked: <strong>Level ${unlockedNew} — ${nextLevel?.name || ''}</strong>${
              nextWorld && nextWorld.id !== world.id
                ? ` (${nextWorld.badgeEmoji} New World: ${nextWorld.name}!)`
                : ''
            }</span>
             </div>`
          : ''
      }

      <div class="complete-stats-grid">
        <div class="complete-stat">
          <span class="cs-val">${score}</span>
          <span class="cs-lbl">Level Score</span>
        </div>
        <div class="complete-stat">
          <span class="cs-val">${firstTryCount} / ${totalQuestions}</span>
          <span class="cs-lbl">1st-Try Clues</span>
        </div>
        <div class="complete-stat">
          <span class="cs-val">${bestStreak}🔥</span>
          <span class="cs-lbl">Best Streak</span>
        </div>
      </div>

      ${renderMascotHelper({
        mood: 'excited',
        size: 96,
        message:
          levelId === TOTAL_LEVELS
            ? 'You conquered ALL 3 worlds and solved the Ultimate Mystery! Come claim your Grand Trophy!'
            : nextLevel
            ? `Woohoo! Ready for Level ${nextLevel.id}: ${nextLevel.name}?`
            : 'Amazing detective work!'
      })}

      <div class="complete-actions">
        ${
          levelId === TOTAL_LEVELS
            ? `<button type="button" class="btn-3d btn-play-now" id="lc-grand-trophy-btn">
                 🏆 Claim Grand Trophy!
               </button>`
            : `<button type="button" class="btn-3d btn-play-now" id="lc-next-btn">
                 Next: Level ${levelId + 1} →
               </button>`
        }
        <button type="button" class="btn-3d btn-how-to-play" id="lc-replay-btn">
          🔄 Replay Level
        </button>
        <button type="button" class="btn-pill btn-map-secondary" id="lc-map-btn">
          🗺️ Adventure Map
        </button>
      </div>
    </div>
  `;

  container.appendChild(main);

  soundEngine.playCelebrate();
  launchConfetti({ count: 95, spread: 'burst' });

  for (let i = 1; i <= earnedStars; i += 1) {
    const slot = main.querySelector(`.complete-star-slot[data-star-num="${i}"]`);
    setTimeout(() => {
      if (slot) slot.classList.add('is-popped');
      soundEngine.playStar(i);
    }, i * 320);
  }

  const nextBtn = main.querySelector('#lc-next-btn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      soundEngine.playClick();
      navigate('gameplay', { levelId: levelId + 1 });
    });
  }

  const trophyBtn = main.querySelector('#lc-grand-trophy-btn');
  if (trophyBtn) {
    trophyBtn.addEventListener('click', () => {
      soundEngine.playClick();
      navigate('finalWin');
    });
  }

  main.querySelector('#lc-replay-btn').addEventListener('click', () => {
    soundEngine.playClick();
    navigate('gameplay', { levelId });
  });

  main.querySelector('#lc-map-btn').addEventListener('click', () => {
    soundEngine.playClick();
    navigate('levelSelect', { newlyUnlockedLevel: unlockedNew });
  });

  return container;
}
