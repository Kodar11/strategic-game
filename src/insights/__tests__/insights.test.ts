/// <reference types="node" />
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ARENA_IDS } from '../../arena/core.ts';
import { LESSON_IDS } from '../../content/lessons.ts';
import { DIFFICULTIES, GAME_IDS, type GameId, draw } from '../../games/core.ts';
import { ENGINES } from '../../games/registry.ts';
import { REFLECTIONS } from '../../reflections/registry.ts';
import { INSIGHTS, insightsFor } from '../catalog.ts';
import { detectInsights, headlineHit, ruleFacts } from '../detect.ts';
import { START_RATING, band, dailyFive, insightPuzzle, nextRating } from '../puzzles.ts';
import { DAY_MS, dueForReview, stateOf, totals, weekSummary } from '../state.ts';
import type { InsightEvent } from '../types.ts';
import { createRng } from '../../game/rng.ts';

const T0 = new Date(2026, 11, 1, 12).getTime();
const ev = (insight: string, kind: 'missed' | 'used', days: number): InsightEvent => ({ insight, kind, at: T0 + days * DAY_MS, source: 'match' });

describe('the insight catalogue', () => {
  it('has three insights for every game, with unique ids', () => {
    for (const g of [...GAME_IDS, ...ARENA_IDS]) assert.equal(insightsFor(g).length, 3, g);
    assert.equal(new Set(INSIGHTS.map((i) => i.id)).size, INSIGHTS.length);
  });

  it('only names reflection rules that exist in that game', () => {
    for (const i of INSIGHTS) {
      const rules = new Set(REFLECTIONS[i.game].rules.map((r) => r.id));
      for (const r of [...(i.signals.missed ?? []), ...(i.signals.used ?? [])]) assert.ok(rules.has(r), `${i.id}: unknown rule ${r}`);
    }
  });

  it('keeps the words short and every check answerable', () => {
    for (const i of INSIGHTS) {
      assert.ok(i.title.split(' ').length <= 6, `${i.id}: title too long`);
      assert.ok(i.line.length <= 110, `${i.id}: line too long (${i.line.length})`);
      assert.ok(i.why.length <= 200, `${i.id}: why too long`);
      const c = i.check;
      assert.ok(c.options.length >= 2 && c.options.length <= 4, i.id);
      assert.ok(c.answer >= 0 && c.answer < c.options.length, i.id);
      assert.equal(new Set(c.options).size, c.options.length, `${i.id}: duplicate options`);
      if (i.lesson) assert.ok((LESSON_IDS as readonly string[]).includes(i.lesson), `${i.id}: unknown lesson`);
    }
  });
});

function classicMatch(game: GameId, seed: number): unknown[] {
  const engine = ENGINES[game];
  const spec = { bot: engine.bots[seed % engine.bots.length], difficulty: DIFFICULTIES[seed % 3], seed };
  let k = 0;
  const r = (lo: number, hi: number) => lo + Math.floor(draw(seed, 4242, k++) * (hi - lo + 1));
  const h: unknown[] = [];
  for (let i = 0; i < engine.rounds; i++) {
    const p = engine.prompt(spec, h) as { role?: string } | null;
    const move =
      game === 'rps' ? ['rock', 'paper', 'scissors'][r(0, 2)]
      : game === 'two-thirds' ? r(0, 100)
      : game === 'split-steal' ? (r(0, 3) ? 'split' : 'steal')
      : game === 'stag-hunt' ? (r(0, 1) ? 'stag' : 'hare')
      : p?.role === 'propose' ? r(1, 9) : r(0, 2) ? 'accept' : 'reject';
    h.push(engine.resolve(spec, h, engine.parseMove(move, p)));
  }
  return h;
}

