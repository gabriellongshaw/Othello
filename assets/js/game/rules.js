export const LEVELS = ['easy', 'medium', 'hard', 'expert', 'impossible'];
export const MODES = ['bot', 'online'];
export const RESULTS = ['win', 'draw', 'loss'];
export const MIN_PLIES = 9;
export const MAX_PLIES = 60;
export const SECONDS_PER_PLY = 0.6;
export const MIN_SECONDS = 4;
export const MAX_SECONDS = 21600;

export const BOT_POINTS = { easy: 15, medium: 30, hard: 60, expert: 100, impossible: 175 };
export const BOT_SHARE = { win: 1, draw: 0.4, loss: 0 };
export const ONLINE_POINTS = { win: 60, draw: 30, loss: 15 };
export const HARD_LEVELS = ['hard', 'expert', 'impossible'];

export function pointsFor({ mode, level, result }) {
  if (mode === 'online') return ONLINE_POINTS[result] || 0;
  return Math.round((BOT_POINTS[level] || 0) * (BOT_SHARE[result] || 0));
}

export function cleanGame(data) {
  const src = data && typeof data === 'object' ? data : {};
  if (!MODES.includes(src.mode) || !RESULTS.includes(src.result)) return null;
  const plies = Number.isFinite(src.plies) ? Math.floor(src.plies) : null;
  if (plies === null) return null;
  if (src.mode === 'bot' && !LEVELS.includes(src.level)) return null;
  return { mode: src.mode, level: src.mode === 'bot' ? src.level : null, result: src.result, plies };
}

export function checkGame(game, elapsed) {
  if (game.plies < MIN_PLIES || game.plies > MAX_PLIES) return 'plies';
  if (elapsed < MIN_SECONDS || elapsed < game.plies * SECONDS_PER_PLY) return 'too-short';
  if (elapsed > MAX_SECONDS) return 'too-long';
  return null;
}