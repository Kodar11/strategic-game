/// <reference types="node" />
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { PARTY_IDS, PARTY_INFO } from '../catalog.ts';
import { type AnyRules, rnd } from '../contract.ts';
import { bluffRules, token, valueOf } from '../games/bluff.ts';
import { codebreakerRules, TARGETS } from '../games/codebreaker.ts';
import { fish, schedule } from '../games/economy.ts';
import { gambitRules, legalMoves } from '../games/gambit.ts';
import { liarsDiceRules } from '../games/liars-dice.ts';
import { billProblem, coalitionRules, ultimatumRules } from '../games/negotiate.ts';
import { powerPlayRules } from '../games/power-play.ts';
import { saboteurRules } from '../games/saboteur.ts';
import { travelPayout } from '../games/simple.ts';
import { PARTY_RULES } from '../rules.ts';

const names = (n: number) => Array.from({ length: n }, (_, i) => `P${i + 1}`);

/** Plays a game to the end, picking a seeded random legal action each time. */
function playOut(rules: AnyRules, n: number, seed: number, first = 0) {
  let s = rules.start(names(n), seed, first);
  let lastDone = 0;
  for (let i = 0; i < 2000; i++) {
    const step = rules.step(s);
    const p = rules.progress(s);
    assert.ok(p.label && p.aside && p.ends, 'progress needs a label, an aside and how it ends');
    assert.ok(p.done >= 0 && p.done <= 1, `progress out of range: ${p.done}`);
    assert.ok(p.done >= lastDone - 1e-9, `progress went backwards: ${lastDone} → ${p.done} (${p.label})`);
    lastDone = p.done;
    if (step.kind === 'over') return { s, steps: i };
    const moves = rules.moves(s);
    assert.ok(moves.length > 0, `no moves at step ${i} (${JSON.stringify(step)})`);
    const m = moves[Math.floor(rnd(seed, 77, i) * moves.length)];
    const expected = step.kind === 'table' ? null : step.seat;
    assert.equal(m.seat, expected, 'moves() must be for whoever acts now');
    assert.equal(rules.validate(s, m.seat, m.action), null, `illegal sample move ${JSON.stringify(m)}`);
    s = rules.apply(s, m.seat, m.action);
  }
  assert.fail('game did not end');
}

describe('Party games: every game, every table size', () => {
  for (const id of PARTY_IDS) {
    const [lo, hi] = PARTY_INFO[id].players;
    it(`${id} plays to the end with ${lo}–${hi} players and gives a full result`, () => {
      for (let n = lo; n <= hi; n++) {
        for (const seed of [1, 2, 3]) {
          const { s } = playOut(PARTY_RULES[id], n, seed * 1000 + n, seed % n);
          const r = PARTY_RULES[id].result(s);
          assert.equal(r.rows.length, n);
          assert.deepEqual(new Set(r.rows.map((x) => x.seat)), new Set(names(n).map((_, i) => i)));
          assert.ok(r.headline.length > 0 && r.detail.length > 0);
          for (let k = 0; k < n; k++) assert.ok(PARTY_RULES[id].recap(s, k).length > 0);
        }
      }
    });
  }

  it('every game has three rule lines and a sensible player range', () => {
    for (const id of PARTY_IDS) {
      assert.equal(PARTY_INFO[id].howTo.length, 3);
      assert.ok(PARTY_INFO[id].players[0] >= 2 && PARTY_INFO[id].players[1] <= 10);
    }
  });
});

describe("Liar's Dice", () => {
  it('a false bid costs the bidder a die; a true one costs the caller', () => {
    let g = liarsDiceRules.start(names(2), 42, 0);
    const all = g.cups.flat();
    const f = all[0];
    const have = all.filter((d) => d === f).length;
    g = liarsDiceRules.apply(g, 0, { kind: 'bid', q: have, f });
    g = liarsDiceRules.apply(g, 1, { kind: 'liar' });
    assert.equal(g.last!.loser, 1);
    assert.equal(g.count[1], 4);
    let h = liarsDiceRules.start(names(2), 42, 0);
    h = liarsDiceRules.apply(h, 0, { kind: 'bid', q: have + 1, f });
    h = liarsDiceRules.apply(h, 1, { kind: 'liar' });
    assert.equal(h.last!.loser, 0);
  });

  it('a bid must raise the last one', () => {
    let g = liarsDiceRules.start(names(3), 1, 0);
    g = liarsDiceRules.apply(g, 0, { kind: 'bid', q: 3, f: 4 });
    assert.notEqual(liarsDiceRules.validate(g, 1, { kind: 'bid', q: 3, f: 3 }), null);
    assert.equal(liarsDiceRules.validate(g, 1, { kind: 'bid', q: 3, f: 5 }), null);
    assert.notEqual(liarsDiceRules.validate(g, 2, { kind: 'bid', q: 4, f: 1 }), null, 'only the player whose turn it is');
  });
});