describe('detecting insights in real matches', () => {
  it('reports only hits whose rule really fired, and never both kinds for one insight', () => {
    let hits = 0;
    for (const game of GAME_IDS) {
      for (let seed = 1; seed <= 60; seed++) {
        const rec = classicMatch(game, seed);
        for (const won of [true, false]) {
          const found = detectInsights(game, rec, won);
          const ids = found.map((h) => h.insight.id);
          assert.equal(new Set(ids).size, ids.length, `${game} ${seed}: one hit per insight`);
          for (const h of found) {
            hits++;
            assert.equal(h.insight.game, game);
            if (h.rule) assert.ok(ruleFacts(game, h.rule, rec), `${h.insight.id}: ${h.rule} did not fire`);
            if (h.kind === 'missed' && h.insight.signals.missedOnlyIfLost) assert.equal(won, false);
            if (h.kind === 'used' && h.rule && h.insight.signals.usedOnlyIfWon) assert.equal(won, true);
          }
        }
      }
    }
    assert.ok(hits > 50, 'random play should show plenty of insights');
  });

  it('counts an avoided trap as used only for an insight already spotted, in a win', () => {
    for (let seed = 1; seed <= 80; seed++) {
      const rec = classicMatch('split-steal', seed);
      const missedRulesFired = ['steal-lock'].some((r) => ruleFacts('split-steal', r, rec));
      const usedRuleFired = ruleFacts('split-steal', 'split-run', rec);
      if (missedRulesFired || usedRuleFired) continue;
      assert.ok(!detectInsights('split-steal', rec, true).some((h) => h.insight.id === 'ss.future'), 'not spotted: nothing to prove');
      assert.ok(detectInsights('split-steal', rec, true, new Set(['ss.future'])).some((h) => h.insight.id === 'ss.future' && h.kind === 'used' && h.rule === null));
      assert.ok(!detectInsights('split-steal', rec, false, new Set(['ss.future'])).some((h) => h.insight.id === 'ss.future'), 'a loss proves nothing');
      return;
    }
    assert.fail('no clean match found');
  });

  it('headlines a new mistake before a repeated one, and a mistake before a proof', () => {
    const [a, b, c] = INSIGHTS;
    const hits = [
      { insight: a, kind: 'used' as const, rule: null, facts: {} },
      { insight: b, kind: 'missed' as const, rule: null, facts: {} },
      { insight: c, kind: 'missed' as const, rule: null, facts: {} },
    ];
    assert.equal(headlineHit(hits, new Set([b.id]))?.insight.id, c.id);
    assert.equal(headlineHit(hits, new Set([b.id, c.id]))?.insight.id, b.id);
    assert.equal(headlineHit([hits[0]], new Set())?.insight.id, a.id);
    assert.equal(headlineHit([], new Set()), null);
  });
});

describe('insight states and review', () => {
  it('goes new → spotted → proven → mastered, and back to spotted on a miss', () => {
    assert.equal(stateOf([], T0).status, 'new');
    const log = [ev('x', 'missed', 0)];
    assert.equal(stateOf(log, T0).status, 'spotted');
    log.push(ev('x', 'used', 1));
    assert.equal(stateOf(log, T0 + DAY_MS).status, 'proven');
    log.push(ev('x', 'used', 1.1), ev('x', 'used', 3));
    assert.equal(stateOf(log, T0 + 3 * DAY_MS).provenDays, 2, 'two uses on one day count once');
    log.push(ev('x', 'used', 9));
    assert.equal(stateOf(log, T0 + 9 * DAY_MS).status, 'mastered');
    log.push(ev('x', 'missed', 10));
    assert.equal(stateOf(log, T0 + 10 * DAY_MS).status, 'spotted');
  });

  it('brings a miss back the next day, and spaces reviews out as an insight is proven', () => {
    const miss = [ev('x', 'missed', 0)];
    assert.deepEqual(dueForReview(miss, T0 + 0.4 * DAY_MS), [], 'not the same day');
    assert.deepEqual(dueForReview(miss, T0 + DAY_MS), ['x']);
    const once = [...miss, ev('x', 'used', 1)];
    assert.deepEqual(dueForReview(once, T0 + 3 * DAY_MS), [], 'proven once: three days');
    assert.deepEqual(dueForReview(once, T0 + 4.5 * DAY_MS), ['x'], 'rusty after that');
    assert.equal(stateOf(once, T0 + 4.5 * DAY_MS).rusty, true);
  });

  it('sums totals and the week', () => {
    const log = [ev('a', 'missed', 0), ev('b', 'missed', 8), ev('b', 'used', 9), ev('a', 'used', 10), ev('c', 'used', 10)];
    const now = T0 + 10.5 * DAY_MS;
    const t = totals(log, now);
    assert.deepEqual([t.spotted, t.proven, t.mastered], [0, 3, 0]);
    const w = weekSummary(log, now);
    assert.equal(w.proven, 3);
    assert.equal(w.fixed, 'a', 'missed before the week, proven in it');
    assert.equal(w.met, 2);
  });
});

