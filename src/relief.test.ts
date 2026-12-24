import { test } from "node:test";
import assert from "node:assert/strict";
import { grid, height, project, type Scene } from "./relief.ts";

const nowhere = { x0: -9e3, y0: -9e3, x1: -9e3, y1: -9e3 };
const scene = (over: Partial<Scene> = {}): Scene => ({ w: 1400, h: 800, copy: nowhere, look: { x: 0, y: 0, o: 0 }, ...over });
const drawn = (s: Scene, cols = 72, rows = 31) => { const d = grid(cols, rows); project(d, s, 0); return d; };

test("waves stay within their amplitude and move over time", () => {
  for (let i = 0; i < 500; i++) assert.ok(Math.abs(height(i * 37 - 9000, 1 + i / 100, i)) <= 1);
  assert.notEqual(height(100, 2, 0), height(100, 2, 5));
});

test("dots reach both edges and the bottom on wide and narrow heroes", () => {
  for (const [w, h, cols, rows] of [[1400, 800, 72, 31], [374, 700, 44, 24]]) {
    const d = drawn(scene({ w, h }), cols, rows), on = [...d.px.keys()].filter((i) => d.level[i]);
    assert.ok(Math.min(...on.map((i) => d.px[i])) < 30);
    assert.ok(Math.max(...on.map((i) => d.px[i])) > w - 30);
    assert.ok(Math.max(...on.map((i) => d.py[i])) > h - 30);
  }
});

test("dots behind the copy are fainter, the others unchanged", () => {
  const copy = { x0: 100, y0: 300, x1: 600, y1: 700 };
  const plain = drawn(scene()), faded = drawn(scene({ copy }));
  let inside = 0;
  for (let i = 0; i < plain.n; i++) {
    const x = plain.px[i], y = plain.py[i];
    if (x > 100 && x < 600 && y > 300 && y < 700) { inside++; assert.ok(faded.level[i] <= 3); }
    if (x > 720) assert.equal(faded.level[i], plain.level[i]);
  }
  assert.ok(inside > 50);
});

test("the pointer raises a hill under itself only", () => {
  const flat = drawn(scene()), hill = drawn(scene({ look: { x: 1000, y: 500, o: 1 } }));
  let best = 0;
  for (let i = 1; i < flat.n; i++) if (flat.py[i] - hill.py[i] > flat.py[best] - hill.py[best]) best = i;
  assert.ok(flat.py[best] - hill.py[best] > 10);
  assert.ok(Math.hypot(flat.px[best] - 1000, flat.py[best] - 500) < 120);
  for (let i = 0; i < flat.n; i++) if (flat.px[i] < 400) assert.ok(flat.py[i] - hill.py[i] < 1);
});