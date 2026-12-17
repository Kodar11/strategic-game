import { REFLECTIONS } from '../reflections/registry.ts';
import type { Facts } from '../reflections/types.ts';
import { insightsFor } from './catalog.ts';
import type { Insight, InsightGame } from './types.ts';

export interface InsightHit {
  insight: Insight;
  kind: 'missed' | 'used';
  /** The reflection rule that showed it, and its facts (for the card's "what happened" line). */
  rule: string | null;
  facts: Facts;
}

/** Fires a reflection rule by id on a finished match; its facts, or null when its moment didn't happen. */
export function ruleFacts(game: InsightGame, ruleId: string, record: unknown): Facts | null {
  const rule = REFLECTIONS[game]?.rules.find((r) => r.id === ruleId);
  if (!rule) return null;
  try {
    return rule.when(record as never);
  } catch {
    return null;
  }
}

/**
 * What a finished match shows about this game's insights. Deterministic, read-only.
 * - missed: a `missed` rule fired (and, when the insight says so, the match was lost).
 * - used: a `used` rule fired (and, when the insight says so, the match was won); or the insight was already spotted
 *   (`open` holds its id), none of its mistakes happened, and the match was won: the trap was avoided.
 * An insight is never both: a miss wins.
 */
export function detectInsights(game: InsightGame, record: unknown, won: boolean, open: ReadonlySet<string> = new Set()): InsightHit[] {
  const hits: InsightHit[] = [];
  for (const insight of insightsFor(game)) {
    const s = insight.signals;
    const missed = !s.missedOnlyIfLost || !won ? firstFiring(game, s.missed ?? [], record) : null;
    if (missed) {
      hits.push({ insight, kind: 'missed', rule: missed.rule, facts: missed.facts });
      continue;
    }
    const used = !s.usedOnlyIfWon || won ? firstFiring(game, s.used ?? [], record) : null;
    if (used) {
      hits.push({ insight, kind: 'used', rule: used.rule, facts: used.facts });
      continue;
    }
    const anyMissedRuleFired = (s.missed ?? []).some((r) => ruleFacts(game, r, record) !== null);
    if (won && open.has(insight.id) && (s.missed?.length ?? 0) > 0 && !anyMissedRuleFired) hits.push({ insight, kind: 'used', rule: null, facts: {} });
  }
  return hits;
}

function firstFiring(game: InsightGame, rules: readonly string[], record: unknown): { rule: string; facts: Facts } | null {
  for (const rule of rules) {
    const facts = ruleFacts(game, rule, record);
    if (facts) return { rule, facts };
  }
  return null;
}

/**
 * The one hit the result screen shows: a new mistake first (the turning point), then a repeated one, then an insight
 * proven. `seen`: insight ids the player had met before this match.
 */
export function headlineHit(hits: readonly InsightHit[], seen: ReadonlySet<string>): InsightHit | null {
  return hits.find((h) => h.kind === 'missed' && !seen.has(h.insight.id)) ?? hits.find((h) => h.kind === 'missed') ?? hits.find((h) => h.kind === 'used') ?? null;
}

/**
 * The card's "what happened" line: the statement part of the reflection rule's thought (its question is dropped).
 * Null when the thought opens with its question, or when no rule fired (an avoided trap).
 */
export function momentLine(hit: InsightHit): string | null {
  if (!hit.rule) return null;
  const rule = REFLECTIONS[hit.insight.game]?.rules.find((r) => r.id === hit.rule);
  if (!rule) return null;
  try {
    const thought = rule.write(hit.facts as never).thought;
    const sentences = thought.match(/[^.?!]+[.?!]+(\s|$)/g) ?? [thought];
    const statements: string[] = [];
    for (const s of sentences) {
      if (s.trim().endsWith('?')) break;
      statements.push(s.trim());
    }
    return statements.length ? statements.join(' ') : null;
  } catch {
    return null;
  }
}
