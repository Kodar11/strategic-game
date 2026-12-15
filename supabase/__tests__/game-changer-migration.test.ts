import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { after, before, describe, it } from 'node:test';

import { PGlite } from '@electric-sql/pglite';

import { SUPABASE_SHIM, migrationFiles, seedDocument } from './pg.ts';

/**
 * The Game-Changer migration (20261215120000) on a database that never got Daily Challenge v2 (20261105120000), as
 * the live project was on 2026-12-15: it must apply cleanly, skip the Daily part, and let seed.sql import the new
 * content. Running it again changes nothing.
 */

const MIGRATION = '20261215120000_game_changer_lessons.sql';
let db: PGlite;

before(async () => {
  db = new PGlite();
  await db.exec(SUPABASE_SHIM);
  // The content, progress and category migrations that came before Daily Challenge v2.
  for (const file of migrationFiles().filter((f) => basename(f) < '20261105120000')) await db.exec(readFileSync(file, 'utf8'));
});
after(() => db.close());

describe('Game-Changer migration without Daily Challenge v2', () => {
  it('applies, twice, without the Daily Challenge tables', async () => {
    const sql = readFileSync(migrationFiles().find((f) => basename(f) === MIGRATION)!, 'utf8');
    assert.equal((await db.query<{ t: string | null }>(`select to_regclass('public.daily_scenario_pool')::text as t`)).rows[0].t, null);
    await db.exec(sql);
    await db.exec(sql);
  });

  it('then seed.sql imports the 23-lesson content and validates clean', async () => {
    const results = await db.exec(readFileSync(new URL('../seed.sql', import.meta.url), 'utf8'));
    assert.equal((results[0].rows[0] as { scenarios_retired: number }).scenarios_retired, 0);
    assert.deepEqual(results[2].rows, [], 'validate_content reports no problems');
    const doc = (await db.query<{ d: { lessons: unknown[]; scenarios: unknown[] } }>('select public.get_published_content() as d')).rows[0].d;
    assert.equal(doc.lessons.length, 23);
    assert.equal(doc.scenarios.length, (seedDocument() as { scenarios: unknown[] }).scenarios.length);
    assert.equal((await db.query<{ c: string }>(`select category_id as c from public.content_lesson_categories where lesson_id = 'change-the-game'`)).rows[0].c, 'incentives-decisions');
  });
});
