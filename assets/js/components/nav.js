import { navigateTo } from '../core/transition.js';

export function touchHover(selector = '.button, .secondary-button, .leave-button, .icon-button, .nav-button') {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('touchstart', () => el.classList.add('hover'), { passive: true });
    const remove = () => el.classList.remove('hover');
    el.addEventListener('touchend', remove, { passive: true });
    el.addEventListener('touchcancel', remove, { passive: true });
    el.addEventListener('touchmove', remove, { passive: true });
  });
}

export function bindBack(target, onBack) {
  const btn = document.getElementById('back-btn');
  if (!btn) return;
  let busy = false;
  btn.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    if (onBack) {
      try {
        await onBack();
      } catch (err) {
        console.error(err);
      }
    }
    navigateTo(target);
  });
}

export function bindLinks(selector) {
  document.querySelectorAll(selector).forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.getAttribute('href'));
    });
  });
}