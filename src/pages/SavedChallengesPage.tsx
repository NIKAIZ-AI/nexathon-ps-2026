import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  GitCompareArrows,
  Trash2,
  X,
} from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { ChallengeCard } from '../components/ChallengeCard';
import { useMotionPreferences } from '../components/MotionPreferences';

interface SavedChallengesPageProps {
  bookmarks: readonly string[];
  onToggleBookmark: (id: string) => void;
  onClearBookmarks: () => void;
  compareIds: readonly string[];
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
}

export default function SavedChallengesPage({
  bookmarks,
  onToggleBookmark,
  onClearBookmarks,
  compareIds,
  onToggleCompare,
  onClearCompare,
}: SavedChallengesPageProps) {
  const { prefersReducedMotion } = useMotionPreferences();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const savedStatements = useMemo(
    () => PROBLEM_STATEMENTS.filter((ps) => bookmarks.includes(ps.id)),
    [bookmarks],
  );

  const comparedStatements = useMemo(
    () =>
      compareIds
        .map((id) => PROBLEM_STATEMENTS.find((ps) => ps.id === id))
        .filter((ps): ps is NonNullable<typeof ps> => Boolean(ps)),
    [compareIds],
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
            Local Workspace · {bookmarks.length} Saved
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            Saved Challenges
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
            Shortlist challenges in your browser and compare up to 3 problem
            statements side by side across domain, difficulty, category, and
            build requirements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {savedStatements.length > 0 && (
            <button
              type="button"
              onClick={onClearBookmarks}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2 text-xs font-semibold text-[#A1A1AA] hover:border-[#FF244F]/60 hover:text-[#FFFFFF]"
            >
              <Trash2 className="h-3.5 w-3.5 text-[#FF244F]" />
              <span>Clear Saved ({savedStatements.length})</span>
            </button>
          )}
          <Link
            to="/challenges"
            className="btn-primary-sweep inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
          >
            <span>Browse All 30</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix (Up to 3 Challenges) */}
      <section
        id="compare"
        aria-label="Side-by-side challenge comparison"
        className="mb-12 rounded-2xl border border-white/10 bg-[#0D0B14] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <GitCompareArrows className="h-5 w-5 text-[#B794F6]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
                Side-by-Side Comparison ({comparedStatements.length}/3)
              </h2>
              <p className="text-xs text-[#A1A1AA]">
                Use the compare icon on any challenge card to inspect up to 3
                specifications together.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="quick-add-compare" className="sr-only">
              Add challenge to comparison
            </label>
            <select
              id="quick-add-compare"
              value=""
              onChange={(e) => {
                if (e.target.value) onToggleCompare(e.target.value);
              }}
              className="min-h-[38px] rounded-xl border border-white/15 bg-[#050507] px-3 py-1.5 text-xs text-[#FFFFFF]"
            >
              <option value="">+ Add PS to compare…</option>
              {PROBLEM_STATEMENTS.map((ps) => (
                <option
                  key={ps.id}
                  value={ps.id}
                  disabled={compareIds.includes(ps.id)}
                >
                  {ps.id}: {ps.title} ({ps.difficulty})
                </option>
              ))}
            </select>

            {comparedStatements.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#050507] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#FFFFFF]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear Compare</span>
              </button>
            )}
          </div>
        </div>

        {comparedStatements.length === 0 ? (
          <p className="pt-5 text-sm text-[#A1A1AA]">
            No challenges selected for comparison yet. Select up to 3 challenges
            above or click the compare icon on any card below.
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {comparedStatements.map((ps) => {
              const isHard = ps.difficulty === 'Hard';
              return (
                <div
                  key={ps.id}
                  data-testid={`compare-col-${ps.id}`}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#050507] p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono-tech text-xs font-semibold text-[#B794F6]">
                          {ps.id}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-[#FFFFFF]">
                          {ps.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(ps.id)}
                        aria-label={`Remove ${ps.id} from comparison`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0D0B14] text-[#A1A1AA] hover:text-[#FFFFFF]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <dl className="mt-4 space-y-3 text-xs">
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <dt className="text-[#A1A1AA]">Difficulty</dt>
                        <dd
                          className={`font-semibold ${
                            isHard ? 'text-[#FF244F]' : 'text-[#8B5CF6]'
                          }`}
                        >
                          {ps.difficulty}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <dt className="text-[#A1A1AA]">Category</dt>
                        <dd className="text-right font-medium text-[#FFFFFF]">
                          {ps.mode}
                        </dd>
                      </div>
                      <div className="border-b border-white/10 pb-2">
                        <dt className="text-[#A1A1AA]">Domain</dt>
                        <dd className="mt-1 font-medium text-[#FFFFFF]">
                          {ps.domain}
                        </dd>
                      </div>
                      <div className="border-b border-white/10 pb-2">
                        <dt className="font-mono-tech text-[10px] tracking-wider text-[#B794F6] uppercase">
                          What to build
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#A1A1AA]">
                          {ps.whatToBuild}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono-tech text-[10px] tracking-wider text-[#FF244F] uppercase">
                          Expected demonstration
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#A1A1AA]">
                          {ps.expectedDemo}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <Link
                    to={`/challenges/${ps.id}`}
                    className="mt-5 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#8B5CF6]/25"
                  >
                    <span>Open {ps.id}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved List or Animated Empty State */}
      {savedStatements.length === 0 ? (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          data-testid="saved-empty-state"
          className="rounded-2xl border border-white/10 bg-[#0D0B14] p-12 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#050507]">
            <Bookmark className="h-6 w-6 text-[#B794F6]" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#FFFFFF]">
            No Saved Challenges Yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#A1A1AA]">
            Bookmark any challenge from the Problem Statements directory or
            individual specification pages to build your team shortlist here.
          </p>
          <Link
            to="/challenges"
            className="btn-primary-sweep mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-[#FFFFFF]"
          >
            <span>Explore Problem Statements</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {savedStatements.map((ps) => (
            <ChallengeCard
              key={ps.id}
              statement={ps}
              isBookmarked
              onToggleBookmark={onToggleBookmark}
              compareSelected={compareIds.includes(ps.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      )}
    </main>
  );
}
