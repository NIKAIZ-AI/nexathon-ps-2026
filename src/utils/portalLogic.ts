import {
  PROBLEM_STATEMENTS,
  type ChallengeMode,
  type DifficultyLevel,
  type IllustrationKey,
  type ProblemStatement,
  getIllustrationForDomain,
} from '../data/problemStatements';
import { siteConfig } from '../config/siteConfig';

export type SortOrder = 'id' | 'difficulty' | 'title';
export type GraphicsQuality = 'cinematic' | 'balanced' | 'performance';

export interface ChallengeFilters {
  query: string;
  difficulty: 'All' | DifficultyLevel;
  domain: string;
  mode: 'All' | ChallengeMode;
  bookmarkedOnly: boolean;
  sortBy: SortOrder;
}

export const DEFAULT_FILTERS: ChallengeFilters = {
  query: '',
  difficulty: 'All',
  domain: 'All',
  mode: 'All',
  bookmarkedOnly: false,
  sortBy: 'id',
};

export interface DatasetStats {
  total: number;
  hardCount: number;
  mediumCount: number;
  softwareCount: number;
  hardwareSoftwareCount: number;
  domains: string[];
}

export interface DomainSummary {
  name: string;
  slug: string;
  total: number;
  hardCount: number;
  mediumCount: number;
  softwareCount: number;
  hardwareSoftwareCount: number;
  illustration: IllustrationKey;
  statementIds: string[];
}

