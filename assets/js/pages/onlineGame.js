import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { navigateTo } from '../core/transition.js';
import { initConfetti, resizeConfetti, stopConfetti } from '../components/confetti.js';
import { initOnlineRefs, loadGameSession, clearGameSession, startOnlineGame, handleOnlineHover, handleOnlineSelect, commitOnlineMove, cancelPendingMove, selectOrCommit, requestOnlineRestart, leaveOnlineGame, clearOnlineBoard, setHooks } from '../modes/online.js';
import { waitForAuth } from '../core/rooms.js';
import { mountCursor } from '../components/cursor.js';
import { SIZE, initBoardElement } from '../components/board.js';
import { sendIcon } from '../core/icons.js';
import { recordHooks } from '../components/record.js';

document.addEventListener('DOMContentLoaded', async () => {
  initPlayPage();
  initConfetti();

  const boardEl = document.getElementById('board');
  const sendBtn = document.getElementById('send-btn');
  if (sendBtn) sendBtn.insertAdjacentHTML('afterbegin', sendIcon);

  initOnlineRefs({
    boardEl,
    infoEl: document.getElementById('info'),
    subInfoEl: document.getElementById('sub-info'),
    restartBtn: document.getElementById('restart-btn'),
    statusEl: null,
    leaderboardEl: document.getElementById('leaderboard'),
    scoreBarEl: document.getElementById('score-bar'),
    sendBtn
  });

  bindBack('../../play/', async () => {
    await leaveOnlineGame();
    stopConfetti();
    clearOnlineBoard();
  });

  try {
    await waitForAuth();
  } catch (err) {
    console.error('Auth failed:', err);
    navigateTo('../../play/');
    return;
  }

  if (!loadGameSession()) {
    navigateTo('../../play/');
    return;
  }

  clearGameSession();

  setHooks(recordHooks(document.getElementById('award')));
  boardEl.style.display = 'grid';
  initBoardElement(boardEl, true);
  startOnlineGame();

  document.getElementById('restart-btn').addEventListener('click', () => requestOnlineRestart());

  if (sendBtn) sendBtn.addEventListener('click', () => commitOnlineMove());

  document.addEventListener('pointerdown', e => {
    if (!boardEl.contains(e.target) && !sendBtn?.contains(e.target)) cancelPendingMove();
  });

  boardEl.addEventListener('mouseover', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleOnlineHover(Number(cell.dataset.row), Number(cell.dataset.col));
  });
  boardEl.addEventListener('mouseleave', () => handleOnlineHover(-1, -1));
  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleOnlineSelect(Number(cell.dataset.row), Number(cell.dataset.col));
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