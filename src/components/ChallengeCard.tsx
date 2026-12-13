import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, GitCompareArrows } from 'lucide-react';
import {
  getIllustrationForDomain,
  type ProblemStatement,
} from '../data/problemStatements';
import { DomainIllustration } from './DomainIllustrations';
import { useMotionPreferences } from './MotionPreferences';

interface ChallengeCardProps {
  statement: ProblemStatement;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  layout?: 'grid' | 'list';
  compareSelected?: boolean;
  onToggleCompare?: (id: string) => void;
}

export function ChallengeCard({
  statement,
  isBookmarked,
  onToggleBookmark,
  layout = 'grid',
  compareSelected = false,
  onToggleCompare,
}: ChallengeCardProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const isFinePointerRef = useRef(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      isFinePointerRef.current = window.matchMedia('(pointer: fine)').matches;
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (
      prefersReducedMotion ||
      !isFinePointerRef.current ||
      e.pointerType !== 'mouse'
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9;
    const rx = (0.5 - py) * 9;
    setTilt({
      rx: Math.max(-5, Math.min(5, rx)),
      ry: Math.max(-5, Math.min(5, ry)),
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const illustrationKind = getIllustrationForDomain(statement.domain);
  const isHard = statement.difficulty === 'Hard';

  return (
    <article
      data-testid={`challenge-card-${statement.id}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform:
          prefersReducedMotion || !tilt.active
            ? undefined
            : `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`nexa-challenge-card group relative flex rounded-2xl border border-white/10 bg-[#0D0B14] hover:border-[#8B5CF6]/60 active:scale-[0.99] ${
        layout === 'list'
          ? 'flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center'
          : 'flex-col justify-between p-5'
      }`}
    >
      {tilt.active && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-85 transition-opacity"
          style={{
            background: isHard
              ? `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,36,79,0.14), transparent 70%)`
              : `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(139,92,246,0.16), transparent 70%)`,
          }}
        />
      )}

      <div className={layout === 'list' ? 'relative z-10 flex-1' : 'relative z-10'}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-tech font-semibold text-[#B794F6]">
                {statement.id}
              </span>
              <span aria-hidden="true" className="text-[#A1A1AA]/45">
                ·
              </span>
              <span
                className={`font-semibold ${
                  isHard ? 'text-[#FF244F]' : 'text-[#8B5CF6]'
                }`}
              >
                {statement.difficulty}
              </span>
              <span aria-hidden="true" className="text-[#A1A1AA]/45">
                ·
              </span>
              <span className="text-[#A1A1AA]">{statement.mode}</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#FFFFFF]">
              {statement.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#A1A1AA]">
              {statement.domain}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <DomainIllustration
              kind={illustrationKind}
              className="h-10 w-10 transition-transform duration-200 group-hover:scale-105"
            />
            {onToggleCompare && (
              <button
                type="button"
                onClick={() => onToggleCompare(statement.id)}
                aria-pressed={compareSelected}
                aria-label={
                  compareSelected
                    ? `Remove ${statement.id} from comparison`
                    : `Compare ${statement.id}`
                }
                title="Compare up to 3 challenges"
                className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors ${
                  compareSelected
                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#FFFFFF]'
                    : 'border-white/10 bg-[#050507] text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-[#FFFFFF]'
                }`}
              >
                <GitCompareArrows className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleBookmark(statement.id)}
              aria-pressed={isBookmarked}
              aria-label={
                isBookmarked
                  ? `Remove bookmark for ${statement.id} ${statement.title}`
                  : `Bookmark ${statement.id} ${statement.title}`
              }
              className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors ${
                isBookmarked
                  ? 'border-[#FF244F]/70 bg-[#FF244F]/18 text-[#FF244F]'
                  : 'border-white/10 bg-[#050507] text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-[#FFFFFF]'
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
              />
            </button>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#A1A1AA]">
          {statement.problem}
        </p>
      </div>

      <div
        className={`relative z-10 ${
          layout === 'list' ? 'shrink-0' : 'mt-5 border-t border-white/10 pt-4'
        }`}
      >
        <Link
          to={`/challenges/${statement.id}`}
          data-cursor="VIEW"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/18"
        >
          <span>Explore Challenge</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#B794F6] transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
