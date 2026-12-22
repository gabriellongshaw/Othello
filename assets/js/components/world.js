import { WORLDS } from '../core/worlds.js';
import { seeded } from '../core/utils.js';

export class World {
  constructor(theme = WORLDS[0]) {
    this.theme = theme;
    this.w = 360;
    this.h = 560;
    this.clouds = [];
    this.stars = [];
    this.time = 0;
    this.shift = 0;
    this.listener = null;
    this.build();
  }

  setTheme(theme) {
    this.theme = theme;
    this.listener?.(theme.tone);
  }

  setDark() {}

  bindSky(callback) {
    this.listener = callback;
    callback(this.theme.tone);
  }

  resize(w, h) {
    this.w = w;
    this.h = h;
    this.build();
  }

  build() {
    const rnd = seeded(23);
    this.clouds = Array.from({ length: 7 }, () => ({ x: rnd() * this.w, y: rnd() * this.h, s: 0.7 + rnd() * 1.1, par: 0.12 + rnd() * 0.3, drift: 4 + rnd() * 8 }));
    this.stars = Array.from({ length: 48 }, () => ({ x: rnd() * this.w, y: rnd() * this.h, z: 1 + rnd() * 1.6, tw: rnd() * Math.PI * 2, par: 0.04 + rnd() * 0.12 }));
    this.time = 0;
  }

  update(dt, shift = 0) {
    this.time += dt;
    this.shift = shift;
  }

  draw(ctx) {
    const { w, h, theme } = this;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, theme.top);
    g.addColorStop(1, theme.bottom);
    ctx.fillStyle = g;
    ctx.fillRect(-40, -40, w + 80, h + 80);
    if (theme.stars) {
      ctx.fillStyle = '#ffffff';
      for (const s of this.stars) {
        const y = (((s.y + this.shift * s.par) % h) + h) % h;
        ctx.globalAlpha = 0.35 + Math.sin(this.time * 1.4 + s.tw) * 0.25;
        ctx.fillRect(s.x, y, s.z, s.z);
      }
    }
    ctx.fillStyle = theme.cloud;
    ctx.globalAlpha = theme.tone === 'dark' && theme.stars ? 0.12 : 0.5;
    for (const c of this.clouds) {
      const y = ((((c.y + this.shift * c.par) % (h + 120)) + h + 120) % (h + 120)) - 60;
      const x = ((c.x + this.time * c.drift) % (w + 200)) - 100;
      const r = 22 * c.s;
      ctx.beginPath();
      ctx.ellipse(x, y, r * 2.2, r, 0, 0, Math.PI * 2);
      ctx.ellipse(x - r * 1.1, y + r * 0.25, r * 1.4, r * 0.8, 0, 0, Math.PI * 2);
      ctx.ellipse(x + r * 1.2, y + r * 0.2, r * 1.5, r * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}