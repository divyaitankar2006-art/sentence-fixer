import { soundEngine } from '../audio/soundEngine.js';
import { MAX_TOTAL_STARS, getTotalScore, getTotalStars, loadProgress } from '../utils/storage.js';
import { renderStarSVG } from './illustrations.js';

export function renderTopBar({
  backLabel = null,
  onBack = null,
  title = '',
  showStats = true,
  isDark = false
} = {}) {
  const state = loadProgress();
  const totalStars = getTotalStars(state);
  const totalScore = getTotalScore(state);

  const wrapper = document.createElement('header');
  wrapper.className = `top-bar ${isDark ? 'is-dark' : ''}`;

  wrapper.innerHTML = `
    <div class="top-bar-left">
      ${
        backLabel
          ? `<button type="button" class="btn-pill btn-back" id="nav-back-btn">
               <span aria-hidden="true">←</span>
               <span>${backLabel}</span>
             </button>`
          : `<div class="brand-mini">
               <span class="brand-badge">🔍</span>
               <span class="brand-mini-text">Sentence Fixer</span>
             </div>`
      }
      ${title ? `<span class="top-bar-title">${title}</span>` : ''}
    </div>

    <div class="top-bar-right">
      ${
        showStats
          ? `<div class="stat-pill stat-stars" title="Total Stars Earned">
               ${renderStarSVG({ filled: true, size: 20 })}
               <span>${totalStars} / ${MAX_TOTAL_STARS}</span>
             </div>
             <div class="stat-pill stat-score" title="Total Detective Score">
               <span aria-hidden="true">🏆</span>
               <span>${totalScore}</span>
             </div>`
          : ''
      }
      <button type="button" class="btn-icon-toggle ${soundEngine.soundOn ? 'is-on' : 'is-off'}" id="toggle-sound-btn" aria-label="Toggle Sound Effects" title="Sound Effects">
        <span class="toggle-emoji">${soundEngine.soundOn ? '🔊' : '🔇'}</span>
        <span class="toggle-label">SFX ${soundEngine.soundOn ? 'ON' : 'OFF'}</span>
      </button>
      <button type="button" class="btn-icon-toggle ${soundEngine.musicOn ? 'is-on' : 'is-off'}" id="toggle-music-btn" aria-label="Toggle Background Music" title="Background Music">
        <span class="toggle-emoji">${soundEngine.musicOn ? '🎵' : '🔕'}</span>
        <span class="toggle-label">Music ${soundEngine.musicOn ? 'ON' : 'OFF'}</span>
      </button>
    </div>
  `;

  if (backLabel && onBack) {
    wrapper.querySelector('#nav-back-btn').addEventListener('click', () => {
      soundEngine.playClick();
      onBack();
    });
  }

  const sfxBtn = wrapper.querySelector('#toggle-sound-btn');
  sfxBtn.addEventListener('click', () => {
    const isOn = soundEngine.toggleSound();
    sfxBtn.classList.toggle('is-on', isOn);
    sfxBtn.classList.toggle('is-off', !isOn);
    sfxBtn.querySelector('.toggle-emoji').textContent = isOn ? '🔊' : '🔇';
    sfxBtn.querySelector('.toggle-label').textContent = `SFX ${isOn ? 'ON' : 'OFF'}`;
  });

  const musicBtn = wrapper.querySelector('#toggle-music-btn');
  musicBtn.addEventListener('click', () => {
    soundEngine.playClick();
    const isOn = soundEngine.toggleMusic();
    musicBtn.classList.toggle('is-on', isOn);
    musicBtn.classList.toggle('is-off', !isOn);
    musicBtn.querySelector('.toggle-emoji').textContent = isOn ? '🎵' : '🔕';
    musicBtn.querySelector('.toggle-label').textContent = `Music ${isOn ? 'ON' : 'OFF'}`;
  });

  return wrapper;
}
