import test from 'node:test';
import assert from 'node:assert/strict';
import { appendTrail, paintTrail, TRAIL_LIFETIME, type TrailPoint } from './cursorTrail';

test('a stationary pointer draws a contiguous path as the page scrolls', () => {
  const points: TrailPoint[] = [];
  appendTrail(points, 120, 300, 100, 16);
  appendTrail(points, 120, 380, 116, 16);

  assert.equal(points.length, 11);
  assert.deepEqual(points.map((point) => point.y - 80), [220, 228, 236, 244, 252, 260, 268, 276, 284, 292, 300]);
  assert.ok(points.every((point) => point.x === 120));
  assert.equal(points.at(-1)?.spread, 1);
});

test('subpixel jitter is ignored and rapid movement stays bounded', () => {
  const points: TrailPoint[] = [];
  appendTrail(points, 40, 50, 100, 16);
  appendTrail(points, 41, 50, 116, 16);
  assert.equal(points.length, 1);

  for (let index = 1; index <= 40; index++) {
    appendTrail(points, 40 + index * 200, 50, 116 + index * 16, 16);
  }
  assert.ok(points.length < 100);
  assert.equal(points.at(-1)?.x, 8040);
  assert.ok(points.every((point, index) => index === 0 || point.time >= points[index - 1].time));
});

test('painting offsets the path by scroll position and fades it over time', () => {
  const startPositions: number[] = [];
  const opacity: number[] = [];
  const canvas = {
    globalAlpha: 1,
    beginPath() {},
    moveTo(_x: number, y: number) { startPositions.push(y); },
    quadraticCurveTo() {},
    stroke() { opacity.push(this.globalAlpha); },
  };
  const points: TrailPoint[] = [];
  appendTrail(points, 120, 300, 100, 16);
  appendTrail(points, 120, 326, 116, 16);

  paintTrail(canvas as unknown as CanvasRenderingContext2D, points, 0, 26, 116);
  assert.equal(startPositions[0], 274);
  assert.ok(opacity.some((alpha) => alpha > 0));
  opacity.length = 0;
  paintTrail(canvas as unknown as CanvasRenderingContext2D, points, 0, 26, 116 + TRAIL_LIFETIME);
  assert.ok(opacity.every((alpha) => alpha === 0));
});
