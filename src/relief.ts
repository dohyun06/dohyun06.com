import { clamp } from "./physics.ts";

/** Maths of the dot terrain behind the hero: a wavy plane seen from above. No DOM here. */
export const LEVELS = 14; // opacity steps, so each step is one fill
const FAR = 6;
const HILL = 40; // px

export interface Box { x0: number; y0: number; x1: number; y1: number }
/** `x`/`z` place each dot on the plane; `project` fills in its screen position, radius and opacity step. */
export interface Dots { n: number; x: Float32Array; z: Float32Array; px: Float32Array; py: Float32Array; r: Float32Array; level: Uint8Array }
/** `copy` is where dots stay faint, `look` the pointer and how far its hill has risen (`o`, 0..1). */
export interface Scene { w: number; h: number; copy: Box; look: { x: number; y: number; o: number } }

export function grid(cols: number, rows: number): Dots {
  const n = cols * rows, floats = () => new Float32Array(n);
  const d: Dots = { n, x: floats(), z: floats(), px: floats(), py: floats(), r: floats(), level: new Uint8Array(n) };
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols), col = i % cols;
    d.z[i] = FAR ** (1 - row / (rows - 1)); // geometric rows keep the screen spacing even
    d.x[i] = ((col + (row % 2) / 2) / (cols - 1) * 2 - 1) * (1.35 + (d.z[i] - 1) * 1.02); // wide enough to reach both edges at the horizon
  }
  return d;
}

const smooth = (v: number) => { const t = clamp(v, 0, 1); return t * t * (3 - 2 * t); };

/** Height of the plane at `t` seconds, within -1..1. */
export function height(x: number, z: number, t: number) {
  const q = x / 260, w = z * 1.75;
  return 0.5 * Math.sin(q * 0.9 + w * 0.8 + t * 0.15) + 0.32 * Math.sin(q * 1.7 - w * 1.5 - t * 0.19) + 0.18 * Math.sin(q * 0.5 + w * 2.6 + t * 0.24);
}

export function project(d: Dots, { w, h, copy, look }: Scene, t: number) {
  const half = w / 2, unit = Math.max(half, 330), sky = h * 0.1, drop = h * 0.93, amp = h * 0.12;
  // The pointer's spot on the plane, and a hill radius that looks alike near and far.
  const gz = clamp(drop / Math.max(look.y + 30 - sky, 1), 1, FAR), gx = (look.x - half) * gz, hr = 150 * Math.sqrt(gz);
  for (let i = 0; i < d.n; i++) {
    const z = d.z[i], wide = d.x[i] * unit, e = height(wide, z, t);
    const dx = wide - gx, dz = (z - gz) * 420;
    const hill = look.o * Math.exp(-(dx * dx + dz * dz) / (hr * hr));
    const x = half + wide / z, y = sky + (drop - e * amp - hill * HILL) / z;
    const near = (1 / z - 1 / FAR) / (1 - 1 / FAR), lit = smooth(0.5 + e * 0.62 + hill * 0.5);
    const off = Math.hypot(Math.max(copy.x0 - x, x - copy.x1, 0), Math.max(copy.y0 - y, y - copy.y1, 0));
    const alpha = smooth(near * 5) * (0.3 + 0.7 * near ** 0.4) * (0.24 + 0.76 * lit) * (0.2 + 0.8 * smooth(off / 120));
    d.px[i] = x; d.py[i] = y;
    d.r[i] = 0.75 + 2.1 * near * (0.7 + 0.45 * lit);
    d.level[i] = x < -4 || x > w + 4 || y > h + 4 ? 0 : Math.round(alpha * LEVELS);
  }
}