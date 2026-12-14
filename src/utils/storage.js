const STORAGE_KEY = 'sentence_fixer_save_v2';
export const TOTAL_LEVELS = 15;
export const MAX_TOTAL_STARS = TOTAL_LEVELS * 3; // 45

function buildEmptyMap() {
  const obj = {};
  for (let i = 1; i <= TOTAL_LEVELS; i += 1) {
    obj[i] = 0;
  }
  return obj;
}

const DEFAULT_STATE = {
  unlockedLevel: 1,
  completedLevels: [],
  stars: buildEmptyMap(),
  bestScores: buildEmptyMap(),
  settings: {
    soundOn: true,
    musicOn: true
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
      unlockedLevel: Math.min(TOTAL_LEVELS, Math.max(1, Number(parsed.unlockedLevel) || 1)),
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      stars: { ...buildEmptyMap(), ...(parsed.stars || {}) },
      bestScores: { ...buildEmptyMap(), ...(parsed.bestScores || {}) },
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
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
  const wasUnlocked = state.unlockedLevel;

  if (!state.completedLevels.includes(levelId)) {
    state.completedLevels.push(levelId);
  }
  state.stars[levelId] = Math.max(prevStars, earnedStars);
  state.bestScores[levelId] = Math.max(prevBest, levelScore);

  let unlockedNew = null;
  if (levelId < TOTAL_LEVELS && state.unlockedLevel <= levelId) {
    state.unlockedLevel = levelId + 1;
    if (state.unlockedLevel > wasUnlocked) {
      unlockedNew = state.unlockedLevel;
    }
  }

  saveProgress(state);
  return { state, unlockedNew };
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
  if (totalStars >= 40) return 'Master Sentence Detective';
  if (totalStars >= 28) return 'Castle Knight Sleuth';
  if (totalStars >= 15) return 'Forest Mystery Explorer';
  if (totalStars >= 5) return 'Village Junior Detective';
  return 'Rookie Sleuth';
}
