import { type PartyRules, type Seat, plural, rnd, roundsProgress } from '../contract.ts';

/**
 * The Gambit for two players passing the phone. Board COLS × ROWS. The first player's three pieces start on row 0 and
 * move up; the second player's start on the top row and move down. A piece that reaches the far row is home: it leaves
 * the board and scores.
 *
 * On your turn, move one piece:
 * - Step (certain): one square forward or sideways into an empty square.
 * - Dash (DASH_P): two squares straight forward over an empty square into an empty one. If it fails, the piece stays.
 * - Strike (STRIKE_P): attack an enemy piece diagonally in front. Success: it is removed and you take its square.
 *   Failure: your piece is knocked back one square (if that square is free).
 * Each turn's luck is one seeded draw. Win: HOME_TO_WIN pieces home, or the other side has no pieces left on the board
 * and fewer home. At the turn limit: more home, then more pieces left, then more progress; otherwise a draw.
 */

export const COLS = 5;
export const ROWS = 6;
export const DASH_P = 0.5;
export const STRIKE_P = 0.55;
export const HOME_TO_WIN = 2;
export const TURN_LIMIT = 40;

export type MoveKind = 'step' | 'dash' | 'strike';

export interface Piece {
  side: 0 | 1;
  r: number;
  c: number;
}

export interface GMove {
  from: [number, number];
  to: [number, number];
  kind: MoveKind;
}

export interface GTurn {
  side: 0 | 1;
  move: GMove;
  ok: boolean;
}

export interface GambitGame {
  players: string[];
  seed: number;
  /** The seat playing side 0 (moves first). */
  first: Seat;
  pieces: Piece[];
  home: [number, number];
  turn: 0 | 1;
  log: GTurn[];
  over: boolean;
}

export type GambitAction = { kind: 'move'; move: GMove };

export const dir = (side: 0 | 1) => (side === 0 ? 1 : -1);
export const farRow = (side: 0 | 1) => (side === 0 ? ROWS - 1 : 0);
export const seatOfSide = (g: GambitGame, side: 0 | 1): Seat => (side === 0 ? g.first : 1 - g.first);
export const pieceAt = (g: GambitGame, r: number, c: number) => g.pieces.find((p) => p.r === r && p.c === c);
const onBoard = (r: number, c: number) => r >= 0 && r < ROWS && c >= 0 && c < COLS;

export function legalMoves(g: GambitGame, side: 0 | 1 = g.turn): GMove[] {
  const d = dir(side);
  const out: GMove[] = [];
  for (const p of g.pieces.filter((x) => x.side === side)) {
    const from: [number, number] = [p.r, p.c];
    for (const [dr, dc] of [
      [d, 0],
      [0, -1],
      [0, 1],
    ]) {
      const r = p.r + dr;
      const c = p.c + dc;
      if (onBoard(r, c) && !pieceAt(g, r, c)) out.push({ from, to: [r, c], kind: 'step' });
    }
    if (onBoard(p.r + 2 * d, p.c) && !pieceAt(g, p.r + d, p.c) && !pieceAt(g, p.r + 2 * d, p.c)) out.push({ from, to: [p.r + 2 * d, p.c], kind: 'dash' });
    for (const dc of [-1, 1]) {
      const e = pieceAt(g, p.r + d, p.c + dc);
      if (e && e.side !== side) out.push({ from, to: [e.r, e.c], kind: 'strike' });
    }
  }
  return out;
}

const same = (a: GMove, b: GMove) => a.kind === b.kind && a.from[0] === b.from[0] && a.from[1] === b.from[1] && a.to[0] === b.to[0] && a.to[1] === b.to[1];
export const progressOf = (g: GambitGame, side: 0 | 1) => g.pieces.filter((p) => p.side === side).reduce((t, p) => t + (side === 0 ? p.r : ROWS - 1 - p.r), 0);

/** The winning side, 'draw', or null while the game goes on. */
export function verdict(g: GambitGame): 0 | 1 | 'draw' | null {
  for (const s of [0, 1] as const) if (g.home[s] >= HOME_TO_WIN) return s;
  const left = [0, 1].map((s) => g.pieces.filter((p) => p.side === s).length);
  for (const s of [0, 1] as const) {
    const o = (1 - s) as 0 | 1;
    if (left[o] === 0 && g.home[o] < g.home[s]) return s;
  }
  if (left[0] === 0 && left[1] === 0) return g.home[0] === g.home[1] ? 'draw' : g.home[0] > g.home[1] ? 0 : 1;
  if (g.log.length < TURN_LIMIT && legalMoves(g).length) return null;
  const key = (s: 0 | 1) => [g.home[s], left[s], progressOf(g, s)];
  const [a, b] = [key(0), key(1)];
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i] ? 0 : 1;
  return 'draw';
}

