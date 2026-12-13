import { Link } from 'react-router-dom';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import { getDatasetStats } from '../utils/portalLogic';
import { AnimatedCounter } from './InteractivePrimitives';

export function StatsStrip() {
  const stats = getDatasetStats(PROBLEM_STATEMENTS);

  const items = [
    {
      value: stats.total,
      label: 'Problem Statements',
      detail: 'PS-01 through PS-30 canonical tracks',
      accent: 'text-[#B794F6]',
      to: '/challenges',
    },
    {
      value: stats.mediumCount,
      label: 'Medium Challenges',
      detail: 'PS-11 through PS-30 software builds',
      accent: 'text-[#8B5CF6]',
      to: '/medium',
    },
    {
      value: stats.hardCount,
      label: 'Hard Challenges',
      detail: 'PS-01 through PS-10 deep engineering',
      accent: 'text-[#FF244F]',
      to: '/hard',
    },
    {
      value: stats.softwareCount,
      label: 'Software / Hardware + Software',
      detail: `${stats.softwareCount} Software · ${stats.hardwareSoftwareCount} Hardware + Software`,
      accent: 'text-[#FFFFFF]',
      customDisplay: `${stats.softwareCount} / ${stats.hardwareSoftwareCount}`,
      to: '/hardware',
    },
  ];

  return (
    <section
      aria-label="Dataset summary statistics"
      className="border-b border-white/10 bg-[#0D0B14]/85"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            data-cursor="VIEW"
            className="group block px-4 py-6 transition-colors hover:bg-white/[0.025] sm:px-6"
          >
            <div className="flex items-baseline gap-2">
              {item.customDisplay ? (
                <span className="font-display text-3xl font-extrabold tabular-nums text-[#FFFFFF] sm:text-4xl">
                  {item.customDisplay}
                </span>
              ) : (
                <span className="font-display text-3xl font-extrabold tabular-nums text-[#FFFFFF] sm:text-4xl">
                  <AnimatedCounter value={item.value} />
                </span>
              )}
            </div>
            <p className={`mt-1 text-sm font-semibold ${item.accent}`}>
              {item.label}
            </p>
            <p className="mt-1 text-xs text-[#A1A1AA] group-hover:text-[#FFFFFF]/80">
              {item.detail}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
