import { profile } from '../core/profile.js';
import { audio } from '../core/audio.js';

export function recordHooks(awardEl) {
  let began = false;
  const begin = () => {
    profile.beginRun();
    began = true;
  };
  return {
    onStart() {
      began = false;
      if (awardEl) awardEl.replaceChildren();
      if (profile.ready) begin();
      else {
        profile.whenSettled(8000).then(() => {
          if (!began && profile.ready) begin();
        });
      }
    },
    onEnd(game) {
      const points = profile.recordGame(game);
      if (game.result === 'win') audio.sfx('win');
      else if (game.result === 'draw') audio.sfx('draw');
      else audio.sfx('lose');
      if (awardEl && points > 0) {
        const dot = document.createElement('span');
        dot.className = 'coin-dot';
        awardEl.replaceChildren(dot, `+${points} coins`);
      }
      return points;
    }
  };
}