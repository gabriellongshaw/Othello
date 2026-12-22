import { HARD_LEVELS } from './rules.js';

export const SUM_STATS = ['coins', 'runs', 'games', 'wins', 'hardwins', 'online'];
export const MAX_STATS = ['score'];
export const CAP = 10000000;

export const DAILY_COUNT = 4;
export const WEEKLY_COUNT = 3;
export const DAILY_REWARDS = [30, 60, 100, 150];

export const DAILY_POOL = [
  { key: 'wins', stat: 'wins', text: n => `Win ${n} games`, tiers: [1, 2, 3, 5] },
  { key: 'games', stat: 'games', text: n => `Finish ${n} games`, tiers: [2, 3, 5, 8] },
  { key: 'hardwins', stat: 'hardwins', text: n => `Beat a Hard or tougher bot ${n} times`, tiers: [1, 2, 3, 4] },
  { key: 'coins', stat: 'coins', text: n => `Earn ${n} points`, tiers: [20, 40, 70, 110] }
];

export const WEEKLY_POOL = [
  { key: 'wins', stat: 'wins', text: n => `Win ${n} games`, target: 12, reward: 200 },
  { key: 'games', stat: 'games', text: n => `Finish ${n} games`, target: 25, reward: 180 },
  { key: 'hardwins', stat: 'hardwins', text: n => `Beat a Hard or tougher bot ${n} times`, target: 6, reward: 250 },
  { key: 'online', stat: 'online', text: n => `Win ${n} online games`, target: 4, reward: 220 }
];

export const runStats = run => {
  const win = run.result === 'win';
  return {
    sum: {
      coins: run.score || 0,
      runs: 1,
      games: 1,
      wins: win ? 1 : 0,
      hardwins: win && run.mode === 'bot' && HARD_LEVELS.includes(run.level) ? 1 : 0,
      online: win && run.mode === 'online' ? 1 : 0
    },
    max: { score: run.score || 0 }
  };
};