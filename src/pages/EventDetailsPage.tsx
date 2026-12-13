import { lazy, Suspense, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Users,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Countdown } from '../components/Countdown';
import { ErrorBoundary } from '../components/ErrorBoundary';

const Challenge3DScene = lazy(() => import('../components/Challenge3DScene'));

export default function EventDetailsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
            Official Event Brief · {siteConfig.finaleModeLabel}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            {siteConfig.eventName} Grand Finale
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            Organised by <strong className="text-[#FFFFFF]">{siteConfig.organiser}</strong>,{' '}
            {siteConfig.venueFull}. All 30 engineering and software challenges
            will be demonstrated onsite during the Grand Finale window.
          </p>

          <div className="mt-6">
            <Countdown />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-sweep inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Venue on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/challenges"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <span>Explore All 30 Challenges</span>
              <ArrowRight className="h-4 w-4 text-[#B794F6]" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ErrorBoundary fallback={null}>
            <Suspense
              fallback={
                <div className="flex h-[260px] items-center justify-center rounded-2xl border border-white/10 bg-[#050507]">
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">
                    Loading 3D Clock Emblem…
                  </span>
                </div>
              }
            >
              <Challenge3DScene
                variant="calendar"
                accent="violet"
                heightClass="h-[260px] sm:h-[310px]"
                caption="24 December 2026 · 8:30 AM – 5:00 PM IST"
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>

      {/* Verified Event Fact Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <Calendar className="h-5 w-5 text-[#8B5CF6]" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#FFFFFF]">
            Event Date
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#B794F6]">
            {siteConfig.finaleDateLabel}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            Single-day Offline Grand Finale
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <Clock className="h-5 w-5 text-[#FF244F]" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#FFFFFF]">
            Schedule Window
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#FFFFFF]">
            {siteConfig.finaleTimeLabel}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">Indian Standard Time (UTC+05:30)</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <MapPin className="h-5 w-5 text-[#8B5CF6]" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#FFFFFF]">
            Venue
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#FFFFFF]">
            {siteConfig.department}, {siteConfig.institution}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">{siteConfig.city}, India</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
          <Users className="h-5 w-5 text-[#FF244F]" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#FFFFFF]">
            Organiser
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#FFFFFF]">
            {siteConfig.organiser}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {siteConfig.department}, {siteConfig.institution}
          </p>
        </div>
      </div>

      {/* Scope Note */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D0B14] p-6">
        <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
          Official Challenge Bank Breakdown
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {siteConfig.challengeDirectoryNote}
        </p>
        {siteConfig.originalUnstopListingUrl && (
          <a
            href={siteConfig.originalUnstopListingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B794F6] hover:underline"
          >
            <span>View Official Event Listing (Unstop)</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </main>
  );
}
