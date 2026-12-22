import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { initConfetti, resizeConfetti, stopConfetti } from '../components/confetti.js';
import {
  initOfflineRefs, startOfflineGame, handleOfflineHover, handleOfflineSelect, commitMove,
  cancelOfflineMove, restartOfflineGame, clearOfflineBoard, selectOrCommit
} from '../modes/offline.js';
import { mountCursor } from '../components/cursor.js';
import { SIZE } from '../components/board.js';
import { sendIcon } from '../core/icons.js';

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();
  initConfetti();

  const boardEl = document.getElementById('board');
  const sendBtn = document.getElementById('send-btn');
  if (sendBtn) sendBtn.insertAdjacentHTML('afterbegin', sendIcon);

  initOfflineRefs({
    boardEl,
    infoEl: document.getElementById('info'),
    subInfoEl: document.getElementById('sub-info'),
    restartBtn: document.getElementById('restart-btn'),
    leaderboardEl: document.getElementById('leaderboard'),
    scoreBarEl: document.getElementById('score-bar'),
    sendBtn
  });

  boardEl.style.display = 'grid';
  startOfflineGame();

  bindBack('../play/', () => {
    stopConfetti();
    clearOfflineBoard();
  });

  document.getElementById('restart-btn').addEventListener('click', () => restartOfflineGame());
  if (sendBtn) sendBtn.addEventListener('click', () => commitMove());

  document.addEventListener('pointerdown', e => {
    if (!boardEl.contains(e.target) && !sendBtn?.contains(e.target)) cancelOfflineMove();
  });

  boardEl.addEventListener('mouseover', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleOfflineHover(Number(cell.dataset.row), Number(cell.dataset.col));
  });
  boardEl.addEventListener('mouseleave', () => handleOfflineHover(-1, -1));
  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleOfflineSelect(Number(cell.dataset.row), Number(cell.dataset.col));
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