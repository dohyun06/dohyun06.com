import { test } from "node:test";
import assert from "node:assert/strict";
import { advance, newBody, release, speed, T, type Body, type Field } from "./physics.ts";

const field = (...homes: [number, number][]): Field => ({
  w: 1000, h: 600, drift: 1, ghosts: new Set(),
  bodies: homes.map(([hx, hy], i) => ({ ...newBody(i), hx, hy, w: 200, h: 100 })),
});
const run = (f: Field, seconds: number, each?: () => void) => {
  for (let i = 0; i < seconds * 60; i++) { advance(f, i / 60, 1 / 60); each?.(); }
};
const overlap = (a: Body, b: Body) =>
  Math.abs(a.hx + a.x + a.dx - b.hx - b.x - b.dx) < 199 && Math.abs(a.hy + a.y + a.dy - b.hy - b.y - b.dy) < 99;

test("a card thrown at full speed bounces and stays inside the field", () => {
  const f = field([400, 250]);
  const c = f.bodies[0];
  Object.assign(c, { mode: "free", vx: T.maxThrow, vy: -T.maxThrow });
  let bounced = false;
  run(f, 3, () => {
    bounced ||= c.vx < 0;
    const x = c.hx + c.x, y = c.hy + c.y;
    assert.ok(x >= -0.01 && x <= 800.01 && y >= -0.01 && y <= 500.01, `${x}, ${y}`);
  });
  assert.ok(bounced);
});

test("a collision pushes the other card away and leaves no overlap", () => {
  const f = field([100, 250], [600, 250]);
  const [a, b] = f.bodies;
  Object.assign(a, { mode: "free", vx: 1500 });
  run(f, 1);
  assert.equal(b.mode, "free");
  assert.ok(b.x > 10);
  assert.ok(!overlap(a, b));
});

test("a thrown card rests, then returns home", () => {
  const f = field([400, 250]);
  const c = f.bodies[0];
  Object.assign(c, { mode: "free", vx: 900, vy: 300 });
  run(f, 2);
  assert.equal(c.mode, "free");
  run(f, 8);
  assert.equal(c.mode, "home");
  assert.equal(Math.hypot(c.x, c.y), 0);
});

test("release measures the throw, caps it, and drops a card held still", () => {
  const c = newBody(0);
  release(c, [{ t: 0, x: 0, y: 0 }, { t: 50, x: 50, y: 0 }], 50);
  assert.equal(c.vx, 1000);
  release(c, [{ t: 0, x: 0, y: 0 }, { t: 50, x: 900, y: 0 }], 50);
  assert.ok(Math.abs(speed(c) - T.maxThrow) < 1e-6);
  release(c, [{ t: 0, x: 0, y: 0 }, { t: 50, x: 50, y: 0 }], 300);
  assert.equal(speed(c), 0);
});
