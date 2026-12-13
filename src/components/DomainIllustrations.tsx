import type { IllustrationKey } from '../data/problemStatements';

interface MonogramProps {
  className?: string;
}

export function NexathonMonogram({ className = 'w-8 h-8' }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        fill="#0D0B14"
        stroke="#8B5CF6"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <path
        d="M17 47V17H24.5L39.5 37.5V17H47V47H39.5L24.5 26.5V47H17Z"
        fill="#FFFFFF"
      />
      <path
        d="M24.5 17L39.5 37.5V47L24.5 26.5V17Z"
        fill="url(#nexathonMonogramGrad)"
      />
      <path
        d="M14 51.5H50"
        stroke="#FF244F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="nexathonMonogramGrad"
          x1="24"
          y1="17"
          x2="40"
          y2="47"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8B5CF6" />
          <stop offset="0.55" stopColor="#B794F6" />
          <stop offset="1" stopColor="#FF244F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface DomainIllustrationProps {
  kind: IllustrationKey;
  className?: string;
}

export function DomainIllustration({
  kind,
  className = 'w-12 h-12',
}: DomainIllustrationProps) {
  switch (kind) {
    case 'satellite':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="30" stroke="#8B5CF6" strokeOpacity="0.26" strokeDasharray="3 4" />
          <rect x="33" y="31" width="14" height="18" rx="2" transform="rotate(-35 40 40)" fill="#151226" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="13" y="25" width="16" height="8" rx="1" transform="rotate(-35 21 29)" fill="#8B5CF6" fillOpacity="0.28" stroke="#B794F6" strokeWidth="1.3" />
          <rect x="51" y="47" width="16" height="8" rx="1" transform="rotate(-35 59 51)" fill="#8B5CF6" fillOpacity="0.28" stroke="#B794F6" strokeWidth="1.3" />
          <path d="M46 34L54 26M52 22C55.5 22 58 24.5 58 28" stroke="#FF244F" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="57" cy="23" r="1.8" fill="#FF244F" />
        </svg>
      );
    case 'thermalFins':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="54" width="52" height="8" rx="2" fill="#151226" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M20 54V22M28 54V18M36 54V22M44 54V16M52 54V22M60 54V26" stroke="#8B5CF6" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 14C26 11 30 11 32 14M40 11C42 8 46 8 48 11" stroke="#FF244F" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 58H62" stroke="#B794F6" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      );
    case 'solarPanel':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="58" cy="20" r="7" fill="#FF244F" fillOpacity="0.22" stroke="#FF244F" strokeWidth="1.5" />
          <path d="M58 9V11M58 29V31M47 20H49M67 20H69" stroke="#FF244F" strokeWidth="1.4" strokeLinecap="round" />
          <polygon points="14,54 26,30 62,30 50,54" fill="#151226" stroke="#8B5CF6" strokeWidth="1.5" />
          <path d="M22 42H54M38 30L30 54M50 30L42 54" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M36 54V64M26 64H46" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'chip':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="24" y="24" width="32" height="32" rx="4" fill="#151226" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="32" y="32" width="16" height="16" rx="2" fill="#8B5CF6" fillOpacity="0.3" stroke="#B794F6" strokeWidth="1.4" />
          <path d="M32 14V24M40 14V24M48 14V24M32 56V66M40 56V66M48 56V66M14 32H24M14 40H24M14 48H24M56 32H66M56 40H66M56 48H66" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="40" cy="40" r="2.5" fill="#FF244F" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M24 48H56C61.5 48 66 43.5 66 38C66 32.9 62.2 28.7 57.2 28.1C55.4 21.1 49.1 16 41.5 16C32.5 16 25.3 23.2 25.3 32.2C25.3 32.6 25.3 33 25.4 33.4C20.1 34.1 16 38.6 16 44C16 46.2 19.6 48 24 48Z" fill="#151226" stroke="#8B5CF6" strokeWidth="1.6" />
          <rect x="24" y="56" width="12" height="8" rx="1.5" stroke="#FFFFFF" strokeWidth="1.3" />
          <rect x="44" y="56" width="12" height="8" rx="1.5" stroke="#FF244F" strokeWidth="1.3" />
          <path d="M30 48V56M50 48V56" stroke="#A1A1AA" strokeWidth="1.3" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M20 58C20 34 36 18 60 18C60 42 44 58 20 58Z" fill="#151226" stroke="#8B5CF6" strokeWidth="1.6" />
          <path d="M18 62L52 26" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M32 46H44M38 38V28" stroke="#FF244F" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'medicalWaveform':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="18" width="56" height="44" rx="6" fill="#151226" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M16 42H26L31 28L38 54L44 33L49 42H64" stroke="#FF244F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 26H32" stroke="#8B5CF6" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'map':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <polygon points="14,22 32,16 48,22 66,16 66,58 48,64 32,58 14,64" fill="#151226" stroke="#8B5CF6" strokeWidth="1.5" />
          <path d="M32 16V58M48 22V64" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.3" />
          <circle cx="48" cy="36" r="5" fill="#FF244F" fillOpacity="0.25" stroke="#FF244F" strokeWidth="1.5" />
          <circle cx="48" cy="36" r="1.8" fill="#FF244F" />
        </svg>
      );
    case 'roadGrid':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M14 28H66M14 52H66M28 14V66M52 14V66" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="28" cy="28" r="4.5" fill="#0D0B14" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="52" cy="52" r="4.5" fill="#0D0B14" stroke="#FF244F" strokeWidth="1.5" />
          <path d="M28 28H52V52" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );
    case 'shield':
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 14L62 22V39C62 52.5 52.6 62.6 40 66C27.4 62.6 18 52.5 18 39V22L40 14Z" fill="#151226" stroke="#8B5CF6" strokeWidth="1.6" />
          <path d="M31 40L37.5 46.5L50 33" stroke="#FF244F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
