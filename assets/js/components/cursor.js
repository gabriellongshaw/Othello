import { controls, createInput } from '../core/controls.js';

export function mountCursor({ boardEl, rows, cols, mode, start, targetOf, onSelect, enabled }) {
  let row = start ? start[0] : 0;
  let col = start ? start[1] : 0;
  let shown = false;

  const clear = () => boardEl.querySelectorAll('.cursor').forEach(el => el.classList.remove('cursor'));

  const paint = () => {
    clear();
    if (!shown) return;
    const sel = mode === 'column' ? `.cell[data-col="${col}"]` : `.cell[data-row="${row}"][data-col="${col}"]`;
    boardEl.querySelectorAll(sel).forEach(el => el.classList.add('cursor'));
  };

  const move = (dr, dc) => {
    if (!shown) {
      shown = true;
      paint();
      return;
    }
    row = Math.min(rows - 1, Math.max(0, row + dr));
    col = Math.min(cols - 1, Math.max(0, col + dc));
    paint();
  };

  createInput({
    press(name) {
      if (controls.capturing || (enabled && !enabled())) return;
      if (name === 'left') move(0, -1);
      else if (name === 'right') move(0, 1);
      else if (name === 'up' && mode === 'cell') move(-1, 0);
      else if (name === 'down' && mode === 'cell') move(1, 0);
      else if (name === 'place') {
        if (!shown) {
          shown = true;
          paint();
          return;
        }
        onSelect(row, col);
      }
    },
    release() {}
  });

  boardEl.addEventListener('pointerdown', () => {
    shown = false;
    clear();
  });

  return { refresh: paint };
}