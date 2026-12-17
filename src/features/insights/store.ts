import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

import { getInsight } from '@/src/insights/catalog';
import type { InsightHit } from '@/src/insights/detect';
import { type Puzzle, START_RATING, nextRating } from '@/src/insights/puzzles';
import type { InsightEvent, InsightGame } from '@/src/insights/types';
import { track } from '@/src/observability';

export const INSIGHTS_KEY = 'tactiqo/insights/v1';

/**
 * The learning loop's device data (docs/LEARNING_LOOP_PLAN.md): the insight log, the puzzle rating and the Daily Five
 * days. Device-only for now (no server sync), cleared with the account's data like the Tournament and Daily mix.
 * Insight states are never stored: src/insights/state.ts derives them from the log.
 */

/** One Daily Five day: the chosen option per puzzle answered so far, and the rating before it began. */
export interface FiveDay {
  answers: number[];
  correct: number;
  total: number;
  ratingBefore: number;
  done: boolean;
  /** The insight ids of the day's insight puzzles, fixed at the first answer (src/insights/puzzles.ts `pinned`). */
  picks: string[];
}

interface Stored {
  log: InsightEvent[];
  rating: number;
  /** Puzzles answered, ever (the rating moves faster for the first 20). */
  puzzles: number;
  /** The rating after each day it changed: `YYYY-MM-DD` → rating at the end of that day. */
  ratingDays: Record<string, number>;
  five: Record<string, FiveDay>;
  /** Today’s takeaway: the last insight met today, shown on Home until midnight. */
  learned: { day: string; insight: string } | null;
  /** Games played, most recent first: new insights come from these. */
  played: InsightGame[];
  /** The Sunday whose weekly report was opened (so the card can shrink after). */
  weekSeen: string | null;
}

interface InsightsState extends Stored {
  loaded: boolean;
  load: () => Promise<void>;
  /** A finished match's insight hits. `key` identifies the match, so a re-render or remount never records twice. */
  recordMatch: (key: string, game: InsightGame, hits: readonly InsightHit[], headline: string | null, day: string) => void;
  /** One puzzle answered (in the Daily Five). Moves the rating; an insight puzzle also logs a use or a miss. */
  answerPuzzle: (day: string, step: number, puzzles: readonly Puzzle[], chosen: number) => { correct: boolean; before: number; after: number };
  markWeekSeen: (sunday: string) => void;
  reset: () => Promise<void>;
}

const EMPTY: Stored = { log: [], rating: START_RATING, puzzles: 0, ratingDays: {}, five: {}, learned: null, played: [], weekSeen: null };
const KEEP_EVENTS = 3000;
const KEEP_DAYS = 120;
const recorded = new Set<string>();

const isDay = (k: string) => /^\d{4}-\d{2}-\d{2}$/.test(k);
const int = (x: unknown, lo: number, hi: number, d: number) => (Number.isInteger(x) && (x as number) >= lo && (x as number) <= hi ? (x as number) : d);

function parse(raw: unknown): Stored {
  const r = raw as Partial<Stored> | null;
  if (!r || typeof r !== 'object') return EMPTY;
  const log = Array.isArray(r.log)
    ? r.log.filter((e): e is InsightEvent => !!e && typeof e === 'object' && !!getInsight((e as InsightEvent).insight) && ((e as InsightEvent).kind === 'missed' || (e as InsightEvent).kind === 'used') && Number.isFinite((e as InsightEvent).at) && ((e as InsightEvent).source === 'match' || (e as InsightEvent).source === 'puzzle'))
    : [];
  const ratingDays: Record<string, number> = {};
  for (const [k, v] of Object.entries(r.ratingDays ?? {})) if (isDay(k) && Number.isInteger(v)) ratingDays[k] = v as number;
  const five: Record<string, FiveDay> = {};
  for (const [k, v] of Object.entries(r.five ?? {})) {
    const d = v as Partial<FiveDay>;
    if (!isDay(k) || !d || !Array.isArray(d.answers) || !d.answers.every((a) => Number.isInteger(a))) continue;
    five[k] = { answers: d.answers, correct: int(d.correct, 0, 10, 0), total: int(d.total, 1, 10, 4), ratingBefore: int(d.ratingBefore, 0, 5000, START_RATING), done: d.done === true, picks: Array.isArray(d.picks) ? d.picks.filter((x): x is string => typeof x === 'string' && !!getInsight(x)) : [] };
  }
  const learned = r.learned && typeof r.learned === 'object' && isDay(r.learned.day) && getInsight(r.learned.insight) ? r.learned : null;
  return {
    log: log.slice(-KEEP_EVENTS),
    rating: int(r.rating, 100, 3000, START_RATING),
    puzzles: int(r.puzzles, 0, 1e7, 0),
    ratingDays,
    five,
    learned,
    played: Array.isArray(r.played) ? r.played.filter((g): g is InsightGame => typeof g === 'string').slice(0, 30) : [],
    weekSeen: typeof r.weekSeen === 'string' && isDay(r.weekSeen) ? r.weekSeen : null,
  };
}

