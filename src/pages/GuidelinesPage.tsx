import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Download, ShieldAlert } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { GuidelinesSection } from '../components/GuidelinesSection';
import { downloadOfficialPdf } from '../services/DownloadService';

const EXPANDABLE_BOUNDARIES = [
  {
    title: 'Thermal, Low-Voltage & Hardware Prototyping Boundaries',
    body: 'Use safe low-temperature equipment or validated thermal simulations for AquaZero (PS-01), protected low-voltage induction/resonant modules with zero exposed high voltage or high-power beams for SolarLink (PS-03), and non-hazardous composite or phase-change blocks for ThermoShield (PS-04).',
  },
  {
    title: 'Chemical Engineering & Gas Storage Prohibitions',
    body: 'For HydroGenesis (PS-07), any physical electrolysis requires qualified supervision and approved equipment; do not collect or store gases at the event. For CarbonInk (PS-08), use safe surrogate particles and commercially pretreated pigment; do not process exhaust, hazardous dust, or unknown pollutants onsite.',
  },
  {
    title: 'Autonomous Vehicles & Field Testing Rules',
    body: 'For AutoPilot X (PS-09), perform controlled scenarios using a miniature vehicle or simulation with virtual IoT sensors. No public-road autonomous testing is permitted.',
  },
  {
    title: 'Authorised Data, Baselines & Limitations',
    body: 'Across all 30 challenges, use synthetic, fictional, or authorised datasets (especially for MediBalance PS-19, MediTrace PS-20, AccessGuard PS-25, PolicyEngine PS-30). Always benchmark against a simple baseline and candidly report assumptions and limitations.',
  },
];

export default function GuidelinesPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <section className="border-b border-white/10 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono-tech text-xs tracking-widest text-[#FF244F] uppercase">
            Participant Edition · Page 1 Rules
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#FFFFFF] sm:text-5xl">
            Participation & Safety Guidelines
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
            All rules published in the official NEXATHON 2026 Problem Statement
            Bank by {siteConfig.organiser}, {siteConfig.venueFull}.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => downloadOfficialPdf()}
              className="btn-primary-sweep inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              <Download className="h-4 w-4" />
              <span>Download Official PDF</span>
            </button>
            <Link
              to="/pdf-library"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-[#0D0B14] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
            >
              View Page 1 in PDF Library
            </Link>
          </div>
        </div>
      </section>

      <GuidelinesSection />

      {/* Expandable Safety & Compliance Section */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-[#FF244F]" />
          <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
            Track-Specific Safety & Demonstration Boundaries
          </h2>
        </div>

        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0D0B14]">
          {EXPANDABLE_BOUNDARIES.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.title}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#FFFFFF] hover:bg-white/[0.03] sm:text-base"
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B794F6] transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {open && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.body}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
