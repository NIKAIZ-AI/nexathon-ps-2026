import { lazy, Suspense, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Compass, Download, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { Countdown } from './Countdown';
import { ErrorBoundary } from './ErrorBoundary';
import { MagneticPrimaryButton } from './InteractivePrimitives';
import { useMotionPreferences } from './MotionPreferences';
import { downloadOfficialPdf } from '../services/DownloadService';

const HeroScene = lazy(() => import('./HeroScene'));

function SceneLoadingPlaceholder() {
  return (
    <div
      className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#0D0B14]/70 sm:h-[420px] lg:h-[520px]"
      aria-hidden="true"
    >
      <div className="text-center">
        <div className="mx-auto h-14 w-14 rounded-xl border border-[#8B5CF6]/45 bg-[#050507]" />
        <p className="mt-3 font-mono-tech text-xs text-[#A1A1AA]">
          Initialising 3D Portal
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  const navigate = useNavigate();
  const { prefersReducedMotion } = useMotionPreferences();
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleDownload = () => {
    setPdfError(null);
    const result = downloadOfficialPdf();
    if (!result.ok) {
      setPdfError(result.error ?? 'Could not download official PDF.');
    }
  };

  const staggerItem = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden border-b border-white/10 py-6 sm:py-10 lg:min-h-[88vh] lg:py-10">
      {/* Volumetric Purple & Crimson Ambient Lighting */}
      <div
        aria-hidden="true"
        className="nexa-hero-ambient pointer-events-none absolute -top-28 right-0 h-[520px] w-[620px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.42) 0%, rgba(255,36,79,0.16) 52%, transparent 76%)',
        }}
      />
      <div
        aria-hidden="true"
        className="nexa-hero-ambient nexa-hero-ambient--ember pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,36,79,0.32) 0%, rgba(139,92,246,0.12) 55%, transparent 78%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Copy Column */}
        <div className="relative z-10 flex flex-col items-start lg:col-span-7">
          <motion.p
            {...staggerItem(0)}
            className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#B794F6] uppercase sm:text-xs"
          >
            TECHVERSE BY SOC / GRAND FINALE · SCHOOL OF COMPUTERS, IPS ACADEMY, INDORE
          </motion.p>

          <motion.h1
            {...staggerItem(0.06)}
            className="nexa-hero-title mt-2 max-w-3xl font-display text-4xl font-black tracking-tight text-[#FFFFFF] sm:mt-3 sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            NEXATHON 2026
          </motion.h1>

          <motion.p
            {...staggerItem(0.12)}
            className="mt-2 max-w-2xl font-display text-base font-bold tracking-wide text-[#FF244F] sm:mt-3 sm:text-2xl"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.p
            {...staggerItem(0.16)}
            className="mt-1.5 font-mono-tech text-xs font-medium tracking-wide text-[#B794F6] sm:mt-2 sm:text-base"
          >
            {siteConfig.heroSubheadline}
          </motion.p>

          <motion.p
            {...staggerItem(0.2)}
            className="mt-3 max-w-xl text-xs leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-base"
          >
            Official Problem Statement Portal for the Offline Grand Finale
            organised by {siteConfig.organiser}, {siteConfig.venueFull}. Explore
            all 30 engineering and software challenges, interactive domain tracks,
            guidelines, and official PDF specifications.
          </motion.p>

          <motion.div
            {...staggerItem(0.24)}
            className="mt-3.5 flex flex-col gap-1.5 text-xs text-[#FFFFFF]/90 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 sm:text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
              <span>
                {siteConfig.finaleDateLabel} · {siteConfig.finaleTimeLabel}
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#FF244F]" />
              <span>
                {siteConfig.venueFull} ({siteConfig.finaleModeLabel})
              </span>
            </span>
          </motion.div>

          <motion.div {...staggerItem(0.28)} className="mt-4 w-full sm:mt-6 sm:w-auto">
            <Countdown compact />
          </motion.div>

          {/* 3 Primary CTAs */}
          <motion.div
            {...staggerItem(0.32)}
            className="mt-5 flex w-full flex-wrap items-center gap-2.5 sm:mt-6"
          >
            <MagneticPrimaryButton
              type="button"
              onClick={() => navigate('/challenges')}
              data-cursor="EXPLORE"
              className="group w-full px-4 py-2.5 text-xs sm:w-auto sm:text-sm"
            >
              <span>Explore Challenges</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticPrimaryButton>

            <button
              type="button"
              onClick={handleDownload}
              className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors duration-200 hover:border-[#8B5CF6]/70 hover:bg-[#171324] active:scale-[0.98] sm:w-auto sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0 text-[#8B5CF6] transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download Problem Statements</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/domains')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2.5 text-xs font-semibold text-[#A1A1AA] transition-colors duration-200 hover:border-[#B794F6]/60 hover:text-[#FFFFFF] sm:w-auto sm:text-sm"
            >
              <Compass className="h-4 w-4 shrink-0 text-[#FF244F]" />
              <span>Explore Domains</span>
            </button>
          </motion.div>

          {pdfError && (
            <p role="alert" className="mt-3 text-sm text-[#FF244F]">
              {pdfError}
            </p>
          )}
        </div>

        {/* Right 3D Canvas Column */}
        <motion.div {...staggerItem(0.15)} className="relative z-10 lg:col-span-5" data-cursor="EXPLORE">
          <ErrorBoundary
            fallback={
              <div className="rounded-2xl border border-white/10 bg-[#0D0B14] p-6 text-center text-sm text-[#A1A1AA]">
                3D viewport unavailable. All challenge specifications remain accessible.
              </div>
            }
          >
            <Suspense fallback={<SceneLoadingPlaceholder />}>
              <HeroScene />
            </Suspense>
          </ErrorBoundary>
        </motion.div>
      </div>
    </section>
  );
}
