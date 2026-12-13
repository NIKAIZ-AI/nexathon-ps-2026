export const TRAIL_LIFETIME = 720;
const SAMPLE_SPACING = 8;
const MAX_POINTS = 82;

export interface TrailPoint {
  x: number;
  y: number;
  time: number;
  spread: number;
}

export function appendTrail(points: TrailPoint[], x: number, y: number, time: number, elapsed: number) {
  const previous = points.at(-1);
  if (!previous) {
    points.push({ x, y, time, spread: 0 });
    return;
  }

  const dx = x - previous.x;
  const dy = y - previous.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 2.5) return;

  const count = Math.min(18, Math.ceil(distance / SAMPLE_SPACING));
  const spread = Math.min(1, (distance / Math.max(8, elapsed)) / 2.6);
  for (let index = 1; index <= count; index++) {
    const ratio = index / count;
    points.push({
      x: previous.x + dx * ratio,
      y: previous.y + dy * ratio,
      time: time - Math.min(time - previous.time, elapsed) * (1 - ratio),
      spread: previous.spread + (spread - previous.spread) * ratio,
    });
  }

  if (points.length > MAX_POINTS) points.splice(0, points.length - MAX_POINTS);
}

export function paintTrail(
  canvas: CanvasRenderingContext2D,
  points: TrailPoint[],
  scrollX: number,
  scrollY: number,
  now: number,
) {
  if (points.length < 2) return;

  canvas.lineCap = 'round';
  for (let index = 0; index < points.length; index++) {
    const point = points[index];
    const before = points[index - 1] ?? point;
    const after = points[index + 1] ?? point;
    const x = point.x - scrollX;
    const y = point.y - scrollY;
    const startX = (before.x - scrollX + x) / 2;
    const startY = (before.y - scrollY + y) / 2;
    const endX = (after.x - scrollX + x) / 2;
    const endY = (after.y - scrollY + y) / 2;
    const age = Math.min(1, Math.max(0, (now - point.time) / TRAIL_LIFETIME));
    const fade = (1 - age) ** 2 * Math.min(1, (index + 1) / 4);
    const spread = 2 + point.spread * (6 + 25 * age);

    canvas.beginPath();
    canvas.moveTo(startX, startY);
    canvas.quadraticCurveTo(x, y, endX, endY);
    canvas.lineWidth = spread * 2.6;
    canvas.strokeStyle = '#8949f5';
    canvas.globalAlpha = fade * 0.07;
    canvas.stroke();
    canvas.lineWidth = spread * 0.95;
    canvas.strokeStyle = '#9d63ff';
    canvas.globalAlpha = fade * 0.26;
    canvas.stroke();
    canvas.lineWidth = 0.7 + 1.7 * (1 - age);
    canvas.strokeStyle = '#dbb8ff';
    canvas.globalAlpha = fade * 0.8;
    canvas.stroke();

    const tangentX = endX - startX;
    const tangentY = endY - startY;
    const length = Math.hypot(tangentX, tangentY);
    if (length < 1 || point.spread < 0.12) continue;
    const drift = spread * (0.38 + age * 0.65) * Math.sin(point.time / 42);
    const offsetX = (-tangentY / length) * drift;
    const offsetY = (tangentX / length) * drift;
    canvas.beginPath();
    canvas.moveTo(startX + offsetX * 0.6, startY + offsetY * 0.6);
    canvas.quadraticCurveTo(x + offsetX, y + offsetY, endX + offsetX * 0.6, endY + offsetY * 0.6);
    canvas.lineWidth = 1;
    canvas.strokeStyle = '#c38eff';
    canvas.globalAlpha = fade * point.spread * 0.47;
    canvas.stroke();
  }
  canvas.globalAlpha = 1;
}
