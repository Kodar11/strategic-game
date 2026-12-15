import { type MatrixGame, colDominance, pureNashEquilibria } from '../../../game/payoff-matrix.ts';
import { type StagePayoffs, cooperateForever, defectAgainstGrim } from '../../../game/repeated.ts';
import { choicePlay, fmt, matrixPlay, pct } from '../builders.ts';
import { type ScenarioEngine, defineEngine } from '../types.ts';

/**
 * Lesson 23 · Change the Game. When a game is broken, the strongest move is often to change its rules: who knows what,
 * who decides, and what each choice pays. Adapted from cases in David McAdams, *Game-Changer* (2014); every number is
 * this app's.
 */

// ── Scenario A · The fish counters (after File 2, the cod collapse) ─────────

/**
 * Four boats each really land 12 fish; the limit is 10 a boat. Scientists set next year's quota from the count.
 * - Bigger fine: reports are still used to fine anyone over the limit, so every boat reports exactly 10.
 * - Sonar: scientists ignore the reports and count the stock directly; unbiased, but it misses by about 3 fish and
 *   costs 6 a year to run.
 * - Independent counter: reports go to a counter that never passes an individual report to the enforcers (it
 *   publishes totals and makes surprise checks where numbers look odd), so reporting the truth costs a boat nothing.
 *   Boats report truthfully; honest rounding mistakes leave about 1 fish of error. Costs 2 a year.
 */
export const FISH = { boats: 4, landed: 12, limit: 10 } as const;
export const FISH_POLICIES = [
  { id: 'bigger-fine', label: 'Double the fine for going over the limit' },
  { id: 'sonar', label: 'Count fish in the water with sonar' },
  { id: 'independent', label: 'Set up a counter that never shares individual reports with enforcers' },
] as const;
export type FishPolicy = (typeof FISH_POLICIES)[number]['id'];

export function fishEstimate(policy: FishPolicy): { estimate: number; cost: number } {
  const truth = FISH.boats * FISH.landed;
  if (policy === 'bigger-fine') return { estimate: FISH.boats * Math.min(FISH.landed, FISH.limit), cost: 1 };
  if (policy === 'sonar') return { estimate: truth - 3, cost: 6 };
  return { estimate: truth - 1, cost: 2 };
}

export function fishError(policy: FishPolicy): number {
  return Math.abs(FISH.boats * FISH.landed - fishEstimate(policy).estimate) / (FISH.boats * FISH.landed);
}

// ── Scenario B · Two hospitals, one superbug (after File 6) ──────────────────

/** Row = your hospital, column = the other. A tracing team costs its hospital 4 and is worth 3 to each hospital. */
export const SUPERBUG: MatrixGame = {
  rows: ['fund', 'skip'],
  cols: ['fund', 'skip'],
  payoffs: [
    [
      [2, 2],
      [-1, 3],
    ],
    [
      [3, -1],
      [0, 0],
    ],
  ],
};
export const SUPERBUG_ARRANGEMENTS = [
  { id: 'alone', label: 'Each hospital decides alone' },
  { id: 'thanks', label: 'Publish a thank-you list of hospitals that fund a team' },
  { id: 'authority', label: 'A health authority collects 4 from each and runs both teams' },
] as const;
export type SuperbugArrangement = (typeof SUPERBUG_ARRANGEMENTS)[number]['id'];
/** A place on the thank-you list is worth 0.5 to a hospital. */
export const THANKS_VALUE = 0.5;

