/// <reference types="node" />
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ARENA_IDS } from '../../arena/core.ts';
import { GAME_IDS } from '../../games/core.ts';
import { acknowledge, focusGroup, gate, isAction, move, phaseOf, startRun, type GuideScript } from '../core.ts';
import { GUIDE_IDS, isGuideId } from '../ids.ts';
import { GUIDES, guideEngine, unknownFocusSteps } from '../scripts.ts';
import { simulate } from '../simulate.ts';

/** A small deterministic generator, so "random" players are the same on every run. */
function lcg(seed: number) {
  let x = seed >>> 0;
  return () => (x = (Math.imul(x, 1103515245) + 12345) >>> 0) / 4294967296;
}

describe('guided first match: coverage', () => {
  it('every game has a guide: the 18 Arena games and the 5 classic games', () => {
    assert.equal(GUIDE_IDS.length, 23);
    for (const id of [...ARENA_IDS, ...GAME_IDS]) {
      assert.ok(isGuideId(id), id);
      assert.equal(GUIDES[id].script.id, id);
    }
    assert.equal(isGuideId('traitors'), false);
  });

  it('every guide has a goal, 1–4 tools, 3–5 steps with at least two moves to make, and a wrap-up', () => {
    for (const id of GUIDE_IDS) {
      const s = GUIDES[id].script;
      assert.ok(s.goal.length > 10, id);
      assert.ok(s.tools.length >= 1 && s.tools.length <= 4, id);
      assert.ok(s.steps.length >= 3 && s.steps.length <= 5, `${id}: ${s.steps.length} steps`);
      assert.ok(s.steps.filter(isAction).length >= 2, `${id}: fewer than two action steps`);
      assert.ok(!isAction(s.steps[0]), `${id}: step 1 should say what the player is looking at`);
      for (const step of s.steps) {
        if (isAction(step)) assert.ok(step.task && step.task.length > 5, `${id}: "${step.title}" has no task`);
        else assert.equal(step.task, undefined, `${id}: info step "${step.title}" has a task`);
        assert.ok(step.title.length <= 32, `${id}: title too long: ${step.title}`);
      }
      assert.ok(s.wrap.length > 10, id);
    }
  });

  it('copy explains mechanics, never strategy: no advice words in any step', () => {
    // Words that tell the player what is good to do. Mechanics ("must raise", "costs 2") are fine.
    const advice = /\b(should|best|better|smart|optimal|always (bid|call|split|steal|cooperate|defect)|never (bid|call)|try to|tip:|recommended|safest)\b/i;
    for (const id of GUIDE_IDS) {
      const s = GUIDES[id].script;
      const texts = [s.goal, s.wrap, ...s.steps.flatMap((st) => [st.title, typeof st.body === 'string' ? st.body : '', st.task ?? ''])];
      for (const t of texts) assert.doesNotMatch(t, advice, `${id}: "${t}"`);
    }
  });
});

describe('guided first match: every script plays through', () => {
  it('a cooperative player sees every step and reaches the end card, in every game', () => {
    for (const id of GUIDE_IDS) {
      const r = simulate(guideEngine(id), GUIDES[id].script);
      assert.ok(r.done, `${id}: never finished`);
      assert.equal(r.shown.size, GUIDES[id].script.steps.length, `${id}: shown ${[...r.shown].join(',')}`);
    }
  });

  it('players who choose differently still finish, and almost always see every step', () => {
    for (const id of GUIDE_IDS) {
      const rnd = lcg(7);
      let full = 0;
      const runs = 40;
      for (let t = 0; t < runs; t++) {
        const r = simulate(guideEngine(id), GUIDES[id].script, (m) => m[Math.floor(rnd() * m.length)]);
        assert.ok(r.done, `${id}: run ${t} never finished`);
        if (r.shown.size === GUIDES[id].script.steps.length) full++;
      }
      // The Defusal can end on a live wire before the share step: that's a real outcome, and the end card shows it.
      const floor = id === 'defusal' ? 0.4 : 0.95;
      assert.ok(full / runs >= floor, `${id}: only ${full}/${runs} runs saw every step`);
    }
  });

  it('guided matches stay short: at most 12 rounds, and every capped game stops at its cap', () => {
    for (const id of GUIDE_IDS) {
      const e = guideEngine(id);
      const r = simulate(e, GUIDES[id].script);
      const played = e.played(r.run.state);
      assert.ok(played <= 12, `${id}: ${played} rounds`);
      const cap = GUIDES[id].script.cap;
      if (cap !== undefined) assert.ok(played <= cap, `${id}: past its cap`);
    }
  });

  it('every new player gets the same opening (fixed setup)', () => {
    for (const id of GUIDE_IDS) assert.deepEqual(guideEngine(id).create(), guideEngine(id).create(), id);
  });
});

