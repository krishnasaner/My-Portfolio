/**
 * Starry Night Canvas
 * Hero  → full effect: 120 stars, 5 swirls, moon, 25 golden particles
 * Contact → subtle: 40 stars only, no swirls, no moon
 */
class StarryCanvas {
  constructor(id, subtle) {
    this.canvas = document.getElementById(id);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.subtle = subtle;
    this.t = 0;
    this.stars = [];
    this.swirls = [];
    this.particles = [];

    this._resize();
    this._seed();
    window.addEventListener('resize', () => { this._resize(); this._seed(); });
    this._loop();
  }

  _resize() {
    const p = this.canvas.parentElement;
    this.w = this.canvas.width  = p.offsetWidth;
    this.h = this.canvas.height = p.offsetHeight;
  }

  _seed() {
    // Stars
    const starN = this.subtle ? 40 : 120;
    this.stars = Array.from({ length: starN }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      r: Math.random() * 2 + 0.5,
      o: Math.random(),
      spd: Math.random() * 0.012 + 0.003,
      dir: Math.random() > 0.5 ? 1 : -1,
    }));

    // Swirls (hero only)
    if (!this.subtle) {
      const swirlColors = [
        'rgba(59,75,200,',   // cobalt
        'rgba(26,35,126,',   // deep indigo
        'rgba(121,134,203,', // light indigo
      ];
      this.swirls = Array.from({ length: 5 }, (_, i) => {
        const op = 0.15 + Math.random() * 0.05;
        return {
          cx: this.w * (0.15 + Math.random() * 0.7),
          cy: this.h * (0.15 + Math.random() * 0.7),
          rBase: 90 + Math.random() * 160,
          ang: Math.random() * Math.PI * 2,
          spd: (0.002 + Math.random() * 0.003) * (Math.random() > 0.5 ? 1 : -1),
          col: swirlColors[i % 3] + op + ')',
          lw: 20 + Math.random() * 35,
        };
      });
    }

    // Particles
    const pN = this.subtle ? 0 : 25;
    this.particles = Array.from({ length: pN }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      r: Math.random() * 1 + 0.5,
      vy: -(Math.random() * 0.35 + 0.08),
      vx: (Math.random() - 0.5) * 0.12,
      o: Math.random() * 0.5 + 0.25,
    }));
  }

  _loop() {
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);
    this.t += 16;

    // Swirls
    if (!this.subtle) {
      for (const s of this.swirls) {
        s.ang += s.spd;
        ctx.beginPath();
        for (let t = 0; t < Math.PI * 2; t += 0.08) {
          const r = s.rBase + Math.sin(t * 3 + this.t * 0.0007) * 28;
          const x = s.cx + Math.cos(s.ang + t) * r;
          const y = s.cy + Math.sin(s.ang + t) * r;
          t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = s.col;
        ctx.lineWidth = s.lw;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Moon
      const mx = w * 0.8, my = h * 0.26;
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, 120);
      g.addColorStop(0, '#FFF9C4');
      g.addColorStop(1, 'rgba(255,249,196,0)');
      ctx.beginPath();
      ctx.arc(mx, my, 120, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }

    // Stars
    for (const s of this.stars) {
      s.o += s.spd * s.dir;
      if (s.o >= 1) { s.o = 1; s.dir = -1; }
      else if (s.o <= 0.04) { s.o = 0.04; s.dir = 1; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.o})`;
      ctx.fill();
    }

    // Golden particles
    for (const p of this.particles) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,168,76,${p.o})`;
      ctx.fill();
    }

    requestAnimationFrame(() => this._loop());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new StarryCanvas('hero-canvas', false);
  new StarryCanvas('contact-canvas', true);
});