/** Teams funded and each hospital's payoff under an arrangement (pure equilibrium where hospitals still choose). */
export function superbugOutcome(a: SuperbugArrangement): { teams: number; each: number } {
  if (a === 'authority') return { teams: 2, each: 2 * 3 - 4 };
  const bonus = a === 'thanks' ? THANKS_VALUE : 0;
  const game: MatrixGame = {
    ...SUPERBUG,
    payoffs: SUPERBUG.payoffs.map((row, i) => row.map(([x, y], j) => [x + (i === 0 ? bonus : 0), y + (j === 0 ? bonus : 0)] as [number, number])),
  };
  const [eq] = pureNashEquilibria(game);
  const teams = (eq.row === 'fund' ? 1 : 0) + (eq.col === 'fund' ? 1 : 0);
  const r = game.rows.indexOf(eq.row);
  const c = game.cols.indexOf(eq.col);
  return { teams, each: game.payoffs[r][c][0] };
}

// ── Scenario C · The leniency letter (after ch. 6, corporate leniency) ───────

/**
 * Row = your firm, column = the other firm in a secret cartel worth 10 a year to each. This year the cartel is found
 * with probability 40 % and each member is fined 30, so staying in is worth 10 − 0.4 × 30 = −2. The regulator's letter:
 * the first firm to confess pays no fine (and the cartel ends, so it earns 0); the other pays 30. If both confess, a
 * coin decides who was first: −15 each in expectation.
 */
export const LENIENCY: MatrixGame = {
  rows: ['stay', 'confess'],
  cols: ['stay', 'confess'],
  payoffs: [
    [
      [-2, -2],
      [-30, 0],
    ],
    [
      [0, -30],
      [-15, -15],
    ],
  ],
};

// ── Lab · five levers on one dilemma ─────────────────────────────────────────

const BASE: StagePayoffs = { T: 5, R: 3, P: 1, S: 0 };

export type LeverShape = 'solved' | 'coordination' | 'repeated-holds' | 'dilemma';

/** A fine on cheating lowers T and P; a chance of meeting again and a matching delay bring in the future. */
export function leverOutcome(fine: number, meet: number, delay: number): { shape: LeverShape; cooperate: number; cheat: number; gain: number } {
  const p: StagePayoffs = { T: BASE.T - fine, R: BASE.R, P: BASE.P - fine, S: BASE.S };
  const vsCoop = p.R > p.T + 1e-9;
  const vsCheat = p.S > p.P + 1e-9;
  const cooperate = cooperateForever(p, meet);
  const cheat = defectAgainstGrim(p, meet, delay);
  const shape: LeverShape = vsCoop && vsCheat ? 'solved' : vsCoop ? 'coordination' : cooperate >= cheat - 1e-9 && meet > 0 ? 'repeated-holds' : 'dilemma';
  return { shape, cooperate, cheat, gain: p.T - p.R };
}

export function changeTheGameLab(fine: number, meet: number, delay: number) {
  const o = leverOutcome(fine, meet, delay);
  const verdict: Record<LeverShape, string> = {
    solved: 'No dilemma left: with this fine, cooperating is the best move whatever the other side does.',
    coordination: 'A stag hunt: cooperating now answers cooperation, but cheating still answers cheating. Expectations decide.',
    'repeated-holds': 'Cooperation holds: what the next rounds are worth outweighs today’s gain from cheating.',
    dilemma: 'Still a dilemma: cheating pays. Raise the fine, make another round likelier, or make retaliation faster.',
  };
  return {
    stats: [
      { label: 'Gain from cheating today', value: fmt(o.gain, 2), tone: 'orange' as const },
      { label: 'Cooperate (from now on)', value: fmt(o.cooperate, 2), tone: 'blue' as const },
      { label: 'Cheat (from now on)', value: fmt(o.cheat, 2), tone: 'orange' as const },
    ],
    lines: [
      verdict[o.shape],
      meet === 0 ? 'With no next round, only the fine can change the answer.' : `Another round comes with probability ${pct(meet)}; cheating is noticed ${delay === 0 ? 'at once' : `${delay} round${delay === 1 ? '' : 's'} late`}.`,
    ],
  };
}

// ── Engines ─────────────────────────────────────────────────────────────────

