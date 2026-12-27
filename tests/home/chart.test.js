import test from "node:test";
import assert from "node:assert/strict";
import { linePath, linearScale, nearestIndex } from "../../src/lib/chart.js";

test("linearScale maps the ends and the middle of a range", () => {
  const x = linearScale([4, 10], [0, 600]);

  assert.equal(x(4), 0);
  assert.equal(x(7), 300);
  assert.equal(x(10), 600);
});

test("linearScale can run downwards, as a chart's height does", () => {
  const y = linearScale([0, 200], [240, 0]);

  assert.equal(y(0), 240);
  assert.equal(y(50), 180);
  assert.equal(y(200), 0);
});

test("linePath starts with a move and joins the rest with lines", () => {
  const path = linePath([
    { x: 0, y: 10 },
    { x: 5.556, y: 20 },
    { x: 10, y: 0 },
  ]);

  assert.equal(path, "M0 10L5.56 20L10 0");
});

test("nearestIndex picks the closest stop and never leaves the range", () => {
  const stops = [0, 100, 200];

  assert.equal(nearestIndex(stops, 40), 0);
  assert.equal(nearestIndex(stops, 60), 1);
  assert.equal(nearestIndex(stops, -80), 0);
  assert.equal(nearestIndex(stops, 999), 2);
});