/** Why the game ended the way it did. */
function decidedBy(g: GambitGame, v: 0 | 1 | 'draw' | null): string {
  const score = `${g.home[0]}–${g.home[1]} pieces home after ${plural(g.log.length, 'move')}.`;
  if (v === null || v === 'draw') return `${score} Dead level on every count.`;
  if (g.home[v] >= HOME_TO_WIN) return score;
  const left = [0, 1].map((s) => g.pieces.filter((p) => p.side === s).length);
  if (left[1 - v] === 0) return `${score} The other side had no pieces left.`;
  if (g.home[0] !== g.home[1]) return `${score} Time ran out; more pieces home wins.`;
  if (left[0] !== left[1]) return `${score} Time ran out with homes level: more pieces left on the board wins.`;
  return `${score} Time ran out with everything level: the side further up the board wins.`;
}

export const gambitRules: PartyRules<GambitGame, GambitAction> = {
  progress: (g) => roundsProgress(g.log.length, TURN_LIMIT, !g.over, 'Move', `${HOME_TO_WIN} pieces home wins. After move ${TURN_LIMIT}: most pieces home, then most left on the board.`),
  start(players, seed, first) {
    const pieces: Piece[] = [1, 2, 3].flatMap((c) => [
      { side: 0 as const, r: 0, c },
      { side: 1 as const, r: ROWS - 1, c },
    ]);
    return { players: [...players], seed, first: first % 2, pieces, home: [0, 0], turn: 0, log: [], over: false };
  },
  step(g) {
    return g.over ? { kind: 'over' } : { kind: 'seat', seat: seatOfSide(g, g.turn), open: true };
  },
  validate(g, seat, a) {
    if (g.over) return 'The game is over';
    if (seat !== seatOfSide(g, g.turn)) return 'Not your turn';
    return legalMoves(g).some((m) => same(m, a.move)) ? null : 'Not a legal move';
  },
  apply(g, _seat, a) {
    const m = a.move;
    const side = g.turn;
    const u = rnd(g.seed, 1000, g.log.length);
    const ok = m.kind === 'step' || (m.kind === 'dash' ? u < DASH_P : u < STRIKE_P);
    let pieces = g.pieces.map((p) => ({ ...p }));
    const home: [number, number] = [...g.home];
    const me = pieces.find((p) => p.r === m.from[0] && p.c === m.from[1])!;
    if (ok) {
      if (m.kind === 'strike') pieces = pieces.filter((p) => !(p.r === m.to[0] && p.c === m.to[1]));
      const mine = pieces.find((p) => p === me)!;
      mine.r = m.to[0];
      mine.c = m.to[1];
      if (mine.r === farRow(side)) {
        pieces = pieces.filter((p) => p !== mine);
        home[side] += 1;
      }
    } else if (m.kind === 'strike') {
      const r = me.r - dir(side);
      if (onBoard(r, me.c) && !pieces.some((p) => p.r === r && p.c === me.c)) me.r = r;
    }
    const next: GambitGame = { ...g, pieces, home, turn: (1 - side) as 0 | 1, log: [...g.log, { side, move: m, ok }] };
    return { ...next, over: verdict(next) !== null };
  },
  result(g) {
    const v = verdict(g);
    const winners = v === 'draw' || v === null ? [] : [seatOfSide(g, v)];
    return {
      headline: winners.length ? `${g.players[winners[0]]} wins` : 'A draw',
      detail: decidedBy(g, v),
      unit: 'home',
      rows: ([0, 1] as const).map((side) => ({ seat: seatOfSide(g, side), score: g.home[side] * 10 + (winners.includes(seatOfSide(g, side)) ? 100 : 0), note: `${g.home[side]} home · ${g.pieces.filter((x) => x.side === side).length} on the board` })),
      winners,
    };
  },
  recap(g, seat) {
    const side = (seat === g.first ? 0 : 1) as 0 | 1;
    const mine = g.log.filter((t) => t.side === side);
    const risky = mine.filter((t) => t.move.kind !== 'step');
    const paid = risky.filter((t) => t.ok).length;
    return [`${plural(mine.length, 'move')}: ${risky.length} risky, ${paid} of them paid off.`, risky.length > mine.length / 2 ? 'You gambled often — good odds still lose sometimes.' : 'You mostly took the sure step.'];
  },
  moves(g) {
    if (g.over) return [];
    return legalMoves(g).map((move) => ({ seat: seatOfSide(g, g.turn), action: { kind: 'move' as const, move } }));
  },
};
