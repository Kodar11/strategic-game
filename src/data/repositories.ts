import { z } from 'zod';

import { buildCatalog } from '../content/build.ts';
import type { Catalog } from '../content/catalog.ts';
import { type CategoryIndex, buildCategoryIndex } from '../content/categories.ts';
import type { LessonMeta } from '../content/lessons.ts';
import { type ProgressData, sanitizeProgress } from '../store/progress-state.ts';
import type { ProgressChanges } from './changes.ts';
import { DataError, toDataError } from './errors.ts';

/**
 * Typed access to the database, one repository per concern. Screens and stores never issue queries: they call these.
 * Everything goes through database functions (see supabase/migrations) so each read is one consistent snapshot
 * and each write is one transaction:
 * - get_published_content()        the content catalog
 * - get_lesson_categories()        lesson categories and each lesson's primary category
 * - get_my_progress()              the signed-in learner's progress
 * - apply_progress_changes(changes) one batch of progress changes
 * - the Daily Challenge functions   see src/data/daily.ts
 * - the games functions             see src/data/games.ts
 *
 * `Rpc` is the only thing a repository needs, so tests run the repositories against the real SQL (PGlite).
 */

export type RpcName =
  | 'get_published_content'
  | 'get_lesson_categories'
  | 'get_tournament_content'
  | 'get_my_tournament'
  | 'save_my_tournament'
  | 'get_tournament_stats'
  | 'get_my_progress'
  | 'apply_progress_changes'
  | 'apply_progress_ops'
  | 'get_daily_challenges'
  | 'submit_daily_challenge'
  | 'check_daily_practice'
  | 'get_daily_reveal'
  | 'get_games_overview'
  | 'set_nickname'
  | 'start_match'
  | 'play_match_round'
  | 'get_match'
  | 'get_leaderboard'
  | 'get_hall_of_fame'
  | 'create_challenge'
  | 'get_challenge'
  | 'record_practice_game'
  | 'get_my_games'
  | 'delete_my_account'
  | 'record_arena_matches'
  | 'get_my_arena_matches'
  | 'get_daily_leaderboard'
  | 'get_daily_history'
  | 'get_competition'
  | 'get_competition_history'
  | 'get_champions_leaderboard'
  | 'submit_crowd_answer'
  | 'get_crowd_result'
  | 'get_billing_state';

export interface Rpc {
  /** Resolve with the function's JSON result, or throw the database / network error. */
  call(fn: RpcName, args?: Record<string, unknown>): Promise<unknown>;
}

export interface ContentRepository {
  /** The published catalog, validated and joined with this app's engines. Throws a DataError otherwise. */
  fetchCatalog(): Promise<Catalog>;
  /** The published content document as the server sent it, unvalidated (for the local content cache). */
  fetchDocument(): Promise<unknown>;
}

export interface ProgressRepository {
  /** The learner's progress, sanitized exactly as the app always sanitized saved progress. Needs the catalog. */
  load(): Promise<ProgressData>;
  /** Apply one batch in one transaction. Idempotent. */
  apply(changes: ProgressChanges): Promise<{ skipped: number }>;
  /**
   * Apply queued operations in order, in one transaction, each at most once: the server remembers the ids it applied
   * (apply_progress_ops). A server without the function yet answers with PGRST202 (see session.ts's fallback).
   */
  applyOps(ops: readonly { id: string; changes: ProgressChanges }[]): Promise<{ applied: string[]; duplicates: string[]; skipped: number }>;
}

export async function call(rpc: Rpc, fn: RpcName, args?: Record<string, unknown>): Promise<unknown> {
  try {
    return await rpc.call(fn, args);
  } catch (e) {
    throw toDataError(e);
  }
}

export function contentRepository(rpc: Rpc): ContentRepository {
  return {
    async fetchCatalog() {
      const doc = await call(rpc, 'get_published_content');
      const built = buildCatalog(doc);
      if (!built.ok) throw new DataError('content', built.problems.join('\n'));
      return built.catalog;
    },
    fetchDocument: () => call(rpc, 'get_published_content'),
  };
}

export interface CategoryRepository {
  /** Categories checked against the installed lessons. Throws a DataError when the document is malformed. */
  fetchCategories(lessons: readonly LessonMeta[]): Promise<{ index: CategoryIndex; warnings: string[] }>;
  /** The categories document as the server sent it, unvalidated (for the local content cache). */
  fetchDocument(): Promise<unknown>;
}

export function categoryRepository(rpc: Rpc): CategoryRepository {
  return {
    async fetchCategories(lessons) {
      const built = buildCategoryIndex(await call(rpc, 'get_lesson_categories'), lessons);
      if (!built.ok) throw new DataError('content', built.problems.join('\n'));
      return { index: built.index, warnings: built.warnings };
    },
    fetchDocument: () => call(rpc, 'get_lesson_categories'),
  };
}

const applyResult = z.object({ ok: z.literal(true), skipped: z.number().int().nonnegative() });
const applyOpsResult = z.object({ ok: z.literal(true), applied: z.array(z.string()), duplicates: z.array(z.string()), skipped: z.number().int().nonnegative() });

export function progressRepository(rpc: Rpc): ProgressRepository {
  return {
    async load() {
      const raw = await call(rpc, 'get_my_progress');
      if (!raw || typeof raw !== 'object') throw new DataError('server', 'get_my_progress returned no object');
      return sanitizeProgress(raw);
    },
    async apply(changes) {
      const raw = await call(rpc, 'apply_progress_changes', { changes });
      const r = applyResult.safeParse(raw);
      if (!r.success) throw new DataError('server', 'apply_progress_changes returned an unexpected result');
      return { skipped: r.data.skipped };
    },
    async applyOps(ops) {
      const raw = await call(rpc, 'apply_progress_ops', { ops });
      const r = applyOpsResult.safeParse(raw);
      if (!r.success) throw new DataError('server', 'apply_progress_ops returned an unexpected result');
      return r.data;
    },
  };
}