export const L23_ENGINES: ScenarioEngine[] = [
  defineEngine({
    id: 'l23.a.fish-counters',
    version: 1,
    play: choicePlay({ kind: 'choice', prompt: 'Which change do you make before next season?', options: FISH_POLICIES.map((p) => ({ id: p.id, label: p.label })), cta: 'Count the season' }, (choice) => {
      const policy = choice as FishPolicy;
      const truth = FISH.boats * FISH.landed;
      const { estimate, cost } = fishEstimate(policy);
      return {
        headline: `The scientists count ${estimate} fish. The boats really landed ${truth}.`,
        stats: [
          { label: 'Counting error', value: pct(fishError(policy)), tone: 'blue' },
          { label: 'Cost per year', value: String(cost), tone: 'amber' },
        ],
        lines: [
          policy === 'bigger-fine'
            ? 'Reports still decide who is fined, so every boat reports exactly the limit. A bigger fine makes the truth even more expensive to tell.'
            : policy === 'sonar'
              ? 'Sonar ignores the reports, so the boats’ incentive to shade them no longer matters — but it is costly and still misses a few fish.'
              : 'Telling the truth no longer costs a boat anything, so boats report what they landed. Surprise checks where numbers look odd keep the counter credible.',
          `A quota set from a count that is ${pct(fishError(policy))} too low lets the stock be overfished by that much every year.`,
        ],
      };
    }),
    solve: () => FISH_POLICIES.reduce((a, p) => (fishError(p.id) < fishError(a.id) ? p : a)).id,
  }),
  defineEngine({
    id: 'l23.b.superbug-teams',
    version: 1,
    play: choicePlay({ kind: 'choice', prompt: 'Which arrangement do you propose?', options: SUPERBUG_ARRANGEMENTS.map((a) => ({ id: a.id, label: a.label })), cta: 'See what the hospitals do' }, (choice) => {
      const a = choice as SuperbugArrangement;
      const o = superbugOutcome(a);
      return {
        headline: o.teams === 2 ? 'Both tracing teams are funded.' : o.teams === 0 ? 'Neither hospital funds a team.' : 'Only one tracing team is funded.',
        stats: [
          { label: 'Teams funded', value: `${o.teams} of 2`, tone: 'blue' },
          { label: 'Each hospital gets', value: fmt(o.each), tone: 'amber' },
        ],
        lines: [
          a === 'alone'
            ? 'A team costs its hospital 4 and brings it back only 3, whatever the other hospital does. Skipping is dominant for both.'
            : a === 'thanks'
              ? `A place on the list is worth ${THANKS_VALUE}: a team still costs 4 and returns only ${fmt(3 + THANKS_VALUE)}. Skipping is still dominant.`
              : 'Nobody chooses any more: the authority pools the money and runs both teams. Each hospital pays 4 and gets 6 back.',
          'With both teams funded, each hospital ends on 2 instead of 0.',
        ],
      };
    }),
    solve: () => SUPERBUG_ARRANGEMENTS.find((a) => superbugOutcome(a.id).teams === 2)?.id ?? 'none',
    visualGame: SUPERBUG,
  }),
  defineEngine({
    id: 'l23.c.leniency-letter',
    version: 1,
    play: matrixPlay({
      game: LENIENCY,
      learner: 'row',
      labels: { row: { stay: 'Stay in the cartel', confess: 'Confess first' }, col: { stay: 'stay in', confess: 'confess' } },
      names: { you: 'You', them: 'The other firm' },
      prompt: 'The letter has arrived. What does your firm do?',
      opponent: () => 'confess',
      opponentRule: 'Its rule (now revealed): pick whatever is better for it whatever you do — so it confesses.',
      extraLines: () => ['Before the letter, confessing saved nothing, so both firms stayed quiet. The regulator built this dilemma on purpose.'],
    }),
    solve: () => {
      const d = colDominance(LENIENCY);
      return d.kind === 'strict' ? d.action : 'none';
    },
    visualGame: LENIENCY,
  }),
];
