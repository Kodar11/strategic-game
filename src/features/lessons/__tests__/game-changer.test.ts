import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import { installSeedCatalog, readSeed } from '../../../content/seed.ts';
import { buildCatalog } from '../../../content/build.ts';
import { getScenario, scenariosFor } from '../../scenarios/index.ts';
import { RETIRED_SCENARIO_IDS, SCENARIO_ENGINES } from '../../scenarios/engines/index.ts';
import { WEDGE_FINES, wedgeShape } from '../../scenarios/engines/module1.ts';
import { RESISTANCE_POLICIES, resistantAfter, treatedShare } from '../../scenarios/engines/module2.ts';
import { RENTAL, RENTAL_RULES, exaggeratorTake } from '../../scenarios/engines/module6.ts';
import { FISH_POLICIES, fishError, leverOutcome, superbugOutcome } from '../../scenarios/engines/change-the-game.ts';
import { labFor } from '../curriculum/labs.ts';
import { curriculumSpec } from '../curriculum/specs.ts';

installSeedCatalog();

const ROOT = path.resolve(import.meta.dirname, '../../../..');

/** Game-Changer lesson update (2026-12-15): three scenarios replaced, five "change the game" questions, Lesson 23. */
describe('Game-Changer update — replaced scenarios', () => {
  it('the flying wedge: a fine above 1 makes a stag hunt, above 2 solves the dilemma', () => {
    assert.deepEqual(
      WEDGE_FINES.map((f) => wedgeShape(f)),
      ['dilemma', 'dilemma', 'dilemma', 'coordination', 'coordination', 'solved', 'solved', 'solved', 'solved'],
    );
  });

  it('the resistant strain: only testing first both treats patients and makes resistance fade', () => {
    const after = Object.fromEntries(RESISTANCE_POLICIES.map((p) => [p.id, resistantAfter(p.id)]));
    assert.ok(after['same-drug'] > 0.5, 'the usual drug hands resistance its advantage');
    assert.ok(after['no-drugs'] < 0.1 && after['test-first'] < 0.1, 'resistance fades when it spreads less');
    assert.equal(treatedShare('no-drugs'), 0);
    assert.ok(treatedShare('test-first') > treatedShare('same-drug'));
  });

  it('the rental listings: only paying after check-in makes exaggerating pay less than honesty', () => {
    const lying = RENTAL_RULES.filter((r) => exaggeratorTake(r.id) >= RENTAL.honest).map((r) => r.id);
    assert.deepEqual(RENTAL_RULES.map((r) => r.id).filter((id) => !lying.includes(id)), ['pay-after']);
  });

  it('keeps the retired engines registered (older live content still plays) but out of the lessons', () => {
    for (const id of RETIRED_SCENARIO_IDS) assert.equal(getScenario(id), undefined, `${id} is not in the content`);
    assert.deepEqual(scenariosFor('cooperation-trap').map((s) => s.id), ['l1.a.classic-dilemma', 'l1.b.flying-wedge', 'l1.c.community-fund']);
    assert.deepEqual(scenariosFor('evolution').map((s) => s.id)[2], 'l7.c.resistant-strain');
    assert.deepEqual(scenariosFor('strategic-practice').map((s) => s.id)[0], 'l22.a.rental-listings');
  });

  it('still plays content published before the update (today’s live database): retired engines and no Lesson 23', () => {
    // The engine registry still knows every retired scenario, so their content rows find an engine.
    for (const id of RETIRED_SCENARIO_IDS) assert.ok(SCENARIO_ENGINES.some((e) => e.id === id && e.version === 1), id);
    // Content without Lesson 23 or the new questions builds: the lesson simply isn't listed yet.
    const doc = structuredClone(readSeed()) as Record<string, any>;
    doc.lessons = doc.lessons.filter((l: any) => l.id !== 'change-the-game');
    doc.scenarios = doc.scenarios.filter((s: any) => s.lesson !== 'change-the-game');
    doc.curriculumSpecs = doc.curriculumSpecs.filter((s: any) => s.lesson !== 'change-the-game');
    doc.labs = doc.labs.filter((s: any) => s.lesson !== 'change-the-game');
    for (const s of doc.curriculumSpecs) delete s.spec.gameChanger;
    const r = buildCatalog(doc);
    assert.ok(r.ok, r.ok ? '' : r.problems.join('\n'));
  });
});

