import { World } from '../components/world.js';
import { Demo } from '../components/demo.js';
import { boardHeight } from '../components/preview.js';
import { mountLook } from '../components/look.js';
import { fitStage } from '../components/stage.js';
import { mountSound } from '../components/sound.js';
import { mountVersion } from '../components/version.js';
import { detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio } from '../core/audio.js';
import { profile } from '../core/profile.js';
import { mountAccount } from '../components/account.js';
import { mountGameMenu } from '../components/game-menu.js';
import { currentLook } from '../components/look.js';
import { initGamepadNav } from '../core/controls.js';

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  initAudio(1);
  profile.init();
  mountAccount(document.getElementById('account'), './');
  mountGameMenu(document.querySelector('.home-nav'));
  mountSound(document.querySelector('.home-tools'), { first: true });
  mountVersion(document.querySelector('.credits-container'), { href: 'announcements/', inline: true });

  mountLook();
  const bestEl = document.getElementById('home-best');
  const showStats = () => {
    const { coins, best } = profile.state;
    bestEl.textContent = best > 0 || coins > 0 ? `${best} points · ${coins} coins` : '';
  };
  const badge = document.getElementById('quests-badge');
  const showBadge = () => {
    const ready = profile.readyQuests();
    badge.textContent = ready;
    badge.classList.toggle('hidden', ready === 0);
  };
  const friendsBadge = document.getElementById('friends-badge');
  let socialFetched = false;
  const showFriendsBadge = async () => {
    const { status, syncing } = profile.session;
    if (status !== 'in') {
      socialFetched = false;
      friendsBadge.classList.add('hidden');
      return;
    }
    if (syncing || socialFetched || !profile.social) return;
    socialFetched = true;
    try {
      const out = await profile.api('social');
      const waiting = out.incoming.length + out.gifts.length;
      friendsBadge.textContent = waiting;
      friendsBadge.classList.toggle('hidden', waiting === 0);
    } catch {
      socialFetched = false;
    }
  };
  profile.subscribe(showFriendsBadge);
  profile.subscribe(showStats);
  profile.subscribe(showBadge);
  profile.refreshQuests();
  showStats();
  showBadge();

  const canvas = document.getElementById('home-canvas');
  const ctx = canvas.getContext('2d');
  const world = new World(currentLook().world);
  world.bindSky(mode => {
    document.documentElement.dataset.sky = mode;
  });
  const demo = new Demo();
  let view;
  let last = performance.now();

  const resize = () => {
    view = fitStage(canvas);
    world.resize(view.viewW, view.viewH);
  };

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    demo.update(dt);
    world.update(dt, 0);
    ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
    world.draw(ctx);
    const w = Math.min(view.viewW * 0.62, 250);
    ctx.globalAlpha = 0.9;
    demo.draw(ctx, currentLook(), { x: view.viewW / 2, y: view.viewH - boardHeight(w) - 96, w });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  profile.subscribe(() => world.setTheme(currentLook().world));
  requestAnimationFrame(frame);

  for (const link of document.querySelectorAll('#play-btn, #shop-btn, #quests-btn, #board-btn, #friends-btn, #polls-btn, #announcements-btn')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.getAttribute('href'));
    });
    link.addEventListener('touchstart', () => link.classList.add('hover'), { passive: true });
    link.addEventListener('touchend', () => link.classList.remove('hover'), { passive: true });
    link.addEventListener('touchcancel', () => link.classList.remove('hover'), { passive: true });
  }
});