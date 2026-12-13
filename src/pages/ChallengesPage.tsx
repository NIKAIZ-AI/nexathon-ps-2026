import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Download, FileText } from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import {
  DEFAULT_FILTERS,
  filterProblemStatements,
  getDatasetStats,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
  type ChallengeFilters,
} from '../utils/portalLogic';
import { FilterBar } from '../components/FilterBar';
import { ChallengeCard } from '../components/ChallengeCard';
import { downloadOfficialPdf } from '../services/DownloadService';

interface ChallengesPageProps {
  bookmarks: readonly string[];
  onToggleBookmark: (id: string) => void;
  compareIds: readonly string[];
  onToggleCompare: (id: string) => void;
}

export function ChallengesPage({
  bookmarks,
  onToggleBookmark,
  compareIds,
  onToggleCompare,
}: ChallengesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const stats = useMemo(() => getDatasetStats(PROBLEM_STATEMENTS), []);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [pdfError, setPdfError] = useState<string | null>(null);

  const [filters, setFilters] = useState<ChallengeFilters>(() =>
    parseFiltersFromSearch(searchParams.toString(), stats.domains),
  );
  const lastSearchRef = useRef<string>(searchParams.toString());

  const searchKey = searchParams.toString();
  useEffect(() => {
    if (searchKey === lastSearchRef.current) return;
    lastSearchRef.current = searchKey;
    const parsed = parseFiltersFromSearch(searchKey, stats.domains);
    setFilters(parsed);
  }, [searchKey, stats.domains]);

  useEffect(() => {
    const targetQs = serializeFiltersToSearch(filters);
    const nextStr = targetQs ? targetQs.slice(1) : '';
    if (nextStr !== lastSearchRef.current) {
      lastSearchRef.current = nextStr;
      setSearchParams(
        nextStr ? new URLSearchParams(nextStr) : new URLSearchParams(),
        { replace: true },
      );
    }
  }, [filters, setSearchParams]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const filteredStatements = useMemo(
    () => filterProblemStatements(PROBLEM_STATEMENTS, filters, bookmarks),
    [filters, bookmarks],
  );

  const handleDownloadBooklet = () => {
    setPdfError(null);
    const res = downloadOfficialPdf();
    if (!res.ok) {
      setPdfError(res.error ?? 'PDF download failed.');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
            Challenge Explorer · PS-01 to PS-30
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            All Problem Statements
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
            Search across full problem descriptions, technical build
            requirements, and demonstrations. Compare up to 3 challenges or
            bookmark targets for quick access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start">
          {compareIds.length > 0 && (
            <Link
              to="/saved#compare"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B5CF6]/60 bg-[#8B5CF6]/18 px-4 py-2 text-sm font-semibold text-[#FFFFFF]"
            >
              <span>Compare ({compareIds.length}/3)</span>
            </Link>
          )}
          <Link
            to="/pdf-library"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
          >
            <FileText className="h-4 w-4 text-[#B794F6]" />
            <span>PDF Viewer</span>
          </Link>
          <button
            type="button"
            onClick={handleDownloadBooklet}
            className="btn-primary-sweep inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-[#FFFFFF]"
          >
            <Download className="h-4 w-4" />
            <span>Download Official PDF</span>
          </button>
        </div>
      </div>

      {pdfError && (
        <p role="alert" className="mb-4 text-sm text-[#FF244F]">
          {pdfError}
        </p>
      )}

      <FilterBar
        filters={filters}
        domains={stats.domains}
        totalCount={stats.total}
        filteredCount={filteredStatements.length}
        bookmarkCount={bookmarks.length}
        viewMode={viewMode}
        onUpdateFilters={setFilters}
        onChangeViewMode={setViewMode}
        onReset={handleReset}
      />

      {filteredStatements.length === 0 ? (
        <div
          data-testid="empty-results"
          className="mt-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-10 text-center"
        >
          <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
            No matching problem statements
          </h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Adjust your search query or clear active difficulty, domain,
            category, or saved filters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-xl border border-[#8B5CF6]/60 bg-[#8B5CF6]/18 px-5 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#8B5CF6]/28"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div
          data-testid="challenges-list"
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
