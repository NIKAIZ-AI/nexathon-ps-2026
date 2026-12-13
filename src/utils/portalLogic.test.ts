import test from 'node:test';
import assert from 'node:assert/strict';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import {
  DEFAULT_FILTERS,
  filterProblemStatements,
  findDomainBySlug,
  getCountdownState,
  getDatasetStats,
  getDomainSummaries,
  getRelatedChallenges,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
  toggleCompareSelection,
  toDomainSlug,
} from './portalLogic';

test('canonical dataset has exact counts and unique IDs/titles', () => {
  const stats = getDatasetStats(PROBLEM_STATEMENTS);
  assert.equal(stats.total, 30);
  assert.equal(stats.hardCount, 10);
  assert.equal(stats.mediumCount, 20);
  assert.equal(stats.softwareCount, 24);
  assert.equal(stats.hardwareSoftwareCount, 6);

  const uniqueIds = new Set(PROBLEM_STATEMENTS.map((item) => item.id));
  const uniqueTitles = new Set(PROBLEM_STATEMENTS.map((item) => item.title));
  assert.equal(uniqueIds.size, 30);
  assert.equal(uniqueTitles.size, 30);

  for (let i = 0; i < 10; i++) {
    assert.equal(PROBLEM_STATEMENTS[i].difficulty, 'Hard');
  }
  for (let i = 10; i < 30; i++) {
    assert.equal(PROBLEM_STATEMENTS[i].difficulty, 'Medium');
  }
});

test('domain summaries and slug lookups stay strictly consistent with dataset', () => {
  const summaries = getDomainSummaries(PROBLEM_STATEMENTS);
  const totalAcrossDomains = summaries.reduce((acc, d) => acc + d.total, 0);
  assert.equal(totalAcrossDomains, 30);
  assert.equal(summaries.length, 19);

  const uniqueSlugs = new Set(summaries.map((d) => d.slug));
  assert.equal(uniqueSlugs.size, summaries.length);

  const first = summaries[0];
  assert.equal(toDomainSlug(first.name), first.slug);
  assert.equal(findDomainBySlug(first.slug)?.name, first.name);
  assert.equal(findDomainBySlug('non-existent-slug'), null);
});

test('search across all fields and multi-filter combinations match acceptance criteria', () => {
  const byTitle = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, query: 'KernelForge' },
    [],
  );
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].id, 'PS-05');

  const byExpectedDemo = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, query: 'commercially pretreated pigment' },
    [],
  );
  assert.equal(byExpectedDemo.length, 1);
  assert.equal(byExpectedDemo[0].id, 'PS-08');

  const hardSoftware = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, difficulty: 'Hard', mode: 'Software' },
    [],
  );
  assert.equal(hardSoftware.length, 4);

  const hardHwSw = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, difficulty: 'Hard', mode: 'Hardware + Software' },
    [],
  );
  assert.equal(hardHwSw.length, 6);

  const mediumSoftware = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, difficulty: 'Medium', mode: 'Software' },
    [],
  );
  assert.equal(mediumSoftware.length, 20);

  const resetAll = filterProblemStatements(PROBLEM_STATEMENTS, DEFAULT_FILTERS, []);
  assert.equal(resetAll.length, 30);
});

test('bookmark filter, difficulty sort, and comparison limit work correctly', () => {
  const bookmarked = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, bookmarkedOnly: true },
    ['PS-02', 'PS-19'],
  );
  assert.deepEqual(
    bookmarked.map((x) => x.id),
    ['PS-02', 'PS-19'],
  );

  const sortedByTitle = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, sortBy: 'title' },
    [],
  );
  assert.equal(sortedByTitle[0].title, 'AccessGuard');

  const sortedByDifficulty = filterProblemStatements(
    PROBLEM_STATEMENTS,
    { ...DEFAULT_FILTERS, sortBy: 'difficulty' },
    [],
  );
  assert.equal(sortedByDifficulty[0].difficulty, 'Hard');
  assert.equal(sortedByDifficulty[9].difficulty, 'Hard');
  assert.equal(sortedByDifficulty[10].difficulty, 'Medium');

  let selected: string[] = [];
  selected = toggleCompareSelection(selected, 'PS-01');
  selected = toggleCompareSelection(selected, 'PS-02');
  selected = toggleCompareSelection(selected, 'PS-03');
  assert.deepEqual(selected, ['PS-01', 'PS-02', 'PS-03']);
  // Adding 4th rotates oldest out so comparison stays capped at 3
  selected = toggleCompareSelection(selected, 'PS-04');
  assert.deepEqual(selected, ['PS-02', 'PS-03', 'PS-04']);
  // Toggling existing removes it
  selected = toggleCompareSelection(selected, 'PS-03');
  assert.deepEqual(selected, ['PS-02', 'PS-04']);
});

test('IST countdown transitions cleanly before, during, and after the finale', () => {
  const before = getCountdownState(Date.parse('2026-12-23T08:30:00+05:30'));
  assert.equal(before.phase, 'before');
  assert.equal(before.days, 1);
  assert.equal(before.hours, 0);

  const duringStart = getCountdownState(Date.parse('2026-12-24T08:30:00+05:30'));
  assert.equal(duringStart.phase, 'underway');
  assert.equal(duringStart.label, 'Grand Finale underway');

  const duringMid = getCountdownState(Date.parse('2026-12-24T13:15:00+05:30'));
  assert.equal(duringMid.phase, 'underway');
  assert.equal(duringMid.label, 'Grand Finale underway');

  const after = getCountdownState(Date.parse('2026-12-24T17:00:00+05:30'));
  assert.equal(after.phase, 'concluded');
  assert.equal(after.label, 'Grand Finale concluded');
});

test('URL filter serialization round-trips cleanly and related challenges exclude self', () => {
  const stats = getDatasetStats(PROBLEM_STATEMENTS);
  const filters = {
    query: 'Orbital',
    difficulty: 'Hard' as const,
    domain: 'Space Technology & Aerospace',
    mode: 'Software' as const,
    bookmarkedOnly: true,
    sortBy: 'difficulty' as const,
  };
  const qs = serializeFiltersToSearch(filters);
  const parsed = parseFiltersFromSearch(qs, stats.domains);
  assert.deepEqual(parsed, filters);

  const ps01 = PROBLEM_STATEMENTS[0];
  const related = getRelatedChallenges(PROBLEM_STATEMENTS, ps01, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((item) => item.id !== ps01.id));
});
