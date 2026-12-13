import { Link } from 'react-router-dom';
import { SUGGESTED_RUBRIC, siteConfig } from '../config/siteConfig';
import { RevealSection } from './InteractivePrimitives';

export function GuidelinesSection() {
  const officialPillars = [
    {
      step: '01 · SUBMISSION',
      title: 'Working Proof of Concept',
      body: siteConfig.submissionRule,
    },
    {
      step: '02 · EVALUATION',
      title: 'Baseline & Measurable Outcomes',
      body: siteConfig.evaluationRule,
    },
    {
      step: '03 · SAFETY',
      title: 'Safe, Supervised Substitutes',
      body: siteConfig.safetyRule,
    },
    {
      step: '04 · GRAND FINALE',
      title: 'Offline Demonstration',
      body: `${siteConfig.finaleDateLabel} · ${siteConfig.finaleTimeLabel} at ${siteConfig.venueFull}.`,
    },
  ];

  return (
    <RevealSection className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Official Page 1 Guidelines */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
              Official Participant Guidelines
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Submission, Evaluation & Safety
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {officialPillars.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-[#0D0B14] p-5"
                >
                  <span className="font-mono-tech text-xs font-semibold text-[#FF244F]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D0B14] p-5">
              <p className="max-w-lg text-sm text-[#A1A1AA]">
                {siteConfig.challengeDirectoryNote}
              </p>
              <Link
                to="/guidelines"
                className="inline-flex min-h-[40px] items-center rounded-xl border border-[#8B5CF6]/55 bg-[#8B5CF6]/15 px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#8B5CF6]/25"
              >
                Full Guidelines
              </Link>
            </div>
          </div>

          {/* Suggested Judging Rubric */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs tracking-widest text-[#FF244F] uppercase">
              Official PDF Page 1
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF]">
              Suggested judging rubric / 100 marks
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Score weighting listed in the Participant Edition Problem Statement
              Bank.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#0D0B14] p-5">
              {SUGGESTED_RUBRIC.map((item) => (
                <div
                  key={item.criterion}
                  className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#FFFFFF]">
                      {item.criterion}
                    </h3>
                    <span className="font-mono-tech text-sm font-bold text-[#B794F6]">
                      {item.weight} / 100
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
