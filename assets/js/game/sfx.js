export const MIN_GAP = { drop: 0.05, flip: 0.03, win: 0.5, lose: 0.5, draw: 0.5, select: 0.05 };

export function createEffects({ blip, bus, now }) {
  return {
    drop: () => {
      blip(bus(), { type: 'triangle', from: 260, to: 150, dur: 0.1, vol: 0.2 });
      blip(bus(), { type: 'square', from: 120, to: 90, dur: 0.06, vol: 0.08, t: now() + 0.08 });
    },
    flip: () => blip(bus(), { type: 'triangle', from: 420, to: 640, dur: 0.07, vol: 0.12 }),
    select: () => blip(bus(), { from: 880, dur: 0.04, vol: 0.08 }),
    win: () => {
      blip(bus(), { from: 659, dur: 0.1, vol: 0.14 });
      blip(bus(), { from: 784, dur: 0.1, vol: 0.14, t: now() + 0.1 });
      blip(bus(), { from: 1047, dur: 0.1, vol: 0.14, t: now() + 0.2 });
      blip(bus(), { from: 1319, dur: 0.24, vol: 0.14, t: now() + 0.3 });
    },
    draw: () => {
      blip(bus(), { from: 523, dur: 0.12, vol: 0.12 });
      blip(bus(), { from: 523, dur: 0.18, vol: 0.12, t: now() + 0.14 });
    },
    lose: () => {
      blip(bus(), { type: 'sawtooth', from: 392, to: 330, dur: 0.16, vol: 0.12 });
      blip(bus(), { type: 'sawtooth', from: 330, to: 220, dur: 0.3, vol: 0.12, t: now() + 0.16 });
    }
  };
}