describe('Bluff', () => {
  it('the first two tokens are never Cracks', () => {
    for (let t = 0; t < 200; t++) for (const k of [0, 1]) assert.notEqual(token(9, t, k), 'crack');
  });

  it('scores believe, a true claim called and a bluff caught', () => {
    const g = bluffRules.start(names(3), 5, 0);
    const v = valueOf(g.tokens);
    const believed = bluffRules.apply(bluffRules.apply(g, 0, { kind: 'claim', value: v }), null, { kind: 'believe' });
    assert.equal(believed.history[0].delta[0], v);
    const called = bluffRules.apply(bluffRules.apply(g, 0, { kind: 'claim', value: v }), null, { kind: 'call', by: 1 });
    assert.deepEqual(called.history[0].delta, [v, -2, 0]);
    const caught = bluffRules.apply(bluffRules.apply(g, 0, { kind: 'claim', value: v + 1 }), null, { kind: 'call', by: 2 });
    assert.deepEqual(caught.history[0].delta, [-2, 0, 3]);
  });
});

describe('Codebreaker', () => {
  it('a target scores for the clue-giver, a neutral word ends the turn, the trap costs 2', () => {
    let g = codebreakerRules.start(names(4), 7, 0);
    g = codebreakerRules.apply(g, 0, { kind: 'clue', number: 2 });
    g = codebreakerRules.apply(g, null, { kind: 'guess', word: g.targets[0] });
    assert.equal(g.stage, 'guess');
    g = codebreakerRules.apply(g, null, { kind: 'guess', word: g.trap });
    assert.equal(g.stage, 'reveal');
    assert.equal(g.history[0].found, 1);
    assert.equal(codebreakerRules.result(g).rows[0].score, -1);
    assert.equal(g.targets.length, TARGETS);
  });
});

describe('Saboteur', () => {
  it('only a Saboteur can jam, and energy is spent', () => {
    let g = saboteurRules.start(names(5), 3, 0);
    while (g.stage === 'roles') g = saboteurRules.apply(g, g.queue[0], { kind: 'seen' });
    g = saboteurRules.apply(g, null, { kind: 'team', members: [0, 1, 2] });
    const s = g.queue[0];
    const jam = saboteurRules.validate(g, s, { kind: 'card', value: -1 });
    assert.equal(jam === null, g.saboteurs.includes(s));
    g = saboteurRules.apply(g, s, { kind: 'card', value: 3 });
    assert.equal(g.energy[s], 7);
  });
});

describe('Power Play', () => {
  it('a challenged bluff costs the bluffer a card; a challenged truth costs the challenger', () => {
    for (let seed = 1; seed < 40; seed++) {
      const g = powerPlayRules.start(names(3), seed, 0);
      const holds = g.hands[0].includes('treasurer');
      const after = powerPlayRules.apply(powerPlayRules.apply(g, 0, { kind: 'move', move: 'treasury' }), null, { kind: 'challenge', by: 1 });
      if (holds) {
        assert.equal(after.hands[1].length, 1);
        assert.equal(after.coins[0], 5);
        assert.equal(after.hands[0].length, 2);
      } else {
        assert.equal(after.hands[0].length, 1);
        assert.equal(after.coins[0], 2);
      }
    }
  });
});

describe('Coalition and Ultimatum', () => {
  it('a bill needs a majority, the proposer, and exactly the prize', () => {
    const g = coalitionRules.start(names(4), 1, 0);
    const p = 0;
    const others = [1, 2, 3];
    const partner = others.find((o) => g.weights[p] + g.weights[o] >= 51);
    if (partner !== undefined) assert.equal(billProblem(g, { members: [p, partner], shares: [6, 0, 0, 0].map((x, i) => (i === p ? 6 : i === partner ? 6 : 0)) }, p), null);
    assert.notEqual(billProblem(g, { members: [1, 2, 3], shares: [0, 4, 4, 4] }, p), null);
    assert.notEqual(billProblem(g, { members: [0, 1, 2, 3], shares: [3, 3, 3, 2] }, p), null);
  });

  it('a rejected ultimatum pays nothing to either side', () => {
    let g = ultimatumRules.start(names(3), 2, 0);
    g = ultimatumRules.apply(g, 0, { kind: 'offer', give: 1 });
    g = ultimatumRules.apply(g, 1, { kind: 'respond', accept: false });
    assert.deepEqual(ultimatumRules.result(g).rows.map((r) => r.score), [0, 0, 0]);
  });
});

describe('Small rules', () => {
  it("Traveler's Dilemma pays the lowest claim with a bonus and a penalty", () => {
    assert.deepEqual(travelPayout([20, 17, 17]).payout, [15, 19, 19]);
    assert.deepEqual(travelPayout([20, 20]).payout, [20, 20]);
  });

  it('the Commons rations requests and collapses below a tenth', () => {
    const r = fish(100, 20, [10, 10, 10, 10]);
    assert.equal(r.caught.reduce((a, b) => a + b, 0) <= 20, true);
    assert.equal(r.collapsed, true);
    assert.equal(fish(100, 80, [3, 3, 3, 3]).collapsed, false);
  });

  it('the Cooperation schedule pairs everyone with everyone', () => {
    for (const n of [2, 3, 4, 5, 6, 7, 8]) {
      const met = new Set<string>();
      for (const round of schedule(n, 11)) for (const [a, b] of round) met.add(`${a}-${b}`);
      assert.equal(met.size, (n * (n - 1)) / 2);
    }
  });

  it('Gambit: the first player moves first and every listed move is legal', () => {
    const g = gambitRules.start(names(2), 4, 1);
    assert.deepEqual(gambitRules.step(g), { kind: 'seat', seat: 1, open: true });
    for (const move of legalMoves(g)) assert.equal(gambitRules.validate(g, 1, { kind: 'move', move }), null);
  });
});
