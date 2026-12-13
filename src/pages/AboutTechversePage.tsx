import { lazy, Suspense, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, FileText, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { getDatasetStats } from '../utils/portalLogic';
import { ErrorBoundary } from '../components/ErrorBoundary';

const Challenge3DScene = lazy(() => import('../components/Challenge3DScene'));

export default function AboutTechversePage() {
  const stats = getDatasetStats(PROBLEM_STATEMENTS);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
            Organising Body
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            TECHVERSE BY SOC
          </h1>
          <p className="mt-2 font-display text-lg font-semibold text-[#FF244F]">
            {siteConfig.department}, {siteConfig.institution}, {siteConfig.city}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Techverse by SOC is the student-led technical initiative of the{' '}
            {siteConfig.department} at {siteConfig.institution},{' '}
            {siteConfig.city}, hosting the {siteConfig.eventName}{' '}
            {siteConfig.finaleModeLabel} on {siteConfig.finaleDateLabel} (
            {siteConfig.finaleTimeLabel}).
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
            The {siteConfig.eventName} Problem Statement Bank brings together{' '}
            {stats.total} canonical engineering and software challenges (
            {stats.hardCount} Hard and {stats.mediumCount} Medium;{' '}
            {stats.softwareCount} Software and {stats.hardwareSoftwareCount}{' '}
            Hardware + Software) across {stats.domains.length} technical domains.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/challenges"
              className="btn-primary-sweep inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              <span>Explore 30 Challenges</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/event"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <Calendar className="h-4 w-4 text-[#B794F6]" />
              <span>Event Schedule & Venue</span>
            </Link>
            <Link
              to="/pdf-library"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <FileText className="h-4 w-4 text-[#FF244F]" />
              <span>PDF Library</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ErrorBoundary fallback={null}>
            <Suspense
              fallback={
                <div className="flex h-[260px] items-center justify-center rounded-2xl border border-white/10 bg-[#050507]">
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">
                    Loading Network 3D Visual…
                  </span>
                </div>
              }
            >
              <Challenge3DScene
                variant="network"
                accent="violet"
                heightClass="h-[260px] sm:h-[320px]"
                caption="Techverse by SOC · School of Computers, IPS Academy"
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>

      {/* Institutional Details */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <p className="font-mono-tech text-xs text-[#B794F6] uppercase">
            Institution
          </p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#FFFFFF]">
            {siteConfig.department}
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            {siteConfig.institution}, {siteConfig.city}
          </p>
          <a
            href={siteConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B794F6] hover:underline"
          >
            <MapPin className="h-3.5 w-3.5 text-[#FF244F]" />
            <span>View Campus Location</span>
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <p className="font-mono-tech text-xs text-[#8B5CF6] uppercase">
            Challenge Composition
          </p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#FFFFFF]">
            {stats.total} Canonical Tracks
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            {stats.hardCount} Hard (PS-01 to PS-10) · {stats.mediumCount} Medium
            (PS-11 to PS-30)
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {stats.softwareCount} Software · {stats.hardwareSoftwareCount}{' '}
            Hardware + Software
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <p className="font-mono-tech text-xs text-[#FF244F] uppercase">
            Grand Finale Focus
          </p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#FFFFFF]">
            Measurable Engineering
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Working proofs of concept, miniature prototypes, and validated
            simulations evaluated against defined baselines.
          </p>
        </div>
      </div>
    </main>
  );
}
