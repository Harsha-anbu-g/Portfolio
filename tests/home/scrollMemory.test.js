import test from "node:test";
import assert from "node:assert/strict";
import { placeAt, topOf } from "../../src/lib/scrollMemory.js";

const HALF_SCREEN = 400;

test("a place is the last heading passed, how far below it, and the room under that heading", () => {
  assert.deepEqual(placeAt([500, 1200, 3000], 1350), { heading: 1, below: 150, room: 1800 });
});

test("above the first heading a place is counted from the top of the page", () => {
  assert.deepEqual(placeAt([500, 1200], 200), { heading: -1, below: 200, room: 500 });
});

test("under the last heading there is no next one to measure the room to", () => {
  assert.deepEqual(placeAt([500, 1200], 1300), { heading: 1, below: 100, room: null });
});

test("a place on an unchanged page comes back exactly, even just above a heading", () => {
  const tops = [500, 1200, 3000];

  [0, 499, 1199, 2990, 4000].forEach((top) => assert.equal(topOf(tops, placeAt(tops, top), HALF_SCREEN), top));
});

test("a place survives text folding away above it", () => {
  const place = placeAt([500, 1200, 3750], 3800);

  assert.equal(topOf([500, 1200, 3000], place, HALF_SCREEN), 3050);
});

test("a place inside text that folded away shows the end of the same section", () => {
  const place = placeAt([500, 3000], 2400);

  assert.equal(topOf([500, 1100], place, HALF_SCREEN), 700);
});

test("a short section that folded away shows from its own heading", () => {
  const place = placeAt([500, 3000], 2400);

  assert.equal(topOf([500, 700], place, HALF_SCREEN), 500);
});

test("a place early in a section stays put when later text folds away", () => {
  const place = placeAt([500, 3000], 560);

  assert.equal(topOf([500, 1500], place, HALF_SCREEN), 560);
});

test("a place that cannot be used is null", () => {
  assert.equal(topOf([500, 1200], undefined, HALF_SCREEN), null);
  assert.equal(topOf([500], { heading: 7, below: 40, room: null }, HALF_SCREEN), null);
  assert.equal(topOf([500], { heading: "x", below: "y" }, HALF_SCREEN), null);
});
