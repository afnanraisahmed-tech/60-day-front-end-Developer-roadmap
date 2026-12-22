/**
 * js/storage.js
 * LocalStorage helpers for theme, best score, leaderboard, and saved session.
 */

const STORAGE_KEYS = {
  THEME: 'unknown_quiz_theme_v1',
  BEST_SCORE: 'unknown_quiz_best_score_v1',
  LEADERBOARD: 'unknown_quiz_leaderboard_v1',
  ACTIVE_SESSION: 'unknown_quiz_active_session_v1'
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function getSavedTheme() {
  return safeRead(STORAGE_KEYS.THEME, 'dark');
}

export function saveTheme(theme) {
  safeWrite(STORAGE_KEYS.THEME, theme);
}

export function getBestScore() {
  return safeRead(STORAGE_KEYS.BEST_SCORE, null);
}

export function getLeaderboard() {
  return safeRead(STORAGE_KEYS.LEADERBOARD, []);
}

export function recordQuizResult(entry) {
  const currentBest = getBestScore();
  let isNewBest = false;

  if (
    !currentBest ||
    entry.percentage > currentBest.percentage ||
    (entry.percentage === currentBest.percentage && entry.score > currentBest.score)
  ) {
    safeWrite(STORAGE_KEYS.BEST_SCORE, entry);
    isNewBest = true;
  }

  const board = getLeaderboard();
  board.push({
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now()
  });

  board.sort((a, b) => {
    if (b.percentage !== a.percentage) return b.percentage - a.percentage;
    if (b.score !== a.score) return b.score - a.score;
    return a.timeTakenSeconds - b.timeTakenSeconds;
  });

  const topTen = board.slice(0, 10);
  safeWrite(STORAGE_KEYS.LEADERBOARD, topTen);

  return { isNewBest, leaderboard: topTen };
}

export function clearLeaderboard() {
  localStorage.removeItem(STORAGE_KEYS.LEADERBOARD);
  localStorage.removeItem(STORAGE_KEYS.BEST_SCORE);
}

export function saveActiveSession(sessionData) {
  safeWrite(STORAGE_KEYS.ACTIVE_SESSION, sessionData);
}

export function getActiveSession() {
  return safeRead(STORAGE_KEYS.ACTIVE_SESSION, null);
}

export function clearActiveSession() {
  localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
}

export default {
  getSavedTheme,
  saveTheme,
  getBestScore,
  getLeaderboard,
  recordQuizResult,
  clearLeaderboard,
  saveActiveSession,
  getActiveSession,
  clearActiveSession
};