export function toDomainSlug(domain: string): string {
  return domain
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getDatasetStats(
  items: readonly ProblemStatement[] = PROBLEM_STATEMENTS,
): DatasetStats {
  let hardCount = 0;
  let mediumCount = 0;
  let softwareCount = 0;
  let hardwareSoftwareCount = 0;
  const domainSet = new Set<string>();

  for (const item of items) {
    if (item.difficulty === 'Hard') hardCount += 1;
    else mediumCount += 1;

    if (item.mode === 'Software') softwareCount += 1;
    else hardwareSoftwareCount += 1;

    domainSet.add(item.domain);
  }

  return {
    total: items.length,
    hardCount,
    mediumCount,
    softwareCount,
    hardwareSoftwareCount,
    domains: Array.from(domainSet),
  };
}

export function getDomainSummaries(
  items: readonly ProblemStatement[] = PROBLEM_STATEMENTS,
): DomainSummary[] {
  const map = new Map<string, ProblemStatement[]>();
  for (const item of items) {
    const existing = map.get(item.domain);
    if (existing) {
      existing.push(item);
    } else {
      map.set(item.domain, [item]);
    }
  }

  return Array.from(map.entries()).map(([name, group]) => {
    let hardCount = 0;
    let mediumCount = 0;
    let softwareCount = 0;
    let hardwareSoftwareCount = 0;
    for (const s of group) {
      if (s.difficulty === 'Hard') hardCount += 1;
      else mediumCount += 1;
      if (s.mode === 'Software') softwareCount += 1;
      else hardwareSoftwareCount += 1;
    }

    return {
      name,
      slug: toDomainSlug(name),
      total: group.length,
      hardCount,
      mediumCount,
      softwareCount,
      hardwareSoftwareCount,
      illustration: getIllustrationForDomain(name),
      statementIds: group.map((s) => s.id),
    };
  });
}

export function findDomainBySlug(
  slug: string,
  items: readonly ProblemStatement[] = PROBLEM_STATEMENTS,
): DomainSummary | null {
  const summaries = getDomainSummaries(items);
  return summaries.find((d) => d.slug === slug) ?? null;
}

export function filterProblemStatements(
  items: readonly ProblemStatement[],
  filters: ChallengeFilters,
  bookmarkedIds: ReadonlySet<string> | readonly string[],
): ProblemStatement[] {
  const bookmarkSet =
    bookmarkedIds instanceof Set ? bookmarkedIds : new Set(bookmarkedIds);
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (filters.difficulty !== 'All' && item.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.domain !== 'All' && item.domain !== filters.domain) {
      return false;
    }
    if (filters.mode !== 'All' && item.mode !== filters.mode) {
      return false;
    }
    if (filters.bookmarkedOnly && !bookmarkSet.has(item.id)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack =
        `${item.id} ${item.title} ${item.domain} ${item.difficulty} ${item.mode} ${item.problem} ${item.whatToBuild} ${item.expectedDemo}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  if (filters.sortBy === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (filters.sortBy === 'difficulty') {
    sorted.sort((a, b) => {
      if (a.difficulty !== b.difficulty) {
        return a.difficulty === 'Hard' ? -1 : 1;
      }
      return a.id.localeCompare(b.id);
    });
  } else {
    sorted.sort((a, b) => a.id.localeCompare(b.id));
  }
  return sorted;
}

export function getRelatedChallenges(
  items: readonly ProblemStatement[],
  current: ProblemStatement,
  limit = 3,
): ProblemStatement[] {
  const candidates = items.filter((item) => item.id !== current.id);
  const scored = candidates.map((item) => {
    let score = 0;
    if (item.domain === current.domain) score += 4;
    if (item.difficulty === current.difficulty) score += 2;
    if (item.mode === current.mode) score += 1;
    return { item, score };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.id.localeCompare(b.item.id);
  });

  return scored.slice(0, limit).map((entry) => entry.item);
}

export function toggleCompareSelection(
  currentIds: readonly string[],
  targetId: string,
  maxItems = 3,
): string[] {
  if (currentIds.includes(targetId)) {
    return currentIds.filter((id) => id !== targetId);
  }
  if (currentIds.length >= maxItems) {
    return [...currentIds.slice(1), targetId];
  }
  return [...currentIds, targetId];
}

export type CountdownPhase = 'before' | 'underway' | 'concluded';

export interface CountdownState {
  phase: CountdownPhase;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  label: string;
}

export function getCountdownState(
  nowMs: number = Date.now(),
  startIso: string = siteConfig.finaleStartIso,
  endIso: string = siteConfig.finaleEndIso,
): CountdownState {
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);

  if (nowMs >= endMs) {
    return {
      phase: 'concluded',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      label: 'Grand Finale concluded',
    };
  }

  if (nowMs >= startMs) {
    return {
      phase: 'underway',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      label: 'Grand Finale underway',
    };
  }

  const diffSeconds = Math.max(0, Math.floor((startMs - nowMs) / 1000));
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;

  return {
    phase: 'before',
    days,
    hours,
    minutes,
    seconds,
    label: 'Countdown to Grand Finale (IST)',
  };
}

export function parseFiltersFromSearch(
  search: string,
  validDomains: readonly string[],
): ChallengeFilters {
  const params = new URLSearchParams(search);
  const query = params.get('q') ?? '';
  const diff = params.get('difficulty');
  const domain = params.get('domain');
  const mode = params.get('mode');
  const bookmarked = params.get('saved');
  const sort = params.get('sort');

  return {
    query,
    difficulty: diff === 'Hard' || diff === 'Medium' ? diff : 'All',
    domain: domain && validDomains.includes(domain) ? domain : 'All',
    mode: mode === 'Software' || mode === 'Hardware + Software' ? mode : 'All',
    bookmarkedOnly: bookmarked === '1' || bookmarked === 'true',
    sortBy:
      sort === 'title' ? 'title' : sort === 'difficulty' ? 'difficulty' : 'id',
  };
}

export function serializeFiltersToSearch(filters: ChallengeFilters): string {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set('q', filters.query.trim());
  if (filters.difficulty !== 'All') params.set('difficulty', filters.difficulty);
  if (filters.domain !== 'All') params.set('domain', filters.domain);
  if (filters.mode !== 'All') params.set('mode', filters.mode);
  if (filters.bookmarkedOnly) params.set('saved', '1');
  if (filters.sortBy !== 'id') params.set('sort', filters.sortBy);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

const BOOKMARKS_KEY = 'nexathon_2026_bookmarks_v1';
const SIDEBAR_COLLAPSED_KEY = 'nexathon_2026_sidebar_collapsed_v1';
const GRAPHICS_QUALITY_KEY = 'nexathon_2026_graphics_quality_v1';

export function loadBookmarks(): string[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function saveBookmarks(ids: readonly string[]): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(
      BOOKMARKS_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    );
    return true;
  } catch {
    return false;
  }
}

export function loadSidebarCollapsed(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveSidebarCollapsed(collapsed: boolean): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? '1' : '0');
    }
  } catch {
    // ignore storage errors
  }
}

export function loadGraphicsQuality(): GraphicsQuality {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'balanced';
    const stored = window.localStorage.getItem(GRAPHICS_QUALITY_KEY);
    if (
      stored === 'cinematic' ||
      stored === 'balanced' ||
      stored === 'performance'
    ) {
      return stored;
    }
    return 'balanced';
  } catch {
    return 'balanced';
  }
}

export function saveGraphicsQuality(quality: GraphicsQuality): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(GRAPHICS_QUALITY_KEY, quality);
    }
  } catch {
    // ignore storage errors
  }
}
