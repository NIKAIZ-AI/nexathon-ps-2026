import { Bookmark, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import type { ChallengeMode, DifficultyLevel } from '../data/problemStatements';
import type { ChallengeFilters, SortOrder } from '../utils/portalLogic';

interface FilterBarProps {
  filters: ChallengeFilters;
  domains: readonly string[];
  totalCount: number;
  filteredCount: number;
  bookmarkCount: number;
  viewMode: 'grid' | 'list';
  onUpdateFilters: (updater: (prev: ChallengeFilters) => ChallengeFilters) => void;
  onChangeViewMode: (next: 'grid' | 'list') => void;
  onReset: () => void;
  hideDifficultyFilter?: boolean;
  hideModeFilter?: boolean;
}

export function FilterBar({
  filters,
  domains,
  totalCount,
  filteredCount,
  bookmarkCount,
  viewMode,
  onUpdateFilters,
  onChangeViewMode,
  onReset,
  hideDifficultyFilter = false,
  hideModeFilter = false,
}: FilterBarProps) {
  const hasActiveFilter =
    filters.query.trim().length > 0 ||
    (!hideDifficultyFilter && filters.difficulty !== 'All') ||
    filters.domain !== 'All' ||
    (!hideModeFilter && filters.mode !== 'All') ||
    filters.bookmarkedOnly ||
    filters.sortBy !== 'id';

  const difficultyOptions: Array<'All' | DifficultyLevel> = [
    'All',
    'Hard',
    'Medium',
  ];
  const modeOptions: Array<'All' | ChallengeMode> = [
    'All',
    'Software',
    'Hardware + Software',
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Search Input */}
        <div className="lg:col-span-5">
          <label
            htmlFor="challenge-search"
            className="mb-1.5 block text-xs font-medium text-[#A1A1AA]"
          >
            Search by ID, title, domain, problem, build, or demonstration
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
            />
            <input
              id="challenge-search"
              type="search"
              value={filters.query}
              onChange={(e) => {
                const value = e.target.value;
                onUpdateFilters((prev) => ({ ...prev, query: value }));
              }}
              placeholder="e.g. KernelForge, PS-05, coolant, satellite..."
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#050507] py-2 pr-3 pl-10 text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/60 focus:border-[#8B5CF6]"
            />
          </div>
        </div>

        {/* Domain Select */}
        <div className="lg:col-span-4">
          <label
            htmlFor="domain-select"
            className="mb-1.5 block text-xs font-medium text-[#A1A1AA]"
          >
            Domain
          </label>
          <select
            id="domain-select"
            value={filters.domain}
            onChange={(e) => {
              const value = e.target.value;
              onUpdateFilters((prev) => ({ ...prev, domain: value }));
            }}
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#050507] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#8B5CF6]"
          >
            <option value="All">All domains ({domains.length})</option>
            {domains.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Select */}
        <div className="lg:col-span-3">
          <label
            htmlFor="sort-select"
            className="mb-1.5 block text-xs font-medium text-[#A1A1AA]"
          >
            Sort order
          </label>
          <select
            id="sort-select"
            value={filters.sortBy}
            onChange={(e) => {
              const v = e.target.value;
              const value: SortOrder =
                v === 'title' ? 'title' : v === 'difficulty' ? 'difficulty' : 'id';
              onUpdateFilters((prev) => ({ ...prev, sortBy: value }));
            }}
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#050507] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#8B5CF6]"
          >
            <option value="id">PS ID (PS-01 to PS-30)</option>
            <option value="difficulty">Difficulty (Hard first)</option>
            <option value="title">Title (A to Z)</option>
          </select>
        </div>
      </div>

      {/* Segmented Filter Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          {!hideDifficultyFilter && (
            <div
              role="group"
              aria-label="Filter by difficulty"
              className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#050507] p-1"
            >
              {difficultyOptions.map((diff) => {
                const active = filters.difficulty === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onUpdateFilters((prev) => ({ ...prev, difficulty: diff }))
                    }
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? diff === 'Hard'
                          ? 'bg-[#FF244F] text-[#FFFFFF]'
                          : 'bg-[#8B5CF6] text-[#FFFFFF]'
                        : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {diff === 'All' ? 'All levels' : diff}
                  </button>
                );
              })}
            </div>
          )}

          {!hideModeFilter && (
            <div
              role="group"
              aria-label="Filter by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#050507] p-1"
            >
              {modeOptions.map((mode) => {
                const active = filters.mode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onUpdateFilters((prev) => ({ ...prev, mode }))
                    }
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#8B5CF6] text-[#FFFFFF]'
                        : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {mode === 'All' ? 'All categories' : mode}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            aria-pressed={filters.bookmarkedOnly}
            onClick={() =>
              onUpdateFilters((prev) => ({
                ...prev,
                bookmarkedOnly: !prev.bookmarkedOnly,
              }))
            }
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              filters.bookmarkedOnly
                ? 'border-[#FF244F] bg-[#FF244F]/18 text-[#FFFFFF]'
                : 'border-white/15 bg-[#050507] text-[#A1A1AA] hover:text-[#FFFFFF]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Saved ({bookmarkCount})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <p
            aria-live="polite"
            data-testid="results-count"
            className="font-mono-tech text-xs text-[#A1A1AA]"
          >
            Showing <strong className="text-[#FFFFFF]">{filteredCount}</strong> of{' '}
            {totalCount}
          </p>

          <div
            role="group"
            aria-label="View layout"
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#050507] p-1"
          >
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              onClick={() => onChangeViewMode('grid')}
              className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#8B5CF6] text-[#FFFFFF]'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              onClick={() => onChangeViewMode('list')}
              className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#8B5CF6] text-[#FFFFFF]'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilter}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#050507] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#8B5CF6]/60 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
