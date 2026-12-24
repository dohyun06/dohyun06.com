/** Physics of the hero's proof cards: throw, wall bounce, collisions, spring home. No DOM here. */
export const T = {
  restitution: 0.7,
  drag: 1.5, // 1/s, exponential
  slide: 50, // px/s², constant friction so cards really stop
  maxThrow: 3200, // px/s
  sampleMs: 80, // release velocity window
  restSpeed: 10, // px/s
  restDelay: 1.5, // s before going home
  springK: 38, springC: 9.5, // return spring
  tilt: 0.007, tiltMax: 9, // deg per px/s, deg
  clickPx: 6,
  maxPush: 14, // px per substep of overlap correction
  touchLinger: 1.5, // s the race stays after a touch
};
const STEP = 1 / 120;
const driftPeriod = [13, 15.5, 11.5, 14.5, 12.5];

/** x/y are offsets from the home corner hx/hy, dx/dy the idle drift on top, tx/ty where a held card is pulled. */
export interface Body {
  i: number;
  mode: "home" | "held" | "free" | "return";
  x: number; y: number; vx: number; vy: number; rot: number; still: number;
  drift: number; dx: number; dy: number;
  hx: number; hy: number; w: number; h: number; tx: number; ty: number;
}
export interface Field {
  w: number; h: number;
  /** Scale of the idle drift. */
  drift: number;
  bodies: Body[];
  /** Pairs allowed to overlap until they separate. */
  ghosts: Set<number>;
}
export type Sample = { t: number; x: number; y: number };

export const newBody = (i: number): Body => ({
  i, mode: "home", x: 0, y: 0, vx: 0, vy: 0, rot: 0, still: 0, drift: 1, dx: 0, dy: 0, hx: 0, hy: 0, w: 0, h: 0, tx: 0, ty: 0,
});

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const speed = (c: Body) => Math.hypot(c.vx, c.vy);
const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

/** Folds the idle drift into the position so nothing jumps when a card leaves home. */
export function wake(c: Body, mode: Body["mode"]) {
  c.x += c.dx; c.y += c.dy;
  c.dx = c.dy = c.drift = c.still = 0;
  c.mode = mode;
}

/** Sends a held card off with the velocity of its last pointer samples. */
export function release(c: Body, log: Sample[], t: number) {
  c.x = c.tx; c.y = c.ty; c.vx = c.vy = 0; c.mode = "free";
  const first = log[0], last = log[log.length - 1];
  if (t - last.t > T.sampleMs) return;
  const dt = Math.max(t - first.t, 16) / 1000;
  c.vx = (last.x - first.x) / dt; c.vy = (last.y - first.y) / dt;
  const k = Math.min(1, T.maxThrow / (speed(c) || 1));
  c.vx *= k; c.vy *= k;
}

function walls(c: Body, f: Field) {
  const r = Math.abs(c.rot) * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);
  const ex = (c.w * cos + c.h * sin) / 2, ey = (c.w * sin + c.h * cos) / 2;
  const x0 = ex - c.hx - c.w / 2, x1 = f.w - ex - c.hx - c.w / 2;
  const y0 = ey - c.hy - c.h / 2, y1 = f.h - ey - c.hy - c.h / 2;
  if (c.x < x0) { c.x = x0; if (c.vx < 0) c.vx *= -T.restitution; }
  if (c.x > x1) { c.x = x1; if (c.vx > 0) c.vx *= -T.restitution; }
  if (c.y < y0) { c.y = y0; if (c.vy < 0) c.vy *= -T.restitution; }
  if (c.y > y1) { c.y = y1; if (c.vy > 0) c.vy *= -T.restitution; }
}

