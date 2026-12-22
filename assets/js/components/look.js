import { profile } from '../core/profile.js';
import { resolveLook } from '../core/cosmetics.js';
import { createScene, drawLook } from './preview.js';

export const currentLook = () => resolveLook(profile.state.equipped);

export function applyLook(el, look) {
  el.style.setProperty('--piece-1', look.skin.p1);
  el.style.setProperty('--piece-2', look.skin.p2);
  el.style.setProperty('--board-frame', look.board.frame);
  el.style.setProperty('--board-cell', look.board.cell);
  el.dataset.finish = look.finish.style;
}

export function mountLook(onChange) {
  let key = '';
  const sync = () => {
    const look = currentLook();
    const next = JSON.stringify(profile.state.equipped);
    if (next === key) return;
    key = next;
    applyLook(document.documentElement, look);
    document.documentElement.dataset.sky = look.world.tone;
    if (onChange) onChange(look);
  };
  sync();
  profile.subscribe(sync);
}

export const createLookScene = equipped => createScene(resolveLook(equipped).world);

export const drawLookTo = (canvas, palette, equipped, scene) => drawLook(canvas, palette, resolveLook(equipped), { scene });