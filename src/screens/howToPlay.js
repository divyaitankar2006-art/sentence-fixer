import { soundEngine } from '../audio/soundEngine.js';
import { renderTopBar } from '../components/header.js';
import { renderMascotHelper } from '../components/mascot.js';

const STEPS = [
  {
    num: 1,
    icon: '👀',
    color: '#FF8C42',
    title: 'Read the broken sentence',
    desc: 'Look closely at the clues in the sentence.',
    example: '<span class="bad-clue">i like cats</span>'
  },
  {
    num: 2,
    icon: '🔍',
    color: '#7B61FF',
    title: 'Find the mistake',
    desc: 'Check the first letter, names, and the end!',
    example: '<span class="spot-clue">i</span> needs a cap &amp; an ending!'
  },
  {
    num: 3,
    icon: '🛠️',
    color: '#2EC4B6',
    title: 'Fix the sentence',
    desc: 'Click, drag, pick, or type to fix the clue!',
    example: '<span class="good-clue">I like cats.</span>'
  },
  {
    num: 4,
    icon: '✅',
    color: '#FF5E7E',
    title: 'Submit your answer',
    desc: 'Get instant detective feedback & streak bonuses!',
    example: '⚡ +100 pts + Streak!'
  },
  {
    num: 5,
    icon: '⭐',
    color: '#F59E0B',
    title: 'Earn stars across 4 worlds',
    desc: 'Collect up to 3 stars in every level across all 20 stages!',
    example: '⭐⭐⭐ 60 Stars Total!'
  }
];

export function renderHowToPlayScreen({ navigate }) {
  const container = document.createElement('div');
  container.className = 'screen screen-howto';

  container.appendChild(
    renderTopBar({
      backLabel: 'Home',
      onBack: () => navigate('home'),
      title: 'Detective Training'
    })
  );

  const main = document.createElement('main');
  main.className = 'howto-main';

  main.innerHTML = `
    <div class="howto-container">
      <div class="howto-header">
        <h1 class="section-title">How to Play 🕵️‍♀️</h1>
        ${renderMascotHelper({
          mood: 'happy',
          size: 92,
          message: 'Follow these 5 easy detective steps to fix every broken sentence!'
        })}
      </div>

      <div class="steps-grid">
        ${STEPS.map(
          (step) => `
          <article class="step-card" style="--step-color: ${step.color}">
            <div class="step-badge">${step.num}</div>
            <div class="step-icon" aria-hidden="true">${step.icon}</div>
            <h2 class="step-title">${step.title}</h2>
            <p class="step-desc">${step.desc}</p>
            <div class="step-example">${step.example}</div>
          </article>
        `
        ).join('')}
      </div>

      <section class="clue-guide-card" aria-label="Detective Punctuation Clues">
        <h2 class="clue-guide-title">🧰 Your Detective Toolkit</h2>
        <div class="clue-toolkit-grid">
          <div class="toolkit-item">
            <span class="toolkit-symbol sym-cap">Aa</span>
            <div>
              <strong>Capital Letters</strong>
              <p>Start every sentence, people's names, days, and the word <em>"I"</em> with a BIG letter!</p>
            </div>
          </div>
          <div class="toolkit-item">
            <span class="toolkit-symbol sym-dot">.</span>
            <div>
              <strong>Full Stop</strong>
              <p>Ends a calm telling sentence. <em>"The cat is sleeping."</em></p>
            </div>
          </div>
          <div class="toolkit-item">
            <span class="toolkit-symbol sym-q">?</span>
            <div>
              <strong>Question Mark</strong>
              <p>Ends a sentence that asks something. <em>"Where is my hat?"</em></p>
            </div>
          </div>
          <div class="toolkit-item">
            <span class="toolkit-symbol sym-ex">!</span>
            <div>
              <strong>Exclamation Mark</strong>
              <p>Shows excitement or strong feelings! <em>"What a big surprise!"</em></p>
            </div>
          </div>
        </div>
      </section>

      <div class="howto-footer">
        <button type="button" class="btn-3d btn-play-now" id="howto-start-btn">
          <span>Let's Start Solving!</span>
          <span aria-hidden="true">🚀</span>
        </button>
      </div>
    </div>
  `;

  container.appendChild(main);

  main.querySelector('#howto-start-btn').addEventListener('click', () => {
    soundEngine.playClick();
    navigate('levelSelect');
  });

  return container;
}

