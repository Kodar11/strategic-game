import { INSIGHTS } from './catalog.ts';
import type { InsightEvent, InsightState, InsightStatus } from './types.ts';

/**
 * An insight's state, derived from its events (never stored), and its spaced-review schedule.
 * - spotted: missed, and not used since.
 * - proven: used since the last miss (or used without ever missing).
 * - mastered: used on 3 different days since the last miss.
 * - rusty: proven or mastered, and its review is overdue.
 * Review: a miss is due the next day; then 3, 7 and 21 days after the last use as proven days grow.
 */

export const DAY_MS = 24 * 60 * 60 * 1000;
export const MASTERED_DAYS = 3;
/** Days after the last use before a review is due, by distinct proven days (1, 2, 3+). */
const INTERVAL_DAYS = [1, 3, 7, 21] as const;

/** The local calendar day of a time, as a number (for "different days"). */
export function dayIndex(at: number): number {
  const d = new Date(at);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS);
}

/** Midnight (local) at the start of the day after `at`. */
function nextMidnight(at: number): number {
  const d = new Date(at);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
}

export function stateOf(events: readonly InsightEvent[], now: number): InsightState {
  if (events.length === 0) return { status: 'new', rusty: false, provenDays: 0, due: null, lastEvent: null };
  const sorted = [...events].sort((a, b) => a.at - b.at);
  let lastMiss = -1;
  sorted.forEach((e, i) => {
    if (e.kind === 'missed') lastMiss = i;
  });
  const since = sorted.slice(lastMiss + 1).filter((e) => e.kind === 'used');
  const lastEvent = sorted[sorted.length - 1];
  if (since.length === 0) {
    // Spotted: due for review from the next day.
    return { status: 'spotted', rusty: false, provenDays: 0, due: nextMidnight(sorted[lastMiss].at), lastEvent };
  }
  const provenDays = new Set(since.map((e) => dayIndex(e.at))).size;
  const status: InsightStatus = provenDays >= MASTERED_DAYS ? 'mastered' : 'proven';
  const lastUse = since[since.length - 1].at;
  const due = lastUse + INTERVAL_DAYS[Math.min(provenDays, INTERVAL_DAYS.length - 1)] * DAY_MS;
  return { status, rusty: now > due, provenDays, due, lastEvent };
}

/** Every insight with events, keyed by id. */
export function statesOf(log: readonly InsightEvent[], now: number): Map<string, InsightState> {
  const by = new Map<string, InsightEvent[]>();
  for (const e of log) (by.get(e.insight) ?? by.set(e.insight, []).get(e.insight)!).push(e);
  const out = new Map<string, InsightState>();
  for (const [id, events] of by) out.set(id, stateOf(events, now));
  return out;
}

/** Ids of insights the player has met (any event). */
export const seenIds = (log: readonly InsightEvent[]): Set<string> => new Set(log.map((e) => e.insight));

/** Spotted or rusty insights, most overdue first: what review should bring back. */
export function dueForReview(log: readonly InsightEvent[], now: number): string[] {
  const states = statesOf(log, now);
  return [...states.entries()]
    .filter(([, s]) => s.due !== null && s.due <= now && (s.status === 'spotted' || s.rusty))
    .sort((a, b) => a[1].due! - b[1].due!)
    .map(([id]) => id);
}

export interface InsightTotals {
  spotted: number;
  proven: number;
  mastered: number;
  rusty: number;
  total: number;
}

export function totals(log: readonly InsightEvent[], now: number): InsightTotals {
  const t: InsightTotals = { spotted: 0, proven: 0, mastered: 0, rusty: 0, total: INSIGHTS.length };
  for (const s of statesOf(log, now).values()) {
    if (s.status === 'spotted') t.spotted++;
    if (s.status === 'proven') t.proven++;
    if (s.status === 'mastered') t.mastered++;
    if (s.rusty) t.rusty++;
  }
  return t;
}

export interface WeekSummary {
  /** Insights whose state became proven or mastered this week (used, with no miss after). */
  proven: number;
  /** Of those, insights that had been missed before the week: habits fixed. The first one's id. */
  fixed: string | null;
  /** New insights met this week. */
  met: number;
}

/** What happened to insights in the 7 days up to `now`. */
export function weekSummary(log: readonly InsightEvent[], now: number): WeekSummary {
  const start = now - 7 * DAY_MS;
  const states = statesOf(log, now);
  let proven = 0;
  let fixed: string | null = null;
  const firstSeen = new Map<string, number>();
  for (const e of [...log].sort((a, b) => a.at - b.at)) if (!firstSeen.has(e.insight)) firstSeen.set(e.insight, e.at);
  for (const [id, s] of states) {
    if ((s.status !== 'proven' && s.status !== 'mastered') || !s.lastEvent) continue;
    const usedThisWeek = log.some((e) => e.insight === id && e.kind === 'used' && e.at >= start);
    if (!usedThisWeek) continue;
    proven++;
    const missedBefore = log.some((e) => e.insight === id && e.kind === 'missed' && e.at < start);
    if (missedBefore && fixed === null) fixed = id;
  }
  const met = [...firstSeen.values()].filter((at) => at >= start).length;
  return { proven, fixed, met };
}
