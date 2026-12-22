import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { initConfetti, resizeConfetti, stopConfetti } from '../components/confetti.js';
import {
  initBotRefs, setBotDifficulty, startBotGame,
  handleBotHover, handleBotSelect, commitBotMove,
  cancelBotMove, restartBotGame, resetBotLeaderboard, clearBotBoard, setHooks, selectOrCommit
} from '../modes/bot.js';
import { mountCursor } from '../components/cursor.js';
import { SIZE } from '../components/board.js';
import { sendIcon } from '../core/icons.js';
import { LEVELS } from '../game/rules.js';
import { recordHooks } from '../components/record.js';

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();
  initConfetti();

  const requested = new URLSearchParams(location.search).get('difficulty');
  const difficulty = LEVELS.includes(requested) ? requested : 'medium';

  const boardEl = document.getElementById('board');
  const sendBtn = document.getElementById('send-btn');
  if (sendBtn) sendBtn.insertAdjacentHTML('afterbegin', sendIcon);

  initBotRefs({
    boardEl,
    infoEl: document.getElementById('info'),
    subInfoEl: document.getElementById('sub-info'),
    restartBtn: document.getElementById('restart-btn'),
    leaderboardEl: document.getElementById('leaderboard'),
    scoreBarEl: document.getElementById('score-bar'),
    sendBtn
  });

  setHooks(recordHooks(document.getElementById('award')));
  setBotDifficulty(difficulty);
  resetBotLeaderboard();
  boardEl.style.display = 'grid';
  startBotGame();

  bindBack('../../play/', () => {
    stopConfetti();
    clearBotBoard();
  });

  document.getElementById('restart-btn').addEventListener('click', () => restartBotGame());
  if (sendBtn) sendBtn.addEventListener('click', () => commitBotMove());

  document.addEventListener('pointerdown', e => {
    if (!boardEl.contains(e.target) && !sendBtn?.contains(e.target)) cancelBotMove();
  });

  boardEl.addEventListener('mouseover', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleBotHover(Number(cell.dataset.row), Number(cell.dataset.col));
  });
  boardEl.addEventListener('mouseleave', () => handleBotHover(-1, -1));
  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleBotSelect(Number(cell.dataset.row), Number(cell.dataset.col));
  });

  mountCursor({
    boardEl,
    rows: SIZE,
    cols: SIZE,
    mode: 'cell',
    start: [3, 3],
    onSelect: (row, col) => selectOrCommit(row, col)
  });

  window.addEventListener('resize', resizeConfetti);
});