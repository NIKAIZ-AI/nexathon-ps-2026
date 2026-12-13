import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import {
  DEFAULT_FILTERS,
  filterProblemStatements,
  getDatasetStats,
  type ChallengeFilters,
} from '../utils/portalLogic';
import { FilterBar } from '../components/FilterBar';
import { ChallengeCard } from '../components/ChallengeCard';
import { ErrorBoundary } from '../components/ErrorBoundary';
import type { SceneThemeKey } from '../components/Challenge3DScene';

const Challenge3DScene = lazy(() => import('../components/Challenge3DScene'));

export type TrackKind = 'medium' | 'hard' | 'software' | 'hardware';

interface CategoryTrackPageProps {
  track: TrackKind;
  bookmarks: readonly string[];
  onToggleBookmark: (id: string) => void;
  compareIds: readonly string[];
  onToggleCompare: (id: string) => void;
}

const TRACK_CONFIG: Record<
  TrackKind,
  {
    eyebrow: string;
    title: string;
    description: string;
    accent: 'violet' | 'crimson';
    sceneVariant: SceneThemeKey;
    caption: string;
  }
> = {
  medium: {
    eyebrow: 'PS-11 to PS-30 · 20 Challenges',
    title: 'Medium Challenges',
    description:
      'Focused applied software challenges across Disaster Management, Agriculture, Geospatial, Healthcare, Smart Cities, Cybersecurity, Energy Conservation, Emerging Tech, and Public Systems.',
    accent: 'violet',
    sceneVariant: 'software',
    caption: 'Medium Track · Applied Software Systems',
  },
  hard: {
    eyebrow: 'PS-01 to PS-10 · 10 Challenges',
    title: 'Hard Challenges',
    description:
      'High-depth systems engineering, aerospace tracking, wireless solar power, thermal architecture, heterogeneous compute, clean energy, and autonomous robotics.',
    accent: 'crimson',
    sceneVariant: 'PS-02',
    caption: 'Hard Track · Deep Engineering & Simulation',
  },
  software: {
    eyebrow: '24 Software Challenges',
    title: 'Software Challenges',
    description:
      'Pure software builds covering kernels, runtimes, in-memory databases, routing simulators, geospatial conflict resolution, cryptographic logs, and rule engines.',
    accent: 'violet',
    sceneVariant: 'network',
    caption: 'Software Architecture Track (24 PS)',
  },
  hardware: {
    eyebrow: '6 Integrated Hardware + Software Challenges',
    title: 'Hardware + Software Challenges',
    description:
      'Electromechanical prototypes and safe low-voltage thermal, wireless power, material science, moisture harvesting, particulate capture, and autonomous rover challenges.',
    accent: 'crimson',
    sceneVariant: 'hardware',
    caption: 'Hardware + Software Engineering Track (6 PS)',
  },
};

export default function CategoryTrackPage({
  track,
  bookmarks,
  onToggleBookmark,
  compareIds,
  onToggleCompare,
}: CategoryTrackPageProps) {
  const cfg = TRACK_CONFIG[track];
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const trackDataset = useMemo(() => {
    switch (track) {
      case 'medium':
        return PROBLEM_STATEMENTS.filter((ps) => ps.difficulty === 'Medium');
      case 'hard':
        return PROBLEM_STATEMENTS.filter((ps) => ps.difficulty === 'Hard');
      case 'software':
        return PROBLEM_STATEMENTS.filter((ps) => ps.mode === 'Software');
      case 'hardware':
        return PROBLEM_STATEMENTS.filter(
          (ps) => ps.mode === 'Hardware + Software',
        );
    }
  }, [track]);

  const stats = useMemo(() => getDatasetStats(trackDataset), [trackDataset]);

  const [filters, setFilters] = useState<ChallengeFilters>(DEFAULT_FILTERS);

  useEffect(() => {
    setFilters(DEFAULT_FILTERS);
    window.scrollTo(0, 0);
  }, [track]);

  const filteredStatements = useMemo(
    () => filterProblemStatements(trackDataset, filters, bookmarks),
    [trackDataset, filters, bookmarks],
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p
            className={`font-mono-tech text-xs tracking-widest uppercase ${
              cfg.accent === 'crimson' ? 'text-[#FF244F]' : 'text-[#B794F6]'
            }`}
          >
            {cfg.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            {cfg.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {cfg.description}
          </p>
        </div>

        <div className="lg:col-span-5">
          <ErrorBoundary fallback={null}>
            <Suspense
              fallback={
                <div className="flex h-[220px] items-center justify-center rounded-2xl border border-white/10 bg-[#050507]">
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">
                    Loading 3D Track Visual…
                  </span>
                </div>
              }
            >
              <Challenge3DScene
                variant={cfg.sceneVariant}
                accent={cfg.accent}
                heightClass="h-[220px] sm:h-[250px]"
                caption={cfg.caption}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>

      <FilterBar
        filters={filters}
        domains={stats.domains}
        totalCount={trackDataset.length}
        filteredCount={filteredStatements.length}
        bookmarkCount={bookmarks.length}
        viewMode={viewMode}
        onUpdateFilters={setFilters}
        onChangeViewMode={setViewMode}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        hideDifficultyFilter={track === 'medium' || track === 'hard'}
        hideModeFilter={track === 'software' || track === 'hardware'}
      />

      {filteredStatements.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-10 text-center">
          <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
            No matching challenges in {cfg.title}
          </h2>
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-xl border border-[#8B5CF6]/60 bg-[#8B5CF6]/18 px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'list'
              ? 'mt-8 flex flex-col gap-4'
              : 'mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filteredStatements.map((statement) => (
            <ChallengeCard
              key={statement.id}
              statement={statement}
              isBookmarked={bookmarks.includes(statement.id)}
              onToggleBookmark={onToggleBookmark}
              compareSelected={compareIds.includes(statement.id)}
              onToggleCompare={onToggleCompare}
              layout={viewMode}
            />
          ))}
        </div>
      )}
    </main>
  );
}
