import test from 'node:test';
import assert from 'node:assert/strict';
import { controls, DEFAULT_KEYS } from '../assets/js/core/controls.js';

test('keys start on the defaults', () => {
  assert.deepEqual(controls.keys('place'), DEFAULT_KEYS.place);
  assert.equal(controls.actionForKey('Space'), 'place');
  assert.equal(controls.actionForKey('Enter'), null);
});

test('binding a key moves it from any other action', () => {
  assert.equal(controls.setKey('left', 2, 'Space'), true);
  assert.equal(controls.actionForKey('Space'), 'left');
  assert.equal(controls.keys('place')[0], '');
});

test('reserved and invalid keys are refused', () => {
  assert.equal(controls.setKey('place', 0, 'Tab'), false);
  assert.equal(controls.setKey('place', 0, 'bad key!'), false);
  assert.equal(controls.setKey('nope', 0, 'KeyZ'), false);
});