const lastDays = <T>(o: Record<string, T>) => Object.fromEntries(Object.keys(o).sort().slice(-KEEP_DAYS).map((k) => [k, o[k]]));

export const useInsights = create<InsightsState>()((set, get) => {
  const save = () => {
    const { log, rating, puzzles, ratingDays, five, learned, played, weekSeen } = get();
    void AsyncStorage.setItem(INSIGHTS_KEY, JSON.stringify({ log, rating, puzzles, ratingDays, five, learned, played, weekSeen })).catch(() => undefined);
  };
  return {
    ...EMPTY,
    loaded: false,
    load: async () => {
      if (get().loaded) return;
      try {
        const raw = await AsyncStorage.getItem(INSIGHTS_KEY);
        const stored = parse(raw ? JSON.parse(raw) : null);
        // Anything recorded before the load finished is kept on top of the stored copy.
        set((s) => ({
          ...stored,
          log: [...stored.log, ...s.log].slice(-KEEP_EVENTS),
          rating: s.puzzles > 0 ? s.rating : stored.rating,
          puzzles: stored.puzzles + s.puzzles,
          ratingDays: { ...stored.ratingDays, ...s.ratingDays },
          five: { ...stored.five, ...s.five },
          learned: s.learned ?? stored.learned,
          played: [...new Set([...s.played, ...stored.played])].slice(0, 30),
          loaded: true,
        }));
      } catch {
        set({ loaded: true });
      }
    },
    recordMatch: (key, game, hits, headline, day) => {
      if (recorded.has(key)) return;
      recorded.add(key);
      const at = Date.now();
      const events: InsightEvent[] = hits.map((h) => ({ insight: h.insight.id, kind: h.kind, at, source: 'match' }));
      set((s) => ({
        log: [...s.log, ...events].slice(-KEEP_EVENTS),
        played: [game, ...s.played.filter((g) => g !== game)].slice(0, 30),
        learned: headline ? { day, insight: headline } : s.learned,
      }));
      save();
      for (const h of hits) track('insight_state_changed', { insight_id: h.insight.id, game_id: game, kind: h.kind, source: 'match' });
    },
    answerPuzzle: (day, step, puzzles, chosen) => {
      const s = get();
      const puzzle = puzzles[step];
      const steps = puzzles.length;
      const correct = chosen === puzzle.answer;
      const prev = s.five[day];
      const before = s.rating;
      const after = nextRating(before, puzzle.rating, correct, s.puzzles);
      const answers = [...(prev?.answers ?? [])];
      if (answers.length !== step) return { correct, before, after: before }; // already answered (or out of order): no double count
      answers.push(chosen);
      const picks = prev?.picks ?? puzzles.map((p) => p.insight).filter((x): x is string => !!x);
      const day5: FiveDay = { answers, correct: (prev?.correct ?? 0) + (correct ? 1 : 0), total: steps, ratingBefore: prev?.ratingBefore ?? before, done: answers.length >= steps, picks };
      const event: InsightEvent[] = puzzle.insight ? [{ insight: puzzle.insight, kind: correct ? 'used' : 'missed', at: Date.now(), source: 'puzzle' }] : [];
      set({
        rating: after,
        puzzles: s.puzzles + 1,
        ratingDays: lastDays({ ...s.ratingDays, [day]: after }),
        five: lastDays({ ...s.five, [day]: day5 }),
        log: [...s.log, ...event].slice(-KEEP_EVENTS),
        learned: puzzle.insight ? { day, insight: puzzle.insight } : s.learned,
      });
      save();
      track('puzzle_answered', { kind: puzzle.kind, correct, rating_before: before, rating_after: after, step });
      if (puzzle.insight) track('insight_state_changed', { insight_id: puzzle.insight, game_id: getInsight(puzzle.insight)?.game ?? 'unknown', kind: correct ? 'used' : 'missed', source: 'puzzle' });
      if (day5.done) track('daily_five_finished', { correct: day5.correct, total: steps, rating_change: after - day5.ratingBefore });
      return { correct, before, after };
    },
    markWeekSeen: (sunday) => {
      if (get().weekSeen === sunday) return;
      set({ weekSeen: sunday });
      save();
      track('weekly_report_viewed', {});
    },
    reset: async () => {
      recorded.clear();
      set({ ...EMPTY });
      await AsyncStorage.removeItem(INSIGHTS_KEY).catch(() => undefined);
    },
  };
});
