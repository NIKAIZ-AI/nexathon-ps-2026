import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { siteConfig } from '../config/siteConfig';
import { Hero } from '../components/Hero';
import { StatsStrip } from '../components/StatsStrip';
import { ChallengeCard } from '../components/ChallengeCard';
import { DomainExplorer } from '../components/DomainExplorer';
import { GuidelinesSection } from '../components/GuidelinesSection';
import { FAQ } from '../components/FAQ';
import { RevealSection } from '../components/InteractivePrimitives';
import { ClosingTilesSphereSection } from '../components/ui/closing-tiles-sphere';

interface HomePageProps {
  bookmarks: readonly string[];
  onToggleBookmark: (id: string) => void;
}

export function HomePage({ bookmarks, onToggleBookmark }: HomePageProps) {
  const featuredHard = PROBLEM_STATEMENTS.filter(
    (item) => item.difficulty === 'Hard',
  ).slice(0, 6);

  return (
    <main>
      <ClosingTilesSphereSection />
      <Hero />
      <StatsStrip />

      {/* Featured Hard Challenges */}
      <RevealSection className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs tracking-widest text-[#FF244F] uppercase">
                Featured Hard Track (Showing 6 of 10)
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
                Hard Engineering Challenges
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Deep systems, thermal, aerospace, chemical, and autonomous
                problem statements (PS-01 to PS-10).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/hard"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#FF244F]/60"
              >
                <span>View All 10 Hard</span>
              </Link>
              <Link
                to="/challenges"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B5CF6]/55 bg-[#8B5CF6]/18 px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8B5CF6]/28"
              >
                <span>View All 30</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredHard.map((statement) => (
              <div key={statement.id} data-reveal className="grid">
                <ChallengeCard
                  statement={statement}
                  isBookmarked={bookmarks.includes(statement.id)}
                  onToggleBookmark={onToggleBookmark}
                />
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <DomainExplorer />

      {/* Event Preview Strip */}
      <RevealSection className="border-b border-white/10 bg-[#0D0B14]/70 py-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
              {siteConfig.finaleModeLabel} · {siteConfig.organiser}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#FFFFFF] sm:text-3xl">
              Grand Finale at School of Computers, IPS Academy
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A1A1AA]">
              <span className="inline-flex items-center gap-2 text-[#FFFFFF]">
                <Calendar className="h-4 w-4 text-[#8B5CF6]" />
                <span>
                  {siteConfig.finaleDateLabel} · {siteConfig.finaleTimeLabel}
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FF244F]" />
                <span>{siteConfig.venueFull}</span>
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/event"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#050507] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              <span>Event Details</span>
              <ArrowRight className="h-4 w-4 text-[#B794F6]" />
            </Link>
            <Link
              to="/pdf-library"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B5CF6]/55 bg-[#8B5CF6]/18 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#8B5CF6]/28"
            >
              <span>Open PDF Library</span>
            </Link>
          </div>
        </div>
      </RevealSection>

      <GuidelinesSection />
      <FAQ />
    </main>
  );
}
