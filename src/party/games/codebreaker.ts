import { type PartyRules, type Seat, plural, pointsHeadline, rowsOf, seats, shuffled, topSeats, roundsProgress } from '../contract.ts';

/**
 * The Codebreaker for a table. Each round one player is the clue-giver: they alone see which TARGETS of the BOARD
 * words are targets and which is the trap. They say one clue word out loud and choose how many targets it fits (1–3).
 * The table then taps words together, up to that number + 1. A target scores 1 for the clue-giver and the table goes
 * on (or stops); a neutral word ends the turn; the trap costs TRAP points and ends it. Every player gives clues the
 * same number of times; the best clue-giver wins.
 */

export const BOARD = 12;
export const TARGETS = 3;
export const TRAP = 2;

export const WORDS = [
  'Shark', 'Anchor', 'Pearl', 'Crown', 'Throne', 'Castle', 'Knight', 'Sword', 'Volcano', 'Dragon', 'Candle', 'Torch',
  'Drum', 'Piano', 'Violin', 'Bell', 'Thunder', 'Eagle', 'Comet', 'Moon', 'Owl', 'Bat', 'Pine', 'Mushroom', 'Bear',
  'Wolf', 'Rocket', 'Cheetah', 'Snow', 'Glacier', 'Coffee', 'Honey', 'Mirror', 'Clock', 'Bridge', 'Train', 'Desert',
  'Island', 'Ghost', 'Mask', 'Diamond', 'Ladder', 'Rainbow', 'Spider', 'Garden', 'Pirate', 'Robot', 'Circus',
  'Lemon', 'Feather', 'Engine', 'Magnet', 'Lantern', 'Compass', 'Tiger', 'Cloud', 'Market', 'Wheel', 'Needle', 'Rose',
] as const;

export interface CodeRound {
  giver: Seat;
  board: string[];
  targets: number[];
  trap: number;
  number: number;
  picks: number[];
  found: number;
  trapped: boolean;
}

export interface CodeGame {
  players: string[];
  seed: number;
  first: Seat;
  total: number;
  board: string[];
  targets: number[];
  trap: number;
  stage: 'clue' | 'guess' | 'reveal' | 'over';
  number: number;
  picks: number[];
  history: CodeRound[];
}

export type CodeAction = { kind: 'clue'; number: number } | { kind: 'guess'; word: number } | { kind: 'stop' } | { kind: 'next' };

export const giverOf = (g: { players: string[]; first: Seat }, round: number) => (g.first + round) % g.players.length;
export const codeRounds = (n: number) => (n <= 3 ? 2 * n : n);

function deal(seed: number, round: number): Pick<CodeGame, 'board' | 'targets' | 'trap'> {
  const board = shuffled(WORDS.length, seed, 300 + round).slice(0, BOARD).map((i) => WORDS[i]);
  const key = shuffled(BOARD, seed, 400 + round);
  return { board, targets: key.slice(0, TARGETS).sort((a, b) => a - b), trap: key[TARGETS] };
}

export const foundNow = (g: CodeGame) => g.picks.filter((p) => g.targets.includes(p)).length;
/** The turn ends on a neutral word, the trap, all targets found, or the guess limit. */
function turnOver(g: CodeGame): boolean {
  const lastPick = g.picks[g.picks.length - 1];
  if (lastPick === undefined) return false;
  if (!g.targets.includes(lastPick)) return true;
  return foundNow(g) >= TARGETS || g.picks.length >= g.number + 1;
}

export function codeScores(g: CodeGame): number[] {
  const s = g.players.map(() => 0);
  for (const r of g.history) s[r.giver] += r.found - (r.trapped ? TRAP : 0);
  return s;
}

function close(g: CodeGame): CodeGame {
  const found = foundNow(g);
  const trapped = g.picks.includes(g.trap);
  const r: CodeRound = { giver: giverOf(g, g.history.length), board: g.board, targets: g.targets, trap: g.trap, number: g.number, picks: g.picks, found, trapped };
  return { ...g, history: [...g.history, r], stage: 'reveal' };
}

export const codebreakerRules: PartyRules<CodeGame, CodeAction> = {
  progress: (g) => roundsProgress(g.history.length, g.total, g.stage !== 'reveal' && g.stage !== 'over', 'Round', 'Everyone gives clues the same number of times. Most points wins.'),
  start(players, seed, first) {
    return { players: [...players], seed, first: first % players.length, total: codeRounds(players.length), ...deal(seed, 0), stage: 'clue', number: 0, picks: [], history: [] };
  },
  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'clue') return { kind: 'seat', seat: giverOf(g, g.history.length) };
    return { kind: 'table' };
  },
  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'clue') return seat === giverOf(g, g.history.length) && a.kind === 'clue' && Number.isInteger(a.number) && a.number >= 1 && a.number <= TARGETS ? null : 'Choose 1 to 3';
    if (seat !== null) return 'A table action';
    if (g.stage === 'reveal') return a.kind === 'next' ? null : 'Next round';
    if (a.kind === 'stop') return g.picks.length ? null : 'Make at least one guess';
    return a.kind === 'guess' && a.word >= 0 && a.word < BOARD && !g.picks.includes(a.word) ? null : 'Pick a word that’s still covered';
  },
  apply(g, _seat, a) {
    if (a.kind === 'clue') return { ...g, number: a.number, stage: 'guess', picks: [] };
    if (a.kind === 'guess') {
      const next = { ...g, picks: [...g.picks, a.word] };
      return turnOver(next) ? close(next) : next;
    }
    if (a.kind === 'stop') return close(g);
    if (g.history.length >= g.total) return { ...g, stage: 'over' };
    return { ...g, ...deal(g.seed, g.history.length), stage: 'clue', number: 0, picks: [] };
  },
  result(g) {
    const scores = codeScores(g);
    const found = g.history.reduce((t, r) => t + r.found, 0);
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `The table found ${found} of ${g.history.length * TARGETS} targets and hit the trap ${plural(g.history.filter((r) => r.trapped).length, 'time')}.`,
      unit: 'pts',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const mine = g.history.filter((r) => r.giver === seat);
    const found = mine.reduce((t, r) => t + r.found, 0);
    const ambitious = mine.filter((r) => r.number >= 2).length;
    return [
      `As clue-giver you got the table to ${found} of ${mine.length * TARGETS} targets.`,
      mine.some((r) => r.trapped) ? 'Your clue led the table into the trap — a clue can fit a word you didn’t mean.' : 'Your clues kept the table away from the trap.',
      ambitious ? `You went for 2 or more words ${plural(ambitious, 'time')}: bigger clues, bigger risks.` : 'You played it safe with one-word clues.',
    ];
  },
  moves(g) {
    if (g.stage === 'clue') return [1, 2, 3].map((number) => ({ seat: giverOf(g, g.history.length), action: { kind: 'clue' as const, number } }));
    if (g.stage === 'guess') {
      const open = seats(BOARD).filter((w) => !g.picks.includes(w));
      return [...open.slice(0, 4).map((word) => ({ seat: null, action: { kind: 'guess' as const, word } })), ...(g.picks.length ? [{ seat: null, action: { kind: 'stop' as const } }] : [])];
    }
    if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
    return [];
  },
};