describe('guided first match: the gate', () => {
  const id = 'liars-dice';
  const engine = guideEngine(id);
  const script = GUIDES[id].script as GuideScript<any, any>;

  it('an info step blocks every move until "Got it"', () => {
    const run = startRun(engine);
    const p = phaseOf(engine, script, run);
    assert.equal(p.kind, 'step');
    const a = engine.moves(run.state)[0];
    assert.equal(gate(script, p, run.state, a), 'block');
    assert.equal(move(engine, script, run, a).outcome, 'blocked');
  });

  it('an action step lets only its kind of move through, and advances on it', () => {
    let run = startRun(engine);
    run = acknowledge(engine, script, run);
    run = acknowledge(engine, script, run);
    const p = phaseOf(engine, script, run);
    assert.deepEqual(p, { kind: 'step', index: 2, waiting: false });
    const moves = engine.moves(run.state);
    const bid = moves.find((m: any) => m.kind === 'bid');
    assert.ok(bid);
    const liar = moves.find((m: any) => m.kind === 'liar');
    if (liar) assert.equal(move(engine, script, run, liar).outcome, 'blocked');
    const r = move(engine, script, run, bid);
    assert.equal(r.outcome, 'applied');
    assert.deepEqual(r.run.done, [0, 1, 2]);
  });

  it('an illegal move is reported, not applied, and the step stays', () => {
    const run = acknowledge(engine, script, acknowledge(engine, script, startRun(engine)));
    const r = move(engine, script, run, { kind: 'bid', q: 0, f: 1 });
    assert.equal(r.outcome, 'illegal');
    assert.ok(r.why);
    assert.equal(r.run, run);
  });

  it('"Got it" does nothing on an action step', () => {
    let run = startRun(engine);
    run = acknowledge(engine, script, acknowledge(engine, script, run));
    assert.equal(acknowledge(engine, script, run), run);
  });

  it('a passive move (Continue) is allowed during a step without advancing it', () => {
    const b = GUIDES.bluff.script as GuideScript<any, any>;
    assert.equal(gate(b, { kind: 'step', index: 0, waiting: false }, {}, 'continue'), 'allow');
    assert.equal(gate(b, { kind: 'step', index: 0, waiting: false }, {}, 'believe'), 'block');
  });

  it('free play allows everything; the end blocks everything', () => {
    assert.equal(gate(script, { kind: 'free' }, {}, { kind: 'liar' }), 'allow');
    assert.equal(gate(script, { kind: 'done' }, {}, { kind: 'liar' }), 'block');
  });

  it('a later step (the final accusation) waits in free play until its moment', () => {
    const m = GUIDES.mole.script as GuideScript<any, any>;
    const e = guideEngine('mole');
    // Play steps 1–4 by hand: after them the next round is free play, because the accusation isn't possible yet.
    let run = startRun(e);
    for (let i = 0; i < 4; i++) {
      const p = phaseOf(e, m, run);
      assert.equal(p.kind, 'step');
      run = isAction(m.steps[(p as { index: number }).index]) ? move(e, m, run, e.moves(run.state)[0]).run : acknowledge(e, m, run);
    }
    assert.equal(phaseOf(e, m, run).kind, 'free');
    while (phaseOf(e, m, run).kind === 'free') run = move(e, m, run, e.moves(run.state)[0]).run;
    assert.deepEqual(phaseOf(e, m, run), { kind: 'step', index: 4, waiting: false });
  });
});

describe('guided first match: spotlight', () => {
  it('matches labels by word: "Bid" lights "Bid 2 × 3" but not "Bids so far"', () => {
    const f = ['Bid', /^Guess /, ['Accept', 'Reject']] as const;
    assert.equal(focusGroup(f, 'Bid 2 × 3'), 0);
    assert.equal(focusGroup(f, 'Bid'), 0);
    assert.equal(focusGroup(f, 'Bids and past rounds'), -1);
    assert.equal(focusGroup(f, 'Guess Eagle'), 1);
    assert.equal(focusGroup(f, 'Reject'), 2);
    assert.equal(focusGroup(f, 'Accept 5'), 2);
    assert.equal(focusGroup(f, 'Cooperate. Build a better outcome'), -1);
    assert.equal(focusGroup(['Cooperate'], 'Cooperate. Build a better outcome'), 0);
    assert.equal(focusGroup(undefined, 'Bid'), -1);
  });

  it('every action step lights a control, and every focus entry names a real step', () => {
    assert.deepEqual(unknownFocusSteps(), []);
    for (const id of GUIDE_IDS) for (const step of GUIDES[id].script.steps) if (isAction(step)) assert.ok(step.focus?.length, `${id}: "${step.title}" lights nothing`);
  });
});

describe('guided first match: what happened', () => {
  const advice = /\b(should|best|better|smart|optimal|try to|tip:|recommended|safest|mistake|good move|bad move|wisely)\b/i;
  const check = (id: string, line: string) => {
    assert.ok(!/undefined|NaN|null|\[object/.test(line), `${id}: broken recap: ${line}`);
    assert.ok(line.length <= 200, `${id}: recap too long: ${line}`);
    assert.ok(!advice.test(line), `${id}: recap gives advice: ${line}`);
  };

  it('every guide says what its taught moves did', () => {
    for (const id of GUIDE_IDS) {
      const s = simulate(guideEngine(id), GUIDES[id].script);
      const said = s.recaps.filter((x): x is string => !!x);
      assert.ok(said.length >= 1, `${id}: no recap in a whole guided match`);
      for (const line of said) check(id, line);
    }
  });

  it('recaps hold up for players who choose at random', () => {
    for (const id of GUIDE_IDS)
      for (let seed = 1; seed <= 15; seed++) {
        const rnd = lcg(seed * 31 + 7);
        const s = simulate(guideEngine(id), GUIDES[id].script, (m) => m[Math.floor(rnd() * m.length)]);
        for (const line of s.recaps) if (line) check(id, line);
      }
  });
});
