import { World } from './world.js';
import { fitStage } from './stage.js';
import { mountSound } from './sound.js';
import { mountVersion } from './version.js';
import { currentLook, mountLook } from './look.js';
import { touchHover } from './nav.js';
import { detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn } from '../core/transition.js';
import { initAudio } from '../core/audio.js';
import { initGamepadNav } from '../core/controls.js';
import { profile } from '../core/profile.js';

export function initPlayPage({ volume = 0.6 } = {}) {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  initAudio(volume);
  profile.init();

  const canvas = document.querySelector('.stage-canvas');
  const world = new World(currentLook().world);
  let view = null;
  let last = performance.now();

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const resize = () => {
      view = fitStage(canvas);
      world.resize(view.viewW, view.viewH);
    };
    const frame = now => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      world.update(dt, 0);
      ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
      world.draw(ctx);
      requestAnimationFrame(frame);
    };
    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  world.bindSky(() => {});
  mountLook(look => world.setTheme(look.world));

  const right = document.querySelector('.hud-right');
  if (right) mountSound(right, { className: 'icon-button' });
  touchHover();
  return { world };
}

export { mountVersion };