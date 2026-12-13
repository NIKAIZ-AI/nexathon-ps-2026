import { useEffect, useRef } from 'react';
import { useMotionPreferences } from './MotionPreferences';
import { useGraphicsQuality } from './GraphicsQualityContext';
import { appendTrail, paintTrail, TRAIL_LIFETIME, type TrailPoint } from './cursorTrail';

const CURSOR_MEDIA = '(min-width: 768px) and (pointer: fine) and (hover: hover) and (forced-colors: none)';
const NATIVE_TARGET = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

export function CustomCursor() {
  const { prefersReducedMotion } = useMotionPreferences();
  const { effectiveQuality, maxPixelRatio } = useGraphicsQuality();
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const enabled = !prefersReducedMotion && effectiveQuality !== 'performance';

  useEffect(() => {
    const layer = layerRef.current;
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!enabled || !layer || !canvas || !dot || !ring || !label) return;

    const media = window.matchMedia(CURSOR_MEDIA);
    const root = document.documentElement;
    const points: TrailPoint[] = [];
    let context: CanvasRenderingContext2D | null = null;
    let frame = 0;
    let lastFrame = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let anchorX = 0;
    let anchorY = 0;
    let ringX = 0;
    let ringY = 0;
    let hasPointer = false;
    let tracking = false;

    function place(element: HTMLElement | null, x: number, y: number) {
      if (element) element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }

    function requestFrame() {
      if (!frame) frame = window.requestAnimationFrame(tick);
    }

    function tick(now: number) {
      frame = 0;
      const elapsed = lastFrame ? now - lastFrame : 16.67;
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      let moving = false;

      while (points.length && now - points[0].time >= TRAIL_LIFETIME) points.shift();
      if (tracking) {
        const blend = 1 - Math.exp(-elapsed / 48);
        ringX += (pointerX - ringX) * blend;
        ringY += (pointerY - ringY) * blend;
        moving = Math.hypot(pointerX - ringX, pointerY - ringY) > 0.25;
        if (!moving) {
          ringX = pointerX;
          ringY = pointerY;
        }
        place(ring, ringX, ringY);
        if (!points.length) appendTrail(points, anchorX, anchorY, now - elapsed, elapsed);
        anchorX = pointerX + scrollX;
        anchorY = pointerY + scrollY;
        appendTrail(points, anchorX, anchorY, now, elapsed);
      }

      if (context) {
        context.clearRect(0, 0, width, height);
        paintTrail(context, points, scrollX, scrollY, now);
      }
      if (moving || points.length > 1) {
        lastFrame = now;
        requestFrame();
      } else {
        lastFrame = 0;
      }
    }

    function stopTracking() {
      tracking = false;
      root.classList.remove('custom-cursor-active');
      layer?.removeAttribute('data-active');
      layer?.removeAttribute('data-pressed');
    }

    function onLeave() {
      hasPointer = false;
      stopTracking();
    }

    function reset() {
      onLeave();
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      points.length = 0;
      context?.clearRect(0, 0, width, height);
    }

    function resize() {
      reset();
      if (!media.matches || !canvas) return;
      context ??= canvas.getContext('2d');
      if (!context) return;
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, maxPixelRatio, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function updateTarget(target: Element | null) {
      if (target?.closest(NATIVE_TARGET)) {
        stopTracking();
        return false;
      }

      const tagged = target?.closest('[data-cursor]');
      const text = tagged ? tagged.getAttribute('data-cursor') || 'VIEW' : '';
      const kind = tagged ? 'tagged' : target?.closest('a, button, [role="button"]') ? 'interactive' : 'default';
      if (layer && layer.dataset.kind !== kind) layer.dataset.kind = kind;
      if (label && label.textContent !== text) label.textContent = text;
      return true;
    }

    function track(target: Element | null) {
      if (!updateTarget(target)) return;
      place(dot, pointerX, pointerY);
      if (!tracking) {
        tracking = true;
        points.length = 0;
        anchorX = pointerX + window.scrollX;
        anchorY = pointerY + window.scrollY;
        ringX = pointerX;
        ringY = pointerY;
        place(ring, ringX, ringY);
        layer?.setAttribute('data-active', '');
        root.classList.add('custom-cursor-active');
      }
      requestFrame();
    }

    function onPointerMove(event: PointerEvent) {
      if (!media.matches || !context || event.pointerType !== 'mouse') return;
      hasPointer = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      track(event.target instanceof Element ? event.target : null);
    }

    function onScroll() {
      if (hasPointer) track(document.elementFromPoint(pointerX, pointerY));
    }

    function onDown(event: PointerEvent) {
      if (event.pointerType !== 'mouse') reset();
      else if (tracking) layer?.setAttribute('data-pressed', '');
    }

    function onUp() {
      layer?.removeAttribute('data-pressed');
    }

    resize();
    media.addEventListener('change', resize);
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', reset);
    root.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', reset);

    return () => {
      reset();
      media.removeEventListener('change', resize);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', reset);
      root.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', reset);
    };
  }, [enabled, maxPixelRatio]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} aria-hidden="true" className="nexa-cursor no-print pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={ringRef} className="nexa-cursor-marker absolute top-0 left-0">
        <div className="nexa-cursor-ring">
          <span ref={labelRef} className="font-mono-tech text-[8px] font-semibold tracking-[0.08em] text-white" />
        </div>
      </div>
      <div ref={dotRef} className="nexa-cursor-marker absolute top-0 left-0">
        <div className="nexa-cursor-dot" />
      </div>
    </div>
  );
}
