import { drawBoard } from './preview.js';
import { createStartBoard, getValidMoves, getFlips, applyMove } from './board.js';

const MOVE_GAP = 0.95;
const FLIP_TIME = 0.45;
const MOVES = 9;
const HOLD = 2.2;

const pick = (board, player, step) => {
  const moves = getValidMoves(board, player);
  if (!moves.length) return null;
  const scored = moves.map(([r, c]) => ({ r, c, n: getFlips(board, r, c, player).length }));
  scored.sort((a, b) => b.n - a.n || a.r - b.r || a.c - b.c);
  return scored[(step * 3) % Math.min(3, scored.length)];
};

export class Demo {
  constructor() {
    this.reset();
  }

  reset() {
    this.cells = createStartBoard();
    this.step = 0;
    this.timer = 0.8;
    this.flips = null;
    this.glow = null;
    this.time = 0;
  }

  update(dt) {
    this.time += dt;
    if (this.flips) {
      this.flips.forEach(f => {
        f.t = Math.min(1, f.t + dt / FLIP_TIME);
      });
      if (this.flips.every(f => f.t >= 1)) this.flips = null;
    }
    this.timer -= dt;
    if (this.timer > 0) return;
    if (this.step >= MOVES) {
      if (!this.glow) {
        this.glow = [];
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (this.cells[r][c] === 1) this.glow.push([r, c]);
        this.timer = HOLD;
        return;
      }
      this.reset();
      return;
    }
    const player = this.step % 2 === 0 ? 1 : 2;
    const move = pick(this.cells, player, this.step);
    this.step += 1;
    this.timer = MOVE_GAP;
    if (!move) return;
    const list = getFlips(this.cells, move.r, move.c, player);
    const from = player === 1 ? 2 : 1;
    this.cells = applyMove(this.cells, move.r, move.c, player);
    this.flips = list.map(([r, c]) => ({ r, c, t: 0, from }));
  }

  draw(ctx, look, { x, y, w }) {
    drawBoard(ctx, look, { x, y, w, cells: this.cells, flips: this.flips, glow: this.glow, time: this.time });
  }
}