export interface SiteConfig {
  eventName: string;
  portalSubtitle: string;
  tagline: string;
  heroSubheadline: string;
  organiser: string;
  department: string;
  institution: string;
  city: string;
  venueFull: string;
  googleMapsUrl: string;
  finaleDateLabel: string;
  finaleTimeLabel: string;
  finaleModeLabel: string;
  finaleStartIso: string;
  finaleEndIso: string;
  officialPdfPath: string;
  fullBookletFilename: string;
  officialEditionLabel: string;
  officialPageCount: number;
  submissionRule: string;
  evaluationRule: string;
  safetyRule: string;
  challengeDirectoryNote: string;
  originalUnstopListingUrl: string | null;
}

export const siteConfig: SiteConfig = {
  eventName: 'NEXATHON 2026',
  portalSubtitle: 'Official Problem Statement Bank',
  tagline: 'ENTER THE NEXT DIMENSION OF INNOVATION.',
  heroSubheadline: '30 Challenges. Endless Possibilities.',
  organiser: 'Techverse by SOC',
  department: 'School of Computers',
  institution: 'IPS Academy',
  city: 'Indore',
  venueFull: 'School of Computers, IPS Academy, Indore',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=School+of+Computers+IPS+Academy+Indore',
  finaleDateLabel: '24 December 2026',
  finaleTimeLabel: '8:30 AM to 5:00 PM IST',
  finaleModeLabel: 'Offline Grand Finale',
  finaleStartIso: '2026-12-24T08:30:00+05:30',
  finaleEndIso: '2026-12-24T17:00:00+05:30',
  officialPdfPath:
    '/assets/aistudio/Nexathon_2026_Revised_Problem_Statements_4922c440.pdf',
  fullBookletFilename: 'Nexathon_2026_Revised_Problem_Statements.pdf',
  officialEditionLabel: 'PARTICIPANT EDITION',
  officialPageCount: 16,
  challengeDirectoryNote:
    'Challenge directory: PS-01 to PS-10: Hard; PS-11 to PS-30: Medium. 24 software challenges and 6 integrated hardware + software challenges.',
  submissionRule:
    'Present a focused working proof of concept, miniature prototype or validated simulation as appropriate. Explain the technical choices, test results and limitations.',
  evaluationRule:
    'Compare against a simple baseline; report measurable outcomes. Use synthetic or authorised data and safe, controlled experiments.',
  safetyRule:
    'No hazardous chemical processing, high-voltage equipment, gas storage or public-road autonomous testing. Use approved substitutes and supervised demonstrations where applicable.',
  originalUnstopListingUrl:
    'https://unstop.com/o/WBzROqj?lb=useryS5J&utm_medium=Share&utm_source=WhatsApp&utm_campaign=Mohamriz2693',
};

export interface RubricCriterion {
  criterion: string;
  weight: number;
  summary: string;
}

export const SUGGESTED_RUBRIC: readonly RubricCriterion[] = [
  {
    criterion: 'Technical implementation',
    weight: 30,
    summary:
      'Architecture quality, algorithmic or engineering rigour, correctness, and clean execution.',
  },
  {
    criterion: 'Innovation and originality',
    weight: 25,
    summary:
      'Originality of approach, thoughtful technical trade-offs, and problem-specific engineering insight.',
  },
  {
    criterion: 'Working prototype and functionality',
    weight: 20,
    summary:
      'Live verifiable behaviour, reproducible experiments, and baseline comparison beyond a static interface.',
  },
  {
    criterion: 'Feasibility and scalability',
    weight: 15,
    summary:
      'Practical engineering constraints, safety compliance, resource awareness, and clear assumptions.',
  },
  {
    criterion: 'Presentation and explanation',
    weight: 10,
    summary:
      'Clarity of demonstration, measurable outcomes, and candid explanation of limitations.',
  },
];