describe('Game-Changer update — Lesson 23, Change the Game', () => {
  it('has three scenarios, a lab and a curriculum spec', () => {
    assert.deepEqual(scenariosFor('change-the-game').map((s) => s.id), ['l23.a.fish-counters', 'l23.b.superbug-teams', 'l23.c.leniency-letter']);
    assert.ok(labFor('change-the-game'));
    assert.ok(curriculumSpec('change-the-game'));
  });

  it('the fish counters: separating the count from the fines gives the best count', () => {
    const errors = FISH_POLICIES.map((p) => [p.id, fishError(p.id)] as const).sort((a, b) => a[1] - b[1]);
    assert.equal(errors[0][0], 'independent');
    assert.equal(errors.at(-1)![0], 'bigger-fine');
  });

  it('two hospitals: praise doesn’t beat a dominant strategy; merging the decision does', () => {
    assert.deepEqual(superbugOutcome('alone'), { teams: 0, each: 0 });
    assert.deepEqual(superbugOutcome('thanks'), { teams: 0, each: 0 });
    assert.deepEqual(superbugOutcome('authority'), { teams: 2, each: 2 });
  });

  it('the lab: a fine, a future and fast retaliation each change the answer', () => {
    assert.equal(leverOutcome(0, 0, 0).shape, 'dilemma');
    assert.equal(leverOutcome(2.5, 0, 0).shape, 'solved');
    assert.equal(leverOutcome(0, 0.7, 0).shape, 'repeated-holds');
    // Lesson 13's numbers: with δ 0.7, a one-round delay already makes cheating pay.
    const late = leverOutcome(0, 0.7, 1);
    assert.equal(late.shape, 'dilemma');
    assert.ok(Math.abs(late.cheat - 10.1333) < 1e-3 && Math.abs(late.cooperate - 10) < 1e-9);
    assert.equal(leverOutcome(0, 0.9, 2).shape, 'repeated-holds', 'a likelier future outweighs a slower response');
    const lab = labFor('change-the-game')!;
    assert.equal(lab.kind, 'param');
    if (lab.kind === 'param') {
      const out = lab.compute({ fine: 0, meet: 70, delay: 1 });
      assert.equal(out.stats.length, 3);
      assert.match(out.lines[0], /Still a dilemma/);
    }
  });
});

describe('Game-Changer update — "change the game" questions', () => {
  const WITH = ['market-competition', 'sequential-moves', 'credibility', 'repeated-cooperation', 'signaling'];

  it('appear in exactly the five planned lessons, each with one rule change that works', () => {
    const seed = readSeed() as { curriculumSpecs: { lesson: string; spec: { gameChanger?: unknown } }[] };
    assert.deepEqual(seed.curriculumSpecs.filter((s) => s.spec.gameChanger).map((s) => s.lesson).sort(), [...WITH].sort());
    for (const id of WITH) {
      const gc = curriculumSpec(id as never)!.gameChanger!;
      assert.equal(gc.options.filter((o) => o.verdict === 'strong').length, 1, id);
      assert.ok(gc.options.length >= 3, id);
      assert.ok(gc.realCase && gc.sideEffect, id);
    }
  });

  it('validation refuses a question with no working rule change', () => {
    const doc = structuredClone(readSeed()) as Record<string, any>;
    const spec = doc.curriculumSpecs.find((s: any) => s.lesson === 'signaling');
    for (const o of spec.spec.gameChanger.options) o.verdict = 'defensible';
    const r = buildCatalog(doc);
    assert.ok(!r.ok && r.problems.some((p) => /signaling needs exactly one strong game-changer option/.test(p)));
  });

  it('the runner adds the step after the transfer check, keeping earlier saved steps where they were', () => {
    const src = readFileSync(path.join(ROOT, 'src/features/lessons/curriculum/CurriculumLesson.tsx'), 'utf8').replace(/\r\n/g, '\n');
    const order = ['intro', 'lab', 'transfer', 'change', 'done'].map((k) => src.indexOf(`key: '${k}'`));
    assert.ok(order.every((i) => i > 0), JSON.stringify(order));
    assert.deepEqual([...order].sort((a, b) => a - b), order);
    assert.match(src, /const total = change \? TOTAL \+ 1 : TOTAL;/);
    // Progress saved before the step existed still parses.
    assert.match(src, /changePick: z\.string\(\)\.nullable\(\)\.default\(null\)/);
    assert.match(src, /changeChecked: z\.boolean\(\)\.default\(false\)/);
  });
});
