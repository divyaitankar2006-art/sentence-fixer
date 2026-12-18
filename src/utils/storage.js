const STORAGE_KEY = 'sentence_fixer_save_v3';
export const TOTAL_LEVELS = 20;
export const MAX_TOTAL_STARS = TOTAL_LEVELS * 3; // 60

function buildEmptyMap() {
  const obj = {};
  for (let i = 1; i <= TOTAL_LEVELS; i += 1) {
    obj[i] = 0;
  }
  return obj;
}

const DEFAULT_STATE = {
  unlockedLevel: TOTAL_LEVELS,
  completedLevels: [],
  stars: buildEmptyMap(),
  bestScores: buildEmptyMap(),
  settings: {
    soundOn: true
  }
};

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefault();
    const parsed = JSON.parse(raw);
    return {
      unlockedLevel: TOTAL_LEVELS, // All 20 levels unlocked from the beginning
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      stars: { ...buildEmptyMap(), ...(parsed.stars || {}) },
      bestScores: { ...buildEmptyMap(), ...(parsed.bestScores || {}) },
      settings: {
        soundOn: parsed.settings?.soundOn !== undefined ? Boolean(parsed.settings.soundOn) : true
      }
    };
  } catch {
    return cloneDefault();
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function recordLevelCompletion(levelId, earnedStars, levelScore) {
  const state = loadProgress();
  const prevStars = state.stars[levelId] || 0;
  const prevBest = state.bestScores[levelId] || 0;

  if (!state.completedLevels.includes(levelId)) {
    state.completedLevels.push(levelId);
  }
  state.stars[levelId] = Math.max(prevStars, earnedStars);
  state.bestScores[levelId] = Math.max(prevBest, levelScore);
  state.unlockedLevel = TOTAL_LEVELS;

  saveProgress(state);
  return { state };
}

export function updateSettings(partial) {
  const state = loadProgress();
  state.settings = { ...state.settings, ...partial };
  saveProgress(state);
  return state;
}

export function resetProgress() {
  const state = loadProgress();
  const fresh = cloneDefault();
  fresh.settings = state.settings;
  saveProgress(fresh);
  return fresh;
}

export function getTotalStars(state) {
  return Object.values(state.stars).reduce((sum, s) => sum + Number(s || 0), 0);
}

export function getTotalScore(state) {
  return Object.values(state.bestScores).reduce((sum, s) => sum + Number(s || 0), 0);
}

export function getDetectiveRank(totalStars) {
  if (totalStars >= 52) return 'Grand Sentence Master';
  if (totalStars >= 38) return 'Ultimate Castle Sleuth';
  if (totalStars >= 24) return 'Grammar Master';
  if (totalStars >= 10) return 'Sentence Explorer';
  return 'Beginner Detective';
}
