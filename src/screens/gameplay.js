import { soundEngine } from '../audio/soundEngine.js';
import { launchConfetti } from '../components/confetti.js';
import { renderWorldEnvironment } from '../components/environments.js';
import { renderTopBar } from '../components/header.js';
import { renderStarSVG } from '../components/illustrations.js';
import { renderMascotHelper } from '../components/mascot.js';
import {
  ENCOURAGING_MESSAGES,
  TRY_AGAIN_MESSAGES,
  getLevelById,
  getWorldForLevel
} from '../data/levels.js';
import { recordLevelCompletion } from '../utils/storage.js';
import { validateRewrite } from '../utils/validator.js';

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getLevelModeLabel(type) {
  switch (type) {
    case 'clickSelect':
      return '🔍 Click & Select';
    case 'dragDrop':
      return '✋ Drag & Drop';
    case 'multipleChoice':
      return '🎯 Choose . ? !';
    case 'scramble':
      return '🧩 Arrange Words';
    case 'rewrite':
      return '✏️ Rewrite Sentence';
    default:
      return '🕵️ Detective Clue';
  }
}

export function renderGameplayScreen({ levelId, navigate }) {
  const level = getLevelById(levelId);
  if (!level) {
    navigate('levelSelect');
    return document.createElement('div');
  }

  const world = getWorldForLevel(level.id);
  const totalQuestions = level.questions.length;
  let currentIndex = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let firstTryCount = 0;
  let attempts = 0;
  let questionSolved = false;
  let cleanupFns = [];

  const container = document.createElement('div');
  container.className = `screen screen-gameplay world-theme-${world.slug} ${
    world.isDark ? 'is-mystery-theme' : ''
  } ${level.isBoss ? 'is-boss-theme' : ''}`;
  container.style.setProperty('--lvl-theme', level.themeColor);
  container.style.setProperty('--lvl-accent', level.accentColor);
  container.style.background = world.bgGradient;

  container.insertAdjacentHTML('beforeend', renderWorldEnvironment(world.id));

  const topBar = renderTopBar({
    backLabel: 'Map',
    onBack: () => {
      cleanupCurrent();
      navigate('levelSelect');
    },
    title: `${world.badgeEmoji} ${world.shortName} • Level ${level.id}`,
    isDark: Boolean(world.isDark)
  });
  container.appendChild(topBar);

  const main = document.createElement('main');
  main.className = 'gameplay-main';
  container.appendChild(main);

  function cleanupCurrent() {
    cleanupFns.forEach((fn) => fn());
    cleanupFns = [];
  }

  function computeProjectedStars() {
    const answered = currentIndex + (questionSolved ? 1 : 0);
    if (answered === 0) return 3;
    const ratio = firstTryCount / answered;
    if (ratio >= 0.8) return 3;
    if (ratio >= 0.5) return 2;
    return 1;
  }

  function updateMascot(mood, message) {
    const slot = main.querySelector('#gameplay-mascot-slot');
    if (slot) {
      slot.innerHTML = renderMascotHelper({ mood, message, size: 92 });
    }
  }

  function updateHud() {
    const scoreEl = main.querySelector('#hud-score-val');
    const streakEl = main.querySelector('#hud-streak-val');
    const starsEl = main.querySelector('#hud-stars-preview');
    if (scoreEl) scoreEl.textContent = String(score);
    if (streakEl) {
      streakEl.textContent = `${streak}🔥`;
      streakEl.parentElement.classList.toggle('has-streak', streak >= 2);
    }
    if (starsEl) {
      const proj = computeProjectedStars();
      starsEl.innerHTML = [1, 2, 3]
        .map((n) => renderStarSVG({ filled: n <= proj, size: 20 }))
        .join('');
    }
  }

  function handleCorrect({ pointsOverride = null } = {}) {
    if (questionSolved) return;
    questionSolved = true;

    soundEngine.playCorrect();
    launchConfetti({ count: level.isBoss ? 65 : 46, spread: 'burst' });

    let earned = pointsOverride;
    let bonusText = '';

    if (earned === null) {
      if (attempts === 0) {
        firstTryCount += 1;
        streak += 1;
        bestStreak = Math.max(bestStreak, streak);
        const bonus = streak >= 2 ? Math.min(100, (streak - 1) * 25) : 0;
        earned = 100 + bonus;
        if (bonus > 0) {
          bonusText = ` (+${bonus} Streak!)`;
        }
      } else if (attempts === 1) {
        streak = 0;
        earned = 75;
      } else {
        streak = 0;
        earned = 50;
      }
    } else {
      streak = 0;
    }

    score += earned;
    updateHud();

    const q = level.questions[currentIndex];
    const isMultiMistake = (q.mistakes?.length || 0) > 1 || (q.checks?.length || 0) > 1;
    const praise = isMultiMistake
      ? 'AMAZING! You fixed all the mistakes!'
      : pickRandom(ENCOURAGING_MESSAGES);
    // Use surprised when cracking a boss mystery or high streak, happy otherwise
    const mood = level.isBoss || streak >= 3 ? 'surprised' : 'happy';
    updateMascot(mood, `${praise} +${earned} points${bonusText}`);

    const displayFix = q.fixedSentence || q.displayAnswer;

    const feedbackBox = main.querySelector('#question-feedback');
    if (feedbackBox) {
      feedbackBox.className = 'feedback-banner is-success';
      feedbackBox.innerHTML = `
        <div class="feedback-left">
          <span class="feedback-emoji">🎉</span>
          <div>
            <strong>${praise} +${earned} pts${bonusText}</strong>
            <div class="feedback-fixed-preview">Fixed: "${displayFix}"</div>
          </div>
        </div>
      `;
    }

    const submitActionBtn = main.querySelector('#bottom-submit-btn');
    if (submitActionBtn) submitActionBtn.classList.add('hidden');

    const nextBtn = main.querySelector('#bottom-next-btn');
    if (nextBtn) {
      nextBtn.classList.remove('hidden');
      nextBtn.focus();
    }
  }

  function handleWrong(customMessage) {
    attempts += 1;
    streak = 0;
    updateHud();
    soundEngine.playWrong();
    const encourage = pickRandom(TRY_AGAIN_MESSAGES);
    updateMascot('encouraging', customMessage || encourage);
  }

  function finishLevel() {
    cleanupCurrent();
    const accuracy = firstTryCount / totalQuestions;
    let earnedStars = 1;
    if (accuracy >= 0.8) {
      earnedStars = 3;
    } else if (accuracy >= 0.5) {
      earnedStars = 2;
    }

    const { unlockedNew } = recordLevelCompletion(level.id, earnedStars, score);
    navigate('levelComplete', {
      levelId: level.id,
      score,
      earnedStars,
      firstTryCount,
      totalQuestions,
      bestStreak,
      unlockedNew
    });
  }

  function renderQuestion() {
    cleanupCurrent();
    attempts = 0;
    questionSolved = false;
    const q = level.questions[currentIndex];
    const progressPct = Math.round(((currentIndex + 1) / totalQuestions) * 100);
    const projStars = computeProjectedStars();

    main.innerHTML = `
      <div class="gameplay-container">
        <!-- TOP SECTION -->
        <section class="gameplay-hud" aria-label="Level Status">
          <div class="hud-level-identity">
            <span class="hud-level-badge ${level.isBoss ? 'is-boss-badge' : ''}">
              ${level.isBoss ? '👑 BOSS' : `LEVEL ${level.id}`}
            </span>
            <h1 class="hud-level-name">${level.iconEmoji} ${level.name}</h1>
          </div>

          <div class="hud-progress-wrap">
            <div class="hud-progress-labels">
              <span class="hud-q-count">${level.isBoss ? 'Mystery Case' : 'Clue'} <strong>${
      currentIndex + 1
    }</strong> / <strong>${totalQuestions}</strong></span>
              <span class="hud-mode-pill">${getLevelModeLabel(q.type)}</span>
            </div>
            <div class="hud-progress-track">
              <div class="hud-progress-fill" style="width: ${progressPct}%"></div>
            </div>
          </div>

          <div class="hud-badges">
            <div class="hud-chip hud-stars-chip" title="Projected Stars">
              <span>Stars</span>
              <div class="hud-stars-row" id="hud-stars-preview">
                ${[1, 2, 3].map((n) => renderStarSVG({ filled: n <= projStars, size: 18 })).join('')}
              </div>
            </div>
            <div class="hud-chip hud-score-chip">
              <span>Score</span>
              <strong id="hud-score-val">${score}</strong>
            </div>
            <div class="hud-chip hud-streak-chip ${streak >= 2 ? 'has-streak' : ''}">
              <span>Streak</span>
              <strong id="hud-streak-val">${streak}🔥</strong>
            </div>
          </div>
        </section>

        <!-- MIDDLE SECTION -->
        <div id="gameplay-mascot-slot">
          ${renderMascotHelper({
            mood: currentIndex === 0 ? 'happy' : 'thinking',
            size: 92,
            message: currentIndex === 0 ? level.mascotIntro : `Ready for clue #${currentIndex + 1}? Look closely!`
          })}
        </div>

        <section class="puzzle-stage" id="puzzle-stage" aria-live="polite"></section>

        <div id="question-feedback" class="feedback-banner is-hidden"></div>

        <!-- BOTTOM SECTION -->
        <section class="gameplay-bottom-bar" aria-label="Puzzle Controls">
          <button type="button" class="btn-3d btn-bottom-hint" id="show-hint-btn">
            <span>💡</span>
            <span>Need a Hint?</span>
          </button>

          <div class="bottom-primary-actions">
            ${
              q.type === 'rewrite' || q.type === 'scramble'
                ? `<button type="button" class="btn-3d btn-submit-rewrite" id="bottom-submit-btn">
                     <span>Submit Answer</span>
                     <span aria-hidden="true">✓</span>
                   </button>`
                : ''
            }
            <button type="button" class="btn-3d btn-next-q hidden" id="bottom-next-btn">
              <span>${currentIndex + 1 < totalQuestions ? 'Next Clue →' : 'Complete Level! 🏆'}</span>
            </button>
          </div>
        </section>
      </div>
    `;

    main.querySelector('#show-hint-btn').addEventListener('click', () => {
      soundEngine.playClick();
      updateMascot('thinking', `💡 Hint: ${q.hint}`);
    });

    main.querySelector('#bottom-next-btn').addEventListener('click', () => {
      soundEngine.playClick();
      if (currentIndex + 1 < totalQuestions) {
        currentIndex += 1;
        renderQuestion();
      } else {
        finishLevel();
      }
    });

    const stage = main.querySelector('#puzzle-stage');

    if (q.type === 'clickSelect') {
      renderClickSelect(stage, q);
    } else if (q.type === 'dragDrop') {
      renderDragDrop(stage, q);
    } else if (q.type === 'multipleChoice') {
      renderMultipleChoice(stage, q);
    } else if (q.type === 'scramble') {
      renderScramble(stage, q);
    } else if (q.type === 'rewrite') {
      renderRewrite(stage, q);
    }
  }

  // =========================================================
  // MODE 1: CLICK AND SELECT (Supports 1 or Multiple Mistakes!)
  // =========================================================
  function renderClickSelect(stage, q) {
    const words = q.broken.split(' ');
    const mistakes = q.mistakes || [];
    const totalMistakes = mistakes.length;
    const endMistake = mistakes.find((m) => m.kind === 'endPunctuation');
    const fixedIds = new Set();
    let activeMistake = null;
    let spotMisses = 0;

    stage.innerHTML = `
      <div class="puzzle-instruction">
        <span class="step-pill" id="cs-progress-pill">Mistakes Fixed: 0 / ${totalMistakes}</span>
        <span id="cs-instruction-text">Tap ${
          totalMistakes > 1 ? `all <strong>${totalMistakes} mistakes</strong>` : 'the mistake'
        } in this sentence to fix it!</span>
      </div>

      <div class="sentence-tokens-box" id="cs-sentence-box">
        ${words
          .map((word, idx) => {
            const wordMistake = mistakes.find((m) => m.wordIndex === idx);
            if (wordMistake && wordMistake.kind === 'capLetter') {
              const first = word.charAt(0);
              const rest = word.slice(1);
              return `
                <span class="word-token" data-word-idx="${idx}">
                  <button type="button" class="letter-tap-btn" data-letter-idx="${idx}" aria-label="Letter ${first} in ${word}">
                    ${first}
                  </button><span class="word-rest">${rest}</span>
                </span>
              `;
            }
            return `
              <span class="word-token" data-word-idx="${idx}">
                <button type="button" class="letter-tap-btn word-whole-btn" data-letter-idx="${idx}" aria-label="Word ${word}">
                  ${word}
                </button>
              </span>
            `;
          })
          .join(' ')}
        ${
          endMistake
            ? `<button type="button" class="letter-tap-btn end-punct-tap-btn" data-end-punct="true" aria-label="Missing ending punctuation">
                 _
               </button>`
            : ''
        }
      </div>

      <div class="cs-partial-banner hidden" id="cs-partial-banner"></div>

      <div class="capital-options-area is-locked-step" id="cs-options-area">
        <p class="options-label" id="cs-options-label">Tap a mistake in the sentence above 👆</p>
        <div class="capital-options-grid" id="cs-options-grid"></div>
      </div>
    `;

    const progressPill = stage.querySelector('#cs-progress-pill');
    const instrText = stage.querySelector('#cs-instruction-text');
    const partialBanner = stage.querySelector('#cs-partial-banner');
    const optionsArea = stage.querySelector('#cs-options-area');
    const optionsLabel = stage.querySelector('#cs-options-label');
    const optionsGrid = stage.querySelector('#cs-options-grid');

    function getRemainingMistakes() {
      return mistakes.filter((m) => !fixedIds.has(m.id));
    }

    function selectMistake(mistake) {
      activeMistake = mistake;
      stage.querySelectorAll('.letter-tap-btn').forEach((b) => b.classList.remove('is-spotted'));

      const targetBtn =
        mistake.kind === 'endPunctuation'
          ? stage.querySelector('[data-end-punct="true"]')
          : stage.querySelector(`.letter-tap-btn[data-letter-idx="${mistake.wordIndex}"]`);

      if (targetBtn) {
        targetBtn.classList.add('is-spotted');
      }

      optionsArea.classList.remove('is-locked-step');
      if (mistake.kind === 'capLetter') {
        optionsLabel.innerHTML = `Pick the matching <strong>CAPITAL</strong> letter for "<strong>${mistake.wrongChar}</strong>":`;
      } else if (mistake.kind === 'endPunctuation') {
        optionsLabel.innerHTML = `Pick the missing <strong>ending punctuation</strong>:`;
      } else {
        optionsLabel.innerHTML = `Pick the correct word to fix "<strong>${mistake.wrongText}</strong>":`;
      }

      optionsGrid.innerHTML = mistake.options
        .map(
          (opt) => `
          <button type="button" class="btn-3d btn-letter-choice ${
            mistake.kind === 'wordFix' ? 'btn-word-choice' : ''
          }" data-fix-choice="${opt}">
            ${opt}
          </button>
        `
        )
        .join('');

      optionsGrid.querySelectorAll('[data-fix-choice]').forEach((choiceBtn) => {
        choiceBtn.addEventListener('click', () => {
          if (questionSolved || !activeMistake) return;
          const chosen = choiceBtn.dataset.fixChoice;
          const expected =
            activeMistake.kind === 'capLetter'
              ? activeMistake.correctChar
              : activeMistake.kind === 'endPunctuation'
              ? activeMistake.correctPunctuation
              : activeMistake.fixedText;

          if (chosen === expected) {
            fixedIds.add(activeMistake.id);
            spotMisses = 0;

            // Update the fixed token in-place!
            if (activeMistake.kind === 'capLetter' && targetBtn) {
              targetBtn.textContent = activeMistake.correctChar;
              targetBtn.classList.remove('is-spotted');
              targetBtn.classList.add('is-token-fixed');
              targetBtn.disabled = true;
            } else if (activeMistake.kind === 'wordFix' && targetBtn) {
              targetBtn.textContent = activeMistake.fixedText;
              targetBtn.classList.remove('is-spotted');
              targetBtn.classList.add('is-token-fixed');
              targetBtn.disabled = true;
            } else if (activeMistake.kind === 'endPunctuation' && targetBtn) {
              targetBtn.textContent = activeMistake.correctPunctuation;
              targetBtn.classList.remove('is-spotted');
              targetBtn.classList.add('is-token-fixed');
              targetBtn.disabled = true;
            }

            const remaining = getRemainingMistakes();
            progressPill.textContent = `Mistakes Fixed: ${fixedIds.size} / ${totalMistakes}`;

            if (remaining.length === 0) {
              partialBanner.classList.add('hidden');
              optionsArea.classList.add('is-locked-step');
              optionsGrid.innerHTML = '';
              optionsLabel.textContent = 'All mistakes fixed! 🎉';
              const sentenceBox = stage.querySelector('#cs-sentence-box');
              sentenceBox.classList.add('is-solved');
              sentenceBox.innerHTML = `<span class="solved-sentence-text">${q.fixedSentence}</span>`;
              handleCorrect();
            } else {
              soundEngine.playStar(1);
              activeMistake = null;
              optionsArea.classList.add('is-locked-step');
              optionsGrid.innerHTML = '';
              optionsLabel.textContent = 'Tap the next mistake in the sentence above 👆';

              const partialMsg =
                remaining.length === 1
                  ? `Great! You fixed ${fixedIds.size} out of ${totalMistakes} mistakes. Find the last mistake!`
                  : `Great! You fixed ${fixedIds.size} out of ${totalMistakes} mistakes. ${remaining.length} more mistakes to find!`;

              partialBanner.textContent = `✨ ${partialMsg}`;
              partialBanner.classList.remove('hidden');
              instrText.innerHTML = partialMsg;
              updateMascot('happy', `${partialMsg} (Check: ${remaining[0].hintLabel})`);
            }
          } else {
            choiceBtn.classList.remove('anim-shake');
            void choiceBtn.offsetWidth;
            choiceBtn.classList.add('anim-shake', 'is-wrong-picked');
            handleWrong(`Almost! Check the clue for ${activeMistake.hintLabel}.`);
          }
        });
      });
    }

    stage.querySelectorAll('.letter-tap-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (questionSolved) return;
        const isEnd = btn.dataset.endPunct === 'true';
        const wordIdx = isEnd ? null : Number(btn.dataset.letterIdx);
        const matching = isEnd
          ? mistakes.find((m) => m.kind === 'endPunctuation' && !fixedIds.has(m.id))
          : mistakes.find((m) => m.wordIndex === wordIdx && !fixedIds.has(m.id));

        if (matching) {
          soundEngine.playClick();
          spotMisses = 0;
          selectMistake(matching);
          updateMascot('surprised', `Aha! You spotted a mistake! Fix ${matching.hintLabel} below!`);
        } else {
          spotMisses += 1;
          btn.classList.remove('anim-shake');
          void btn.offsetWidth;
          btn.classList.add('anim-shake');
          const remaining = getRemainingMistakes();
          handleWrong(
            remaining.length
              ? `Look closely! Still left: ${remaining[0].hintLabel}.`
              : 'That part looks good already!'
          );
          if (spotMisses >= 2 && remaining.length > 0) {
            selectMistake(remaining[0]);
            updateMascot('thinking', `Look! I highlighted a mistake for you: fix ${remaining[0].hintLabel}!`);
          }
        }
      });
    });
  }

  // =========================================================
  // MODE 2: DRAG AND DROP
  // =========================================================
  function renderDragDrop(stage, q) {
    stage.innerHTML = `
      <div class="puzzle-instruction">
        <span class="step-pill">Drag &amp; Drop</span>
        <span>Drag the right punctuation mark to the glowing box at the end!</span>
      </div>

      <div class="drag-sentence-card" id="dd-sentence-card">
        <span class="sentence-display-text">${q.broken}</span>
        <div class="drop-zone" id="dd-drop-zone" aria-label="Punctuation drop area">
          <span class="drop-placeholder">Drop Here</span>
        </div>
      </div>

      <div class="drag-tray" id="dd-tray">
        ${q.options
          .map(
            (mark) => `
            <button type="button" class="drag-tile" data-mark="${mark}" aria-label="Punctuation mark ${mark}">
              ${mark}
            </button>
          `
          )
          .join('')}
      </div>
      <p class="drag-helper-note">Tip: Drag a badge into the dashed box—or tap a badge to snap it in!</p>
    `;

    const dropZone = stage.querySelector('#dd-drop-zone');
    const sentenceCard = stage.querySelector('#dd-sentence-card');
    const tiles = stage.querySelectorAll('.drag-tile');

    let activeDrag = null;

    function evaluateDrop(mark, sourceTile) {
      if (questionSolved) return;
      if (mark === q.correctPunctuation) {
        dropZone.classList.remove('is-hovered', 'anim-shake');
        dropZone.classList.add('is-filled-correct');
        dropZone.innerHTML = `<span class="placed-mark">${mark}</span>`;
        sentenceCard.classList.add('is-solved');
        tiles.forEach((t) => (t.disabled = true));
        sourceTile.classList.add('is-used-correct');
        handleCorrect();
      } else {
        dropZone.classList.remove('is-hovered', 'anim-shake');
        void dropZone.offsetWidth;
        dropZone.classList.add('anim-shake');
        sourceTile.classList.remove('anim-shake');
        void sourceTile.offsetWidth;
        sourceTile.classList.add('anim-shake');
        handleWrong(q.hint);
      }
    }

    function isOverDropZone(clientX, clientY) {
      const rect = dropZone.getBoundingClientRect();
      const pad = 22;
      return (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      );
    }

    tiles.forEach((tile) => {
      const onPointerDown = (e) => {
        if (questionSolved) return;
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();

        const startX = e.clientX;
        const startY = e.clientY;
        const rect = tile.getBoundingClientRect();
        let moved = false;

        const ghost = tile.cloneNode(true);
        ghost.className = 'drag-tile drag-ghost';
        ghost.style.width = `${rect.width}px`;
        ghost.style.height = `${rect.height}px`;
        ghost.style.left = `${rect.left}px`;
        ghost.style.top = `${rect.top}px`;

        const offsetX = startX - rect.left;
        const offsetY = startY - rect.top;

        activeDrag = { tile, ghost, mark: tile.dataset.mark };

        const onPointerMove = (moveEvent) => {
          const dx = moveEvent.clientX - startX;
          const dy = moveEvent.clientY - startY;
          if (!moved && Math.hypot(dx, dy) > 7) {
            moved = true;
            document.body.appendChild(ghost);
            tile.classList.add('is-dragging-origin');
            dropZone.classList.add('is-active-target');
          }
          if (moved) {
            ghost.style.left = `${moveEvent.clientX - offsetX}px`;
            ghost.style.top = `${moveEvent.clientY - offsetY}px`;
            const hovered = isOverDropZone(moveEvent.clientX, moveEvent.clientY);
            dropZone.classList.toggle('is-hovered', hovered);
          }
        };

        const onPointerUp = (upEvent) => {
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerUp);

          tile.classList.remove('is-dragging-origin');
          dropZone.classList.remove('is-active-target');
          if (ghost.parentNode) {
            ghost.parentNode.removeChild(ghost);
          }

          if (!moved) {
            evaluateDrop(activeDrag.mark, tile);
          } else if (isOverDropZone(upEvent.clientX, upEvent.clientY)) {
            evaluateDrop(activeDrag.mark, tile);
          } else {
            dropZone.classList.remove('is-hovered');
          }
          activeDrag = null;
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerUp);

        cleanupFns.push(() => {
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerUp);
          if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
        });
      };

      tile.addEventListener('pointerdown', onPointerDown);
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          evaluateDrop(tile.dataset.mark, tile);
        }
      });
    });
  }

  // =========================================================
  // MODE 3: CHOOSE PUNCTUATION
  // =========================================================
  function renderMultipleChoice(stage, q) {
    const labels = {
      '.': 'Full Stop',
      '?': 'Question Mark',
      '!': 'Exclamation'
    };

    stage.innerHTML = `
      <div class="puzzle-instruction">
        <span class="step-pill">Pick One</span>
        <span>Which punctuation mark completes this sentence?</span>
      </div>

      <div class="mc-sentence-card" id="mc-sentence-card">
        <span class="sentence-display-text">${q.broken}</span>
        <span class="mc-blank-slot" id="mc-blank-slot">_</span>
      </div>

      <div class="mc-options-row">
        ${q.options
          .map(
            (mark) => `
            <button type="button" class="btn-3d btn-mc-mark" data-mc-mark="${mark}">
              <span class="mc-symbol">${mark}</span>
              <span class="mc-label">${labels[mark] || ''}</span>
            </button>
          `
          )
          .join('')}
      </div>
    `;

    const blankSlot = stage.querySelector('#mc-blank-slot');
    const sentenceCard = stage.querySelector('#mc-sentence-card');
    const btns = stage.querySelectorAll('.btn-mc-mark');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (questionSolved) return;
        const chosen = btn.dataset.mcMark;
        if (chosen === q.correctPunctuation) {
          blankSlot.textContent = chosen;
          blankSlot.classList.add('is-filled');
          sentenceCard.classList.add('is-solved');
          btn.classList.add('is-correct');
          btns.forEach((b) => (b.disabled = true));
          handleCorrect();
        } else {
          btn.classList.remove('anim-shake');
          void btn.offsetWidth;
          btn.classList.add('anim-shake', 'is-wrong-picked');
          handleWrong(q.hint);
        }
      });
    });
  }

  // =========================================================
  // MODE 4: REWRITE THE SENTENCE (Multi-Mistake Validator)
  // =========================================================
  function renderRewrite(stage, q) {
    const totalMistakes = (q.checks || []).length || 1;

    stage.innerHTML = `
      <div class="puzzle-instruction">
        <span class="step-pill">Mistakes to Fix: ${totalMistakes}</span>
        <span>Type the fixed sentence and fix <strong>all ${totalMistakes} mistakes</strong>!</span>
      </div>

      <div class="rewrite-broken-card">
        <span class="broken-tag">Broken Clue:</span>
        <p class="broken-sentence-quote">"${q.broken}"</p>
      </div>

      <form class="rewrite-form" id="rewrite-form" novalidate>
        <div class="rewrite-input-wrap">
          <input
            type="text"
            id="rewrite-input"
            class="rewrite-input"
            placeholder="Type the fixed sentence here..."
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            aria-label="Type the corrected sentence"
          />
        </div>

        <div class="rewrite-tools-row">
          <div class="quick-punct-bar" aria-label="Quick punctuation buttons">
            <span>Quick Add:</span>
            <button type="button" class="btn-quick-mark" data-insert=".">.</button>
            <button type="button" class="btn-quick-mark" data-insert="?">?</button>
            <button type="button" class="btn-quick-mark" data-insert="!">!</button>
          </div>
        </div>

        <div class="rewrite-hint-inline hidden" id="rewrite-diagnostic"></div>
        <div class="rewrite-reveal-box hidden" id="rewrite-reveal-box">
          <p>🕵️ Let's check the complete fixed sentence:</p>
          <strong class="revealed-answer">"${q.displayAnswer}"</strong>
          <button type="button" class="btn-3d btn-use-answer" id="use-revealed-btn">
            Got It! Continue →
          </button>
        </div>
      </form>
    `;

    const form = stage.querySelector('#rewrite-form');
    const input = stage.querySelector('#rewrite-input');
    const diagnostic = stage.querySelector('#rewrite-diagnostic');
    const revealBox = stage.querySelector('#rewrite-reveal-box');
    const bottomSubmitBtn = main.querySelector('#bottom-submit-btn');

    input.focus();

    stage.querySelectorAll('.btn-quick-mark').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (questionSolved) return;
        soundEngine.playClick();
        const mark = btn.dataset.insert;
        input.value = `${input.value.trimEnd()}${mark}`;
        input.focus();
      });
    });

    function submitRewrite() {
      if (questionSolved) return;

      const result = validateRewrite(input.value, q);

      if (result.isCorrect) {
        input.classList.remove('is-wrong');
        input.classList.add('is-correct');
        input.disabled = true;
        if (bottomSubmitBtn) bottomSubmitBtn.disabled = true;
        diagnostic.classList.add('hidden');
        revealBox.classList.add('hidden');
        handleCorrect();
      } else {
        input.classList.remove('anim-shake');
        void input.offsetWidth;
        input.classList.add('anim-shake', 'is-wrong');
        diagnostic.textContent = `💡 ${result.feedbackMessage}`;
        diagnostic.classList.remove('hidden');
        handleWrong(result.feedbackMessage);

        if (attempts >= 3) {
          revealBox.classList.remove('hidden');
          updateMascot('encouraging', `No worries! Look closely at the complete answer below, then click "Got It!"`);
        }
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      submitRewrite();
    });

    if (bottomSubmitBtn) {
      bottomSubmitBtn.addEventListener('click', submitRewrite);
    }

    stage.querySelector('#use-revealed-btn').addEventListener('click', () => {
      if (questionSolved) return;
      input.value = q.displayAnswer;
      input.classList.remove('is-wrong');
      input.classList.add('is-correct');
      input.disabled = true;
      if (bottomSubmitBtn) bottomSubmitBtn.disabled = true;
      revealBox.classList.add('hidden');
      diagnostic.classList.add('hidden');
      handleCorrect({ pointsOverride: 25 });
    });
  }

  // =========================================================
  // MODE 5: ARRANGE JUMBLED WORDS (Sentence Scramble / Builder)
  // =========================================================
  function renderScramble(stage, q) {
    const words = q.jumbledWords;
    // Array of bank indices placed into answer tray
    const placedIndices = [];

    stage.innerHTML = `
      <div class="puzzle-instruction">
        <span class="step-pill">Arrange Words</span>
        <span>Tap the word tiles in order to build the right sentence!</span>
      </div>

      <div class="scramble-answer-zone" id="sc-answer-tray" aria-label="Your built sentence">
        <span class="scramble-placeholder">Tap words below to build your sentence...</span>
      </div>

      <div class="scramble-bank" id="sc-word-bank" aria-label="Jumbled word bank"></div>

      <div class="scramble-controls-row">
        <button type="button" class="btn-pill btn-clear-scramble" id="sc-clear-btn">
          🔄 Clear Words
        </button>
      </div>

      <div class="rewrite-hint-inline hidden" id="sc-diagnostic"></div>
      <div class="rewrite-reveal-box hidden" id="sc-reveal-box">
        <p>🕵️ Let's check the right sentence order:</p>
        <strong class="revealed-answer">"${q.fixedSentence}"</strong>
        <button type="button" class="btn-3d btn-use-answer" id="sc-use-revealed-btn">
          Got It! Continue →
        </button>
      </div>
    `;

    const answerTray = stage.querySelector('#sc-answer-tray');
    const wordBank = stage.querySelector('#sc-word-bank');
    const clearBtn = stage.querySelector('#sc-clear-btn');
    const diagnostic = stage.querySelector('#sc-diagnostic');
    const revealBox = stage.querySelector('#sc-reveal-box');
    const bottomSubmitBtn = main.querySelector('#bottom-submit-btn');

    function redrawTiles() {
      // Render answer tray
      if (placedIndices.length === 0) {
        answerTray.innerHTML = `<span class="scramble-placeholder">Tap words below to build your sentence...</span>`;
      } else {
        answerTray.innerHTML = placedIndices
          .map(
            (bankIdx, pos) => `
            <button
              type="button"
              class="scramble-tile is-placed"
              data-placed-pos="${pos}"
              ${questionSolved ? 'disabled' : ''}
              aria-label="Remove ${words[bankIdx]}"
            >
              ${words[bankIdx]}
            </button>
          `
          )
          .join('');
      }

      // Render bank
      wordBank.innerHTML = words
        .map((w, idx) => {
          const isUsed = placedIndices.includes(idx);
          return `
            <button
              type="button"
              class="scramble-tile is-bank ${isUsed ? 'is-used' : ''}"
              data-bank-idx="${idx}"
              ${isUsed || questionSolved ? 'disabled' : ''}
            >
              ${w}
            </button>
          `;
        })
        .join('');

      // Attach listeners
      if (!questionSolved) {
        answerTray.querySelectorAll('[data-placed-pos]').forEach((btn) => {
          btn.addEventListener('click', () => {
            soundEngine.playClick();
            const pos = Number(btn.dataset.placedPos);
            placedIndices.splice(pos, 1);
            redrawTiles();
          });
        });

        wordBank.querySelectorAll('[data-bank-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            soundEngine.playClick();
            const idx = Number(btn.dataset.bankIdx);
            if (!placedIndices.includes(idx)) {
              placedIndices.push(idx);
              redrawTiles();
            }
          });
        });
      }
    }

    clearBtn.addEventListener('click', () => {
      if (questionSolved) return;
      soundEngine.playClick();
      placedIndices.length = 0;
      diagnostic.classList.add('hidden');
      redrawTiles();
    });

    function submitScramble() {
      if (questionSolved) return;
      if (placedIndices.length < words.length) {
        const msg = `Place all ${words.length} words into the sentence box first!`;
        diagnostic.textContent = `💡 ${msg}`;
        diagnostic.classList.remove('hidden');
        updateMascot('thinking', msg);
        return;
      }

      const built = placedIndices.map((idx) => words[idx]).join(' ');
      if (built === q.fixedSentence) {
        answerTray.classList.add('is-solved');
        diagnostic.classList.add('hidden');
        revealBox.classList.add('hidden');
        clearBtn.disabled = true;
        if (bottomSubmitBtn) bottomSubmitBtn.disabled = true;
        redrawTiles();
        handleCorrect();
      } else {
        const expectedWords = q.fixedSentence.split(' ');
        const builtWords = built.split(' ');
        let rightSpots = 0;
        for (let i = 0; i < expectedWords.length; i += 1) {
          if (builtWords[i] === expectedWords[i]) rightSpots += 1;
        }
        answerTray.classList.remove('anim-shake');
        void answerTray.offsetWidth;
        answerTray.classList.add('anim-shake');

        const tip =
          rightSpots > 0
            ? `Almost! ${rightSpots} out of ${expectedWords.length} words are in the right spot—tap words to swap them!`
            : `Not quite! ${q.hint}`;
        diagnostic.textContent = `💡 ${tip}`;
        diagnostic.classList.remove('hidden');
        handleWrong(tip);

        if (attempts >= 3) {
          revealBox.classList.remove('hidden');
          updateMascot('encouraging', `No worries! Check the right sentence order below, then click "Got It!"`);
        }
      }
    }

    if (bottomSubmitBtn) {
      bottomSubmitBtn.addEventListener('click', submitScramble);
    }

    stage.querySelector('#sc-use-revealed-btn').addEventListener('click', () => {
      if (questionSolved) return;
      const expectedWords = q.fixedSentence.split(' ');
      const remainingPool = words.map((w, idx) => ({ w, idx }));
      placedIndices.length = 0;
      for (const ew of expectedWords) {
        const foundPos = remainingPool.findIndex((p) => p.w === ew);
        if (foundPos !== -1) {
          placedIndices.push(remainingPool[foundPos].idx);
          remainingPool.splice(foundPos, 1);
        }
      }
      answerTray.classList.add('is-solved');
      clearBtn.disabled = true;
      if (bottomSubmitBtn) bottomSubmitBtn.disabled = true;
      revealBox.classList.add('hidden');
      diagnostic.classList.add('hidden');
      handleCorrect({ pointsOverride: 25 });
      redrawTiles();
    });

    redrawTiles();
  }

  renderQuestion();
  return container;
}