function collide(a: Body, b: Body, ghosts: Set<number>) {
  const key = a.i * 8 + b.i;
  const ox = b.hx + b.x + b.dx + b.w / 2 - (a.hx + a.x + a.dx + a.w / 2);
  const oy = b.hy + b.y + b.dy + b.h / 2 - (a.hy + a.y + a.dy + a.h / 2);
  const px = (a.w + b.w) / 2 - Math.abs(ox), py = (a.h + b.h) / 2 - Math.abs(oy);
  if (px <= 0 || py <= 0) { ghosts.delete(key); return; }
  if (ghosts.has(key)) return;
  // Cards on their way home only react to something fast, or two of them could block each other forever.
  const slow = (c: Body) => c.mode === "home" || c.mode === "return" || speed(c) < 150;
  if ((a.mode === "return" && slow(b)) || (b.mode === "return" && slow(a))) { ghosts.add(key); return; }
  if (a.mode === "home" && b.mode === "home") return;

  for (const c of [a, b]) if (c.mode === "home" || c.mode === "return") wake(c, "free");
  const horiz = px < py, n = Math.sign(horiz ? ox : oy) || 1, p = horiz ? "x" : "y", v = horiz ? "vx" : "vy";
  const push = Math.min(horiz ? px : py, T.maxPush);
  const ma = a.mode === "held" ? 0 : 1, mb = b.mode === "held" ? 0 : 1, m = ma + mb;
  if (!m) return;
  a[p] -= n * push * ma / m; b[p] += n * push * mb / m;
  const rel = (b[v] - a[v]) * n;
  if (rel < 0) {
    const j = -(1 + T.restitution) * rel / m;
    a[v] -= n * j * ma; b[v] += n * j * mb;
    if (ma) a.still = 0;
    if (mb) b.still = 0;
  }
}

/** One substep of `h` seconds; `left` substeps remain for a held card to reach the pointer. */
function step(f: Field, h: number, left: number) {
  const { bodies } = f;
  for (const c of bodies) {
    if (c.mode === "held") { c.x += (c.tx - c.x) / left; c.y += (c.ty - c.y) / left; }
    else if (c.mode === "free") {
      const s = speed(c);
      if (s) { const k = Math.max(0, s * Math.exp(-T.drag * h) - T.slide * h) / s; c.vx *= k; c.vy *= k; }
      c.x += c.vx * h; c.y += c.vy * h;
      if (speed(c) < T.restSpeed) {
        c.vx = c.vy = 0; c.still += h;
        if (c.still > T.restDelay) c.mode = "return";
      } else c.still = 0;
    } else if (c.mode === "return") {
      c.vx += (-T.springK * c.x - T.springC * c.vx) * h; c.vy += (-T.springK * c.y - T.springC * c.vy) * h;
      c.x += c.vx * h; c.y += c.vy * h;
      if (Math.hypot(c.x, c.y) < 0.3 && speed(c) < 4) { c.x = c.y = c.vx = c.vy = 0; c.mode = "home"; }
    }
  }
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j], f.ghosts);
  for (const c of bodies) if (c.mode !== "home") walls(c, f);
}

/** Moves every card by `dt` seconds; `now` (seconds) drives the idle drift. */
export function advance(f: Field, now: number, dt: number) {
  for (const c of f.bodies) {
    if (c.mode === "held") {
      const k = ease(25, dt);
      c.vx += ((c.tx - c.x) / dt - c.vx) * k; c.vy += ((c.ty - c.y) / dt - c.vy) * k;
    } else if (c.mode === "home") {
      c.drift += (1 - c.drift) * ease(1.5, dt);
      const a = now * 2 * Math.PI / driftPeriod[c.i % driftPeriod.length] + c.i * 1.7, k = c.drift * f.drift;
      c.dx = Math.sin(a) * 3.5 * k; c.dy = Math.cos(a * 1.3) * 5 * k;
    }
  }
  const n = Math.ceil(dt / STEP);
  for (let i = 0; i < n; i++) step(f, dt / n, n - i);
  for (const c of f.bodies) c.rot += (clamp(c.vx * T.tilt, -T.tiltMax, T.tiltMax) - c.rot) * ease(10, dt);
}