describe('puzzles and the rating', () => {
  it('moves the rating up when right and down when wrong, more against harder puzzles', () => {
    assert.ok(nextRating(START_RATING, 1000, true, 0) > START_RATING);
    assert.ok(nextRating(START_RATING, 1000, false, 0) < START_RATING);
    assert.ok(nextRating(1000, 1300, true, 30) - 1000 > nextRating(1000, 800, true, 30) - 1000);
    assert.equal(band(900), 0);
    assert.equal(band(1100), 1);
    assert.equal(band(1400), 2);
  });

  it('keeps every insight puzzle’s right answer after shuffling', () => {
    const rng = createRng(7);
    for (const i of INSIGHTS) {
      const p = insightPuzzle(i, rng, i.id);
      assert.equal(p.options[p.answer], i.check.options[i.check.answer], i.id);
    }
  });

  it('builds the same Daily Five for the same day, starting with an overdue insight', () => {
    const input = { day: 20500, rating: START_RATING, log: [] as InsightEvent[], now: T0, played: ['bluff' as const] };
    const a = dailyFive(input);
    assert.deepEqual(a, dailyFive(input));
    assert.deepEqual(a.map((s) => s.role), ['learn', 'read', 'best', 'trap']);
    assert.equal(INSIGHTS.find((i) => i.id === a[0].puzzle.insight)?.game, 'bluff', 'new insights come from games you play');
    const due = dailyFive({ ...input, log: [{ insight: 'mk.cost', kind: 'missed', at: T0 - 2 * DAY_MS, source: 'match' }] });
    assert.equal(due[0].role, 'review');
    assert.equal(due[0].puzzle.insight, 'mk.cost');
    assert.notEqual(due[3].puzzle.insight, 'mk.cost');
    for (const s of due) assert.ok(s.puzzle.answer >= 0 && s.puzzle.answer < s.puzzle.options.length);
  });

  it('keeps the same set once answering starts, even as the log changes', () => {
    const input = { day: 20502, rating: START_RATING, log: [] as InsightEvent[], now: T0, played: ['market' as const] };
    const a = dailyFive(input);
    const picks = a.map((s) => s.puzzle.insight).filter((x): x is string => !!x);
    const log: InsightEvent[] = [{ insight: picks[0], kind: 'used', at: T0 + 1000, source: 'puzzle' }, { insight: 'rps.habit', kind: 'missed', at: T0 + 2000, source: 'match' }];
    const b = dailyFive({ ...input, log, now: T0 + 5 * DAY_MS, pinned: picks });
    assert.deepEqual(b.map((s) => s.puzzle), a.map((s) => s.puzzle));
  });

  it('still builds a Five when every insight has been met', () => {
    const log = INSIGHTS.map((i) => ({ insight: i.id, kind: 'used' as const, at: T0, source: 'puzzle' as const }));
    const five = dailyFive({ day: 20501, rating: 1300, log, now: T0 + 0.1 * DAY_MS, played: [] });
    assert.equal(five.length, 4);
    assert.equal(five[0].role, 'review');
  });
});
