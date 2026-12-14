export function normalizeSentence(str) {
  return String(str || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s+([.?!,])/g, '$1');
}

/**
 * Validates a rewritten sentence against ALL expected mistakes and the exact target sentence.
 * Never marks a partial or misspelled fix as correct.
 */
export function validateRewrite(userInput, question) {
  const cleaned = normalizeSentence(userInput);
  const expected = normalizeSentence(question.displayAnswer);
  const checks = Array.isArray(question.checks) ? question.checks : [];
  const totalMistakes = checks.length || 1;

  if (!cleaned) {
    return {
      isCorrect: false,
      fixedCount: 0,
      totalMistakes,
      remaining: checks,
      feedbackMessage: 'Type the fixed sentence into the box first!'
    };
  }

  const results = checks.map((chk) => ({
    check: chk,
    passed: Boolean(chk.test(cleaned))
  }));

  const fixedCount = results.filter((r) => r.passed).length;
  const remaining = results.filter((r) => !r.passed).map((r) => r.check);

  if (cleaned === expected && remaining.length === 0) {
    return {
      isCorrect: true,
      fixedCount: totalMistakes,
      totalMistakes,
      remaining: [],
      feedbackMessage: 'AMAZING! You fixed all the mistakes!'
    };
  }

  if (remaining.length === 0) {
    return {
      isCorrect: false,
      fixedCount,
      totalMistakes,
      remaining: [],
      feedbackMessage: 'Almost there! Check your spelling and every word carefully!'
    };
  }

  if (fixedCount > 0) {
    if (remaining.length === 1) {
      return {
        isCorrect: false,
        fixedCount,
        totalMistakes,
        remaining,
        feedbackMessage: `Great! You fixed ${fixedCount} out of ${totalMistakes} mistakes. Find the last mistake! (Check ${remaining[0].hintLabel})`
      };
    }
    return {
      isCorrect: false,
      fixedCount,
      totalMistakes,
      remaining,
      feedbackMessage: `Great! You fixed ${fixedCount} out of ${totalMistakes} mistakes. ${remaining.length} more to fix! (Check ${remaining[0].hintLabel})`
    };
  }

  return {
    isCorrect: false,
    fixedCount: 0,
    totalMistakes,
    remaining,
    feedbackMessage: `Keep looking! There ${
      totalMistakes === 1 ? 'is 1 mistake' : `are ${totalMistakes} mistakes`
    } to fix — start with ${remaining[0].hintLabel}.`
  };
}

