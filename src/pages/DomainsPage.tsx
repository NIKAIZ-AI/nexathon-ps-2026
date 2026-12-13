import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { getDomainSummaries } from '../utils/portalLogic';
import { DomainIllustration } from '../components/DomainIllustrations';

export default function DomainsPage() {
  const summaries = useMemo(() => getDomainSummaries(PROBLEM_STATEMENTS), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="pb-8">
        <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
          19 Engineering & Software Disciplines
        </p>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
          Explore Domains
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Every official problem statement grouped by technical domain. Select a
          domain to open its dedicated atmospheric environment and challenge set.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {summaries.map((domain) => (
          <Link
            key={domain.slug}
            to={`/domains/${domain.slug}`}
            data-cursor="EXPLORE"
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0B14] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/60"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <DomainIllustration
                  kind={domain.illustration}
                  className="h-14 w-14 transition-transform duration-200 group-hover:scale-105"
                />
                <span className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#B794F6]">
                  {domain.total}{' '}
                  {domain.total === 1 ? 'Challenge' : 'Challenges'}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-[#FFFFFF]">
                {domain.name}
              </h2>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {domain.hardCount > 0 && (
                  <span className="rounded-md bg-[#FF244F]/18 px-2 py-0.5 font-mono-tech font-semibold text-[#FF244F]">
                    {domain.hardCount} Hard
                  </span>
                )}
                {domain.mediumCount > 0 && (
                  <span className="rounded-md bg-[#8B5CF6]/18 px-2 py-0.5 font-mono-tech font-semibold text-[#B794F6]">
                    {domain.mediumCount} Medium
                  </span>
                )}
                {domain.hardwareSoftwareCount > 0 && (
                  <span className="rounded-md border border-white/10 bg-[#050507] px-2 py-0.5 font-mono-tech text-[#A1A1AA]">
                    Hardware + Software
                  </span>
                )}
              </div>

              <p className="mt-3 font-mono-tech text-xs text-[#A1A1AA]">
                {domain.statementIds.join(' · ')}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-semibold text-[#FFFFFF]">
              <span>Enter Domain Track</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#B794F6] transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
