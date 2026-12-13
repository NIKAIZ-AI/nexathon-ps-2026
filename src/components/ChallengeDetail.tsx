import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  Download,
  Printer,
  Share2,
} from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { getRelatedChallenges, toDomainSlug } from '../utils/portalLogic';
import {
  copyTextToClipboard,
  downloadChallengePdf,
  formatStatementAsText,
} from '../services/DownloadService';
import { ChallengeCard } from './ChallengeCard';
import { ErrorBoundary } from './ErrorBoundary';

const Challenge3DScene = lazy(() => import('./Challenge3DScene'));

interface ChallengeDetailProps {
  bookmarks: readonly string[];
  onToggleBookmark: (id: string) => void;
}

export default function ChallengeDetail({
  bookmarks,
  onToggleBookmark,
}: ChallengeDetailProps) {
  const { id } = useParams<{ id: string }>();
  const [copiedStatement, setCopiedStatement] = useState(false);
  const [sharedLink, setSharedLink] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const normalizedId = (id ?? '').toUpperCase();
  const index = PROBLEM_STATEMENTS.findIndex((item) => item.id === normalizedId);
  const statement = index >= 0 ? PROBLEM_STATEMENTS[index] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    setCopiedStatement(false);
    setSharedLink(false);
    setPdfError(null);
  }, [normalizedId]);

  if (!statement) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <p className="font-mono-tech text-xs text-[#FF244F]">404 · Not Found</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#FFFFFF]">
          Problem statement "{id}" not found
        </h1>
        <p className="mt-3 text-sm text-[#A1A1AA]">
          Valid identifiers range from PS-01 through PS-30.
        </p>
        <Link
          to="/challenges"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B5CF6]/55 bg-[#8B5CF6]/18 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Challenges</span>
        </Link>
      </main>
    );
  }

  const prevStatement = index > 0 ? PROBLEM_STATEMENTS[index - 1] : null;
  const nextStatement =
    index < PROBLEM_STATEMENTS.length - 1 ? PROBLEM_STATEMENTS[index + 1] : null;
  const related = getRelatedChallenges(PROBLEM_STATEMENTS, statement, 3);
  const isBookmarked = bookmarks.includes(statement.id);
  const isHard = statement.difficulty === 'Hard';

  const handleCopyStatement = async () => {
    const ok = await copyTextToClipboard(formatStatementAsText(statement));
    if (ok) {
      setCopiedStatement(true);
      window.setTimeout(() => setCopiedStatement(false), 2200);
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const title = `${statement.id}: ${statement.title} · NEXATHON 2026`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url: shareUrl });
        setSharedLink(true);
        window.setTimeout(() => setSharedLink(false), 2200);
        return;
      }
    } catch {
      // Fall back to clipboard copy
    }
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setSharedLink(true);
      window.setTimeout(() => setSharedLink(false), 2200);
    }
  };

  const handleDownloadPdf = () => {
    setPdfError(null);
    const result = downloadChallengePdf(statement);
    if (!result.ok) {
      setPdfError(result.error ?? 'Failed to download challenge PDF.');
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="no-print mb-6 flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]"
      >
        <Link to="/" className="hover:text-[#FFFFFF]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/challenges" className="hover:text-[#FFFFFF]">
          All Problem Statements
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          to={`/domains/${toDomainSlug(statement.domain)}`}
          className="hover:text-[#FFFFFF]"
        >
          {statement.domain}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-mono-tech font-semibold text-[#FFFFFF]">
          {statement.id}
        </span>
      </nav>

      {/* Main Detail Card + Tailored 3D Hero */}
      <article className="print-surface rounded-2xl border border-white/10 bg-[#0D0B14] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="rounded-lg border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#B794F6]">
                {statement.id}
              </span>
              <span
                className={`rounded-lg border px-2.5 py-1 font-mono-tech text-xs font-semibold ${
                  isHard
                    ? 'border-[#FF244F]/50 bg-[#FF244F]/15 text-[#FF244F]'
                    : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#B794F6]'
                }`}
              >
                {statement.difficulty}
              </span>
              <span className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 font-mono-tech text-xs text-[#FFFFFF]">
                {statement.mode}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
              {statement.title}
            </h1>
            <p className="print-muted mt-2 text-sm font-medium text-[#A1A1AA] sm:text-base">
              Domain:{' '}
              <Link
                to={`/domains/${toDomainSlug(statement.domain)}`}
                className="text-[#B794F6] hover:underline"
              >
                {statement.domain}
              </Link>
            </p>

            {/* Action Toolbar */}
            <div className="no-print mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="btn-primary-sweep inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
              >
                <Download className="h-4 w-4" />
                <span>Download Individual PS</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(statement.id)}
                aria-pressed={isBookmarked}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  isBookmarked
                    ? 'border-[#FF244F] bg-[#FF244F]/18 text-[#FFFFFF]'
                    : 'border-white/15 bg-[#050507] text-[#FFFFFF] hover:border-[#8B5CF6]/60'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isBookmarked ? 'fill-current text-[#FF244F]' : ''}`}
                />
                <span>{isBookmarked ? 'Saved Challenge' : 'Save Challenge'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyStatement}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#8B5CF6]/60"
              >
                {copiedStatement ? (
                  <>
                    <Check className="h-4 w-4 text-[#B794F6]" />
                    <span>Statement Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A1A1AA]" />
                    <span>Copy Problem Statement</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#8B5CF6]/60"
              >
                {sharedLink ? (
                  <>
                    <Check className="h-4 w-4 text-[#B794F6]" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-[#A1A1AA]" />
                    <span>Share Challenge</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-3.5 py-2 text-xs font-semibold text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/60 hover:text-[#FFFFFF]"
              >
                <Printer className="h-4 w-4" />
                <span>Print</span>
              </button>
            </div>

            {pdfError && (
              <p role="alert" className="mt-3 text-sm text-[#FF244F]">
                {pdfError}
              </p>
            )}
          </div>

          {/* Dedicated Domain/Challenge Interactive 3D Hero Scene */}
          <div className="no-print lg:col-span-5">
            <ErrorBoundary
              fallback={
                <div className="rounded-2xl border border-white/10 bg-[#050507] p-6 text-center text-xs text-[#A1A1AA]">
                  Interactive 3D view unavailable.
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-[260px] items-center justify-center rounded-2xl border border-white/10 bg-[#050507] sm:h-[300px]">
                    <span className="font-mono-tech text-xs text-[#A1A1AA]">
                      Loading 3D Model…
                    </span>
                  </div>
                }
              >
                <Challenge3DScene
                  psId={statement.id}
                  domain={statement.domain}
                  accent={isHard ? 'crimson' : 'violet'}
                  heightClass="h-[260px] sm:h-[300px]"
                  caption={`${statement.id} · ${statement.title} 3D Concept`}
                />
              </Suspense>
            </ErrorBoundary>
          </div>
        </div>

        {/* Canonical Verbatim Specification Fields */}
        <div className="mt-8 space-y-8">
          <section>
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-[#B794F6] uppercase">
              The problem
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#FFFFFF]">
              {statement.problem}
            </p>
          </section>

          <section className="border-t border-white/10 pt-6">
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-[#8B5CF6] uppercase">
              What to build
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#FFFFFF]">
              {statement.whatToBuild}
            </p>
          </section>

          <section className="border-t border-white/10 pt-6">
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-[#FF244F] uppercase">
              Expected demonstration
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#FFFFFF]">
              {statement.expectedDemo}
            </p>
          </section>
        </div>
      </article>

      {/* Previous / Back / Next Navigation */}
      <nav
        aria-label="Adjacent problem statements"
        className="no-print mt-8 grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {prevStatement ? (
          <Link
            to={`/challenges/${prevStatement.id}`}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0D0B14] p-4 transition-colors hover:border-[#8B5CF6]/60"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#B794F6]" />
            <div className="min-w-0">
              <p className="font-mono-tech text-xs text-[#A1A1AA]">
                Previous Challenge · {prevStatement.id}
              </p>
              <p className="truncate font-display text-base font-semibold text-[#FFFFFF]">
                {prevStatement.title}
              </p>
            </div>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}

        <Link
          to="/challenges"
          className="flex items-center justify-center rounded-2xl border border-white/10 bg-[#0D0B14] p-4 text-center text-sm font-semibold text-[#B794F6] transition-colors hover:border-[#8B5CF6]/60 hover:text-[#FFFFFF]"
        >
          Back to All Challenges
        </Link>

        {nextStatement ? (
          <Link
            to={`/challenges/${nextStatement.id}`}
            className="flex items-center justify-end gap-3 rounded-2xl border border-white/10 bg-[#0D0B14] p-4 text-right transition-colors hover:border-[#8B5CF6]/60"
          >
            <div className="min-w-0">
              <p className="font-mono-tech text-xs text-[#A1A1AA]">
                Next Challenge · {nextStatement.id}
              </p>
              <p className="truncate font-display text-base font-semibold text-[#FFFFFF]">
                {nextStatement.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#B794F6]" />
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
      </nav>

      {/* Related Challenges */}
      <section className="no-print mt-14">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
            Related Challenges
          </h2>
          <Link
            to="/challenges"
            className="text-sm font-semibold text-[#B794F6] hover:underline"
          >
            View all 30
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {related.map((rel) => (
            <ChallengeCard
              key={rel.id}
              statement={rel}
              isBookmarked={bookmarks.includes(rel.id)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
