import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROBLEM_STATEMENTS, type ProblemStatement } from '../../data/problemStatements';
import { useMotionPreferences } from '../MotionPreferences';

export interface TileCardData {
  id: string;
  src: string;
  alt: string;
  statement: ProblemStatement;
}

function buildLocalChallengeTileSrc(ps: ProblemStatement): string {
  const isHard = ps.difficulty === 'Hard';
  const accent = isHard ? '#FF244F' : '#8B5CF6';
  const safeTitle = ps.title.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safeDomain = ps.domain
    .slice(0, 28)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="176" viewBox="0 0 220 176">
    <rect width="220" height="176" rx="14" fill="#0D0B14"/>
    <rect x="2" y="2" width="216" height="172" rx="12" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
    <rect x="16" y="16" width="66" height="22" rx="6" fill="${accent}" fill-opacity="0.2"/>
    <text x="49" y="31" font-family="monospace" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">${ps.id}</text>
    <text x="202" y="31" font-family="monospace" font-size="10" font-weight="600" fill="${accent}" text-anchor="end">${ps.difficulty.toUpperCase()}</text>
    <text x="16" y="78" font-family="sans-serif" font-size="20" font-weight="800" fill="#FFFFFF">${safeTitle}</text>
    <text x="16" y="104" font-family="sans-serif" font-size="11" fill="#A1A1AA">${safeDomain}</text>
    <line x1="16" y1="130" x2="204" y2="130" stroke="#FFFFFF" stroke-opacity="0.1"/>
    <text x="16" y="152" font-family="monospace" font-size="10" fill="#B794F6">${ps.mode.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

interface SphereImageGridProps {
  items: TileCardData[];
  containerSize?: number;
  sphereRadius?: number;
  dragSensitivity?: number;
  momentumDecay?: number;
  maxRotationSpeed?: number;
  baseImageScale?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  onSelectItem: (item: TileCardData) => void;
}

interface WorldPoint {
  x: number;
  y: number;
  z: number;
  scale: number;
  zIndex: number;
  isVisible: boolean;
  fadeOpacity: number;
}

const DEG_TO_RAD = Math.PI / 180;

export function ClosingTilesSphereSection() {
  const navigate = useNavigate();
  const { prefersReducedMotion } = useMotionPreferences();
  const [selected, setSelected] = useState<TileCardData | null>(null);
  const [sphereSize, setSphereSize] = useState(520);

  const tiles = useMemo<TileCardData[]>(
    () =>
      PROBLEM_STATEMENTS.slice(0, 24).map((ps) => ({
        id: ps.id,
        src: buildLocalChallengeTileSrc(ps),
        alt: `${ps.id}: ${ps.title}`,
        statement: ps,
      })),
    [],
  );

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w < 640) setSphereSize(Math.max(290, w - 40));
      else if (w < 1024) setSphereSize(460);
      else setSphereSize(540);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <section
      aria-label="Interactive Challenge Sphere"
      className="relative overflow-hidden border-b border-white/10 bg-[#050507] pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(139,92,246,0.16) 0%, rgba(255,36,79,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
          Interactive 3D Matrix · Drag Sphere To Inspect
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-5xl">
          30 Challenges. Endless Possibilities.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#A1A1AA] sm:text-base">
          Rotate the interactive challenge sphere or click any statement tile to
          preview and jump directly into its technical specification.
        </p>

        <div className="mt-5 flex justify-center sm:mt-7">
          <SphereGrid
            items={tiles}
            containerSize={sphereSize}
            sphereRadius={Math.round(sphereSize * 0.39)}
            autoRotate={!prefersReducedMotion}
            autoRotateSpeed={0.22}
            onSelectItem={setSelected}
          />
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/challenges')}
            data-cursor="EXPLORE"
            className="btn-primary-sweep inline-flex min-h-[46px] items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-[#FFFFFF]"
          >
            <span>Explore All 30 Challenges</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            role="dialog"
            aria-label={`Preview ${selected.statement.id} ${selected.statement.title}`}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#8B5CF6]/45 bg-[#0D0B14] p-6 text-left shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-xs font-semibold text-[#B794F6]">
                    {selected.statement.id} · {selected.statement.difficulty} ·{' '}
                    {selected.statement.mode}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#FFFFFF]">
                    {selected.statement.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {selected.statement.domain}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close challenge preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#050507] text-[#A1A1AA] hover:text-[#FFFFFF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {selected.statement.problem}
              </p>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selected.statement.id;
                    setSelected(null);
                    navigate(`/challenges/${targetId}`);
                  }}
                  className="btn-primary-sweep inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold text-[#FFFFFF]"
                >
                  <span>Open Challenge Specification</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SphereGrid({
  items,
  containerSize = 520,
  sphereRadius = 200,
  dragSensitivity = 0.55,
  momentumDecay = 0.94,
  maxRotationSpeed = 4.5,
  baseImageScale = 0.19,
  autoRotate = true,
  autoRotateSpeed = 0.22,
  onSelectItem,
}: SphereImageGridProps) {
  const [mounted, setMounted] = useState(false);
  const [rotation, setRotation] = useState({ x: 14, y: 18 });
  const [isDragging, setIsDragging] = useState(false);
  const velocityRef = useRef({ x: 0, y: 0 });
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const positions = useMemo(() => {
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    return items.map((_, i) => {
      const y = 1 - (i / Math.max(1, items.length - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = (2 * Math.PI * i) / goldenRatio;
      return {
        x: Math.cos(theta) * radiusAtY * sphereRadius,
        y: y * sphereRadius,
        z: Math.sin(theta) * radiusAtY * sphereRadius,
      };
    });
  }, [items, sphereRadius]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const step = () => {
      if (!isDragging) {
        velocityRef.current.x *= momentumDecay;
        velocityRef.current.y *= momentumDecay;
        setRotation((prev) => ({
          x: Math.max(-75, Math.min(75, prev.x + velocityRef.current.x)),
          y:
            (prev.y +
              velocityRef.current.y +
              (autoRotate ? autoRotateSpeed : 0)) %
            360,
        }));
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isDragging, momentumDecay, autoRotate, autoRotateSpeed]);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - lastMouseRef.current.x;
      const dy = e.clientY - lastMouseRef.current.y;
      const rx = Math.max(
        -maxRotationSpeed,
        Math.min(maxRotationSpeed, -dy * dragSensitivity * 0.3),
      );
      const ry = Math.max(
        -maxRotationSpeed,
        Math.min(maxRotationSpeed, dx * dragSensitivity * 0.3),
      );
      setRotation((prev) => ({
        x: Math.max(-75, Math.min(75, prev.x + rx)),
        y: (prev.y + ry) % 360,
      }));
      velocityRef.current = { x: rx * 0.85, y: ry * 0.85 };
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => setIsDragging(false);
    const onCancel = () => {
      velocityRef.current = { x: 0, y: 0 };
      setIsDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
  }, [isDragging, dragSensitivity, maxRotationSpeed]);

  const projectPoint = useCallback(
    (pos: { x: number; y: number; z: number }): WorldPoint => {
      const rx = rotation.x * DEG_TO_RAD;
      const ry = rotation.y * DEG_TO_RAD;

      const x1 = pos.x * Math.cos(ry) + pos.z * Math.sin(ry);
      const z1 = -pos.x * Math.sin(ry) + pos.z * Math.cos(ry);
      const y2 = pos.y * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = pos.y * Math.sin(rx) + z1 * Math.cos(rx);

      const depth = (z2 + sphereRadius) / (2 * sphereRadius);
      const scale = Math.max(0.45, 0.55 + depth * 0.55);
      const isVisible = z2 > -sphereRadius * 0.48;
      const fadeOpacity = isVisible
        ? Math.max(0.2, Math.min(1, 0.3 + depth * 0.7))
        : 0;

      return {
        x: x1,
        y: y2,
        z: z2,
        scale,
        zIndex: Math.round(500 + z2),
        isVisible,
        fadeOpacity,
      };
    },
    [rotation, sphereRadius],
  );

  if (!mounted) {
    return (
      <div
        style={{ width: containerSize, height: containerSize }}
        className="rounded-full border border-white/10 bg-[#0D0B14]"
      />
    );
  }

  const baseTileWidth = Math.round(containerSize * baseImageScale);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      data-cursor="EXPLORE"
      style={{ width: containerSize, height: containerSize }}
      className={`relative touch-pan-y touch-pinch-zoom select-none overflow-visible ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full border border-[#8B5CF6]/20"
      />
      {items.map((item, idx) => {
        const pt = projectPoint(positions[idx]);
        if (!pt.isVisible) return null;
        const tileW = baseTileWidth * pt.scale;
        const tileH = tileW * 0.8;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              if (!isDragging) onSelectItem(item);
            }}
            aria-label={`Preview ${item.alt}`}
            style={{
              width: `${tileW}px`,
              height: `${tileH}px`,
              left: `${containerSize / 2 + pt.x}px`,
              top: `${containerSize / 2 + pt.y}px`,
              transform: 'translate(-50%, -50%)',
              opacity: pt.fadeOpacity,
              zIndex: pt.zIndex,
            }}
            className="absolute overflow-hidden rounded-xl border border-white/15 bg-[#0D0B14] shadow-lg transition-shadow hover:border-[#B794F6] hover:shadow-[0_0_20px_rgba(139,92,246,0.45)]"
          >
            <img
              src={item.src}
              alt={item.alt}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </button>
        );
      })}
    </div>
  );
}
