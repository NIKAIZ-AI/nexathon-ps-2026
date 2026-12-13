import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  getIllustrationForDomain,
  PROBLEM_STATEMENTS,
  type IllustrationKey,
} from '../data/problemStatements';
import { toDomainSlug } from '../utils/portalLogic';
import { DomainIllustration } from './DomainIllustrations';
import { useMotionPreferences } from './MotionPreferences';
import { RevealSection } from './InteractivePrimitives';

interface DomainGroup {
  id: string;
  label: string;
  illustration: IllustrationKey;
  summary: string;
  domains: string[];
}

const DOMAIN_GROUPS: DomainGroup[] = [
  {
    id: 'deep-systems',
    label: 'Systems & Compute',
    illustration: 'chip',
    summary:
      'OS kernels, heterogeneous CPU/GPU/NPU runtimes, and in-memory cloud data engines.',
    domains: [
      'Operating Systems & Systems Programming',
      'High-Performance Computing & Architecture',
      'Cloud Computing & Distributed Databases',
      'Student Innovation & Emerging Technologies',
    ],
  },
  {
    id: 'space-energy',
    label: 'Space & Energy',
    illustration: 'satellite',
    summary:
      'Orbital conjunction tracking, wireless solar transfer, thermal systems, and clean energy.',
    domains: [
      'Space Technology & Aerospace',
      'Sustainable Computing & Thermal Engineering',
      'Renewable Energy & Wireless Power',
      'Material Science & Sustainable Construction',
      'Chemical Engineering & Clean Energy',
      'Chemical Engineering & Circular Economy',
      'Energy Conservation',
    ],
  },
  {
    id: 'cities-mobility',
    label: 'Cities, Mobility & Disaster',
    illustration: 'roadGrid',
    summary:
      'Autonomous architectures, traffic coordination, evacuation routing, and emergency dispatch.',
    domains: [
      'Autonomous Vehicles, Robotics & IoT',
      'Disaster Management',
      'Smart Cities & Urban Resilience',
    ],
  },
  {
    id: 'agri-geo',
    label: 'Agri & Geospatial',
    illustration: 'leaf',
    summary:
      'Resource optimisation, spoilage-aware logistics, crop diagnostics, and land-boundary reconciliation.',
    domains: [
      'Agriculture & Food Security',
      'Land Management & Geospatial Intelligence',
    ],
  },
  {
    id: 'health-security',
    label: 'Health & Security',
    illustration: 'shield',
    summary:
      'Hospital surge allocation, assistive interfaces, permission auditing, and tamper-evident ledgers.',
    domains: [
      'Healthcare & Assistive Technology',
      'Cybersecurity & Blockchain',
      'Government Technology & Public Systems',
    ],
  },
];

export function DomainExplorer() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [activeGroupId, setActiveGroupId] = useState<string>(DOMAIN_GROUPS[0].id);

  const activeGroup =
    DOMAIN_GROUPS.find((g) => g.id === activeGroupId) ?? DOMAIN_GROUPS[0];

  const matchingStatements = useMemo(
    () =>
      PROBLEM_STATEMENTS.filter((ps) =>
        activeGroup.domains.includes(ps.domain),
      ),
    [activeGroup],
  );

  return (
    <RevealSection
      id="domains"
      className="border-b border-white/10 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#B794F6] uppercase">
              Domain Architecture
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Explore by Technical Domain
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              All 30 challenges across 19 engineering disciplines. Select a track
              or browse the dedicated Domains hub.
            </p>
          </div>
          <Link
            to="/domains"
            data-cursor="EXPLORE"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-white/15 bg-[#0D0B14] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#8B5CF6]/60"
          >
            <span>Explore All Domains</span>
            <ArrowRight className="h-4 w-4 text-[#B794F6]" />
          </Link>
        </div>

        {/* Domain Track Tabs */}
        <div
          data-reveal
          role="tablist"
          aria-label="Technical domain tracks"
          className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-3"
        >
          {DOMAIN_GROUPS.map((group) => {
            const selected = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveGroupId(group.id)}
                className={`relative min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                  selected
                    ? 'border-transparent text-[#FFFFFF]'
                    : 'border-white/10 bg-[#0D0B14]/60 text-[#A1A1AA] hover:border-white/20 hover:bg-[#0D0B14] hover:text-[#FFFFFF]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'domain-tab-bg'}
                    className="absolute inset-0 rounded-xl border border-[#8B5CF6]/55 bg-[#8B5CF6]/18"
                    transition={{ duration: 0.2 }}
                  />
                )}
                <span className="relative z-10">{group.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Domain Panel */}
        <div
          data-reveal
          role="tabpanel"
          aria-label={activeGroup.label}
          className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0B14] p-6 lg:col-span-4">
            <motion.div
              key={activeGroup.id}
              initial={prefersReducedMotion ? false : { opacity: 0.5, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <DomainIllustration
                kind={activeGroup.illustration}
                className="h-16 w-16"
              />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#FFFFFF]">
                {activeGroup.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {activeGroup.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeGroup.domains.map((dom) => (
                  <Link
                    key={dom}
                    to={`/domains/${toDomainSlug(dom)}`}
                    className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1 text-[11px] text-[#A1A1AA] hover:border-[#8B5CF6]/55 hover:text-[#FFFFFF]"
                  >
                    {dom}
                  </Link>
                ))}
              </div>
            </motion.div>
            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-[#A1A1AA]">
              <span className="font-mono-tech text-[#B794F6]">
                {matchingStatements.length} Challenges
              </span>{' '}
              in this group
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            {matchingStatements.map((ps) => (
              <Link
                key={ps.id}
                to={`/challenges/${ps.id}`}
                data-cursor="VIEW"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0B14]/85 p-4 transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#0D0B14]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold text-[#B794F6]">
                      {ps.id}
                    </span>
                    <DomainIllustration
                      kind={getIllustrationForDomain(ps.domain)}
                      className="h-7 w-7 opacity-85"
                    />
                  </div>
                  <h4 className="mt-2 font-display text-lg font-semibold text-[#FFFFFF]">
                    {ps.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    <span
                      className={
                        ps.difficulty === 'Hard'
                          ? 'font-semibold text-[#FF244F]'
                          : 'font-semibold text-[#8B5CF6]'
                      }
                    >
                      {ps.difficulty}
                    </span>{' '}
                    · {ps.mode}
                  </p>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {ps.problem}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
