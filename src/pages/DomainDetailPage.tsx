import { lazy, Suspense, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { findDomainBySlug } from '../utils/portalLogic';
import { ChallengeCard } from '../components/ChallengeCard';
import { ErrorBoundary } from '../components/ErrorBoundary';

const Challenge3DScene = lazy(() => import('../components/Challenge3DScene'));

interface DomainDetailPageProps {
  bookmarks: readonly string[];
  onToggleBookmark: (id: string) => void;
}

export default function DomainDetailPage({
  bookmarks,
  onToggleBookmark,
}: DomainDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();

  const domainSummary = useMemo(
    () => (slug ? findDomainBySlug(slug, PROBLEM_STATEMENTS) : null),
    [slug],
  );

  const statements = useMemo(() => {
    if (!domainSummary) return [];
    return PROBLEM_STATEMENTS.filter((ps) => ps.domain === domainSummary.name);
  }, [domainSummary]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!domainSummary) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <p className="font-mono-tech text-xs text-[#FF244F]">404 · Domain Not Found</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#FFFFFF]">
          Technical domain "{slug}" not found
        </h1>
        <Link
          to="/domains"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B5CF6]/55 bg-[#8B5CF6]/18 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Explore Domains</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#A1A1AA]"
      >
        <Link to="/" className="hover:text-[#FFFFFF]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/domains" className="hover:text-[#FFFFFF]">
          Explore Domains
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-[#FFFFFF]">{domainSummary.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
            Domain Track · {domainSummary.total}{' '}
            {domainSummary.total === 1 ? 'Challenge' : 'Challenges'}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            {domainSummary.name}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {domainSummary.hardCount > 0 && (
              <span className="rounded-lg border border-[#FF244F]/50 bg-[#FF244F]/15 px-3 py-1 font-mono-tech font-semibold text-[#FF244F]">
                {domainSummary.hardCount} Hard
              </span>
            )}
            {domainSummary.mediumCount > 0 && (
              <span className="rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-3 py-1 font-mono-tech font-semibold text-[#B794F6]">
                {domainSummary.mediumCount} Medium
              </span>
            )}
            <span className="rounded-lg border border-white/10 bg-[#050507] px-3 py-1 font-mono-tech text-[#A1A1AA]">
              {domainSummary.softwareCount} Software ·{' '}
              {domainSummary.hardwareSoftwareCount} Hardware + Software
            </span>
          </div>
          <div className="mt-6">
            <Link
              to="/domains"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All 19 Domains</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ErrorBoundary fallback={null}>
            <Suspense
              fallback={
                <div className="flex h-[240px] items-center justify-center rounded-2xl border border-white/10 bg-[#050507]">
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">
                    Loading Domain 3D Scene…
                  </span>
                </div>
              }
            >
              <Challenge3DScene
                domain={domainSummary.name}
                accent={domainSummary.hardCount > 0 ? 'crimson' : 'violet'}
                heightClass="h-[240px] sm:h-[270px]"
                caption={domainSummary.name}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
          Challenges in {domainSummary.name}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {statements.map((ps) => (
            <ChallengeCard
              key={ps.id}
              statement={ps}
              isBookmarked={bookmarks.includes(ps.id)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
