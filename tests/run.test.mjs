import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanGame, checkGame } from '../api/game.js';
import { pointsFor, MIN_PLIES, MAX_PLIES } from '../assets/js/game/rules.js';

test('a game needs a mode, result and move count', () => {
  assert.deepEqual(cleanGame({ mode: 'bot', level: 'hard', result: 'win', plies: 20 }), { mode: 'bot', level: 'hard', result: 'win', plies: 20 });
  assert.deepEqual(cleanGame({ mode: 'online', level: 'hard', result: 'loss', plies: 20 }), { mode: 'online', level: null, result: 'loss', plies: 20 });
  assert.equal(cleanGame({ mode: 'bot', result: 'win', plies: 20 }), null);
  assert.equal(cleanGame({ mode: 'local', result: 'win', plies: 20 }), null);
  assert.equal(cleanGame({ mode: 'bot', level: 'easy', result: 'win' }), null);
});

test('harder bots pay more and losses to bots pay nothing', () => {
  const win = level => pointsFor({ mode: 'bot', level, result: 'win' });
  assert.ok(win('easy') < win('medium') && win('medium') < win('hard') && win('hard') < win('expert') && win('expert') < win('impossible'));
  assert.equal(pointsFor({ mode: 'bot', level: 'impossible', result: 'loss' }), 0);
  assert.ok(pointsFor({ mode: 'bot', level: 'hard', result: 'draw' }) < win('hard'));
  assert.ok(pointsFor({ mode: 'online', result: 'win' }) > pointsFor({ mode: 'online', result: 'loss' }));
});

test('a fair game passes', () => {
  assert.equal(checkGame({ plies: 24 }, 90), null);
});

test('games with too few or too many moves are refused', () => {
  assert.equal(checkGame({ plies: MIN_PLIES - 1 }, 600), 'plies');
  assert.equal(checkGame({ plies: MAX_PLIES + 1 }, 600), 'plies');
});

test('games played faster than a person can move are refused', () => {
  assert.equal(checkGame({ plies: 40 }, 5), 'too-short');
});