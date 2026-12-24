import { test } from "node:test";
import assert from "node:assert/strict";
import { parse, plain, scaleNumbers } from "./rich.ts";

test("parse splits marks in order", () => {
  assert.deepEqual(parse("a **b** {{1 s}} c [[2]]"), [
    { mark: "text", text: "a " },
    { mark: "bold", text: "b" },
    { mark: "text", text: " " },
    { mark: "num", text: "1 s" },
    { mark: "text", text: " c " },
    { mark: "fig", text: "2" },
  ]);
  assert.deepEqual(parse("plain"), [{ mark: "text", text: "plain" }]);
});

test("plain drops the marks only", () => {
  assert.equal(plain("x **GETDEL** {{3.4 s}} to [[0.8 s]]."), "x GETDEL 3.4 s to 0.8 s.");
});

test("scaleNumbers keeps decimals and leaves k=1 alone", () => {
  assert.equal(scaleNumbers("0.65–0.76 s, 13", 0), "0.00–0.00 s, 0");
  assert.equal(scaleNumbers("3.4 s to 10", 0.5), "1.7 s to 5");
  assert.equal(scaleNumbers("5–30+", 1), "5–30+");
  assert.equal(scaleNumbers("avg. 10 s", 0.5), "avg. 5 s");
  assert.equal(scaleNumbers("~0.4 s", 0.5), "~0.2 s");
  assert.equal(scaleNumbers("약 0.4초", 0), "약 0.0초");
  assert.equal(scaleNumbers("Per-service keys", 0), "Per-service keys");
});
