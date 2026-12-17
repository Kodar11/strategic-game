import { type PartyRules, type Seat, nameList, plural, rint, seats, shuffled, sum, topSeats, roundsProgress } from '../contract.ts';

/**
 * The Saboteur for a table of 4–8. Roles are dealt in secret: crew or Saboteur (two Saboteurs from 7 players, who know
 * each other). Each player has an energy budget for the whole game.
 *
 * Each mission: the leader (rotating) picks the team at the table, after the table has talked. Every team member then
 * plays a card in secret: 0–3 energy from their budget — or, for a Saboteur only, a Jam worth −1 that costs nothing.
 * Only the total is revealed. Total ≥ target: success (+2 to every crew member). Otherwise: failure (+2 to every
 * Saboteur). A low card from a crew member saving energy looks exactly like a jam.
 * After the last mission everyone votes in secret on who the Saboteur is. If the most-voted player is a Saboteur, the
 * crew gets +3 each; otherwise the Saboteurs do. Most points wins (a side wins together).
 */

export const MISSIONS = 5;
export const ENERGY = 10;
export const MAX_CARD = 3;
export const JAM = -1;
export const MISSION_POINTS = 2;
export const VOTE_POINTS = 3;

export const saboteursFor = (n: number) => (n >= 7 ? 2 : 1);
export const teamSize = (n: number) => ({ 4: 3, 5: 3, 6: 4, 7: 4, 8: 5 })[n as 4] ?? Math.ceil(n / 2) + 1;

export interface SabMission {
  leader: Seat;
  team: Seat[];
  target: number;
  cards: (number | null)[];
  total: number;
  success: boolean;
}

export interface SabGame {
  players: string[];
  seed: number;
  first: Seat;
  saboteurs: Seat[];
  energy: number[];
  stage: 'roles' | 'team' | 'cards' | 'reveal' | 'vote' | 'over';
  queue: Seat[];
  team: Seat[];
  cards: (number | null)[];
  history: SabMission[];
  votes: (Seat | null)[];
}

export type SabAction = { kind: 'seen' } | { kind: 'team'; members: Seat[] } | { kind: 'card'; value: number } | { kind: 'vote'; suspect: Seat } | { kind: 'next' };

export const leaderOf = (g: { players: string[]; first: Seat }, m: number) => (g.first + m) % g.players.length;
export const targetOf = (g: { players: string[]; seed: number }, m: number) => Math.round((rint(g.seed, 700, m, 5, 8) * teamSize(g.players.length)) / 3);
export const isSaboteur = (g: SabGame, s: Seat) => g.saboteurs.includes(s);
const rot = (g: SabGame) => seats(g.players.length).map((k) => (k + g.first) % g.players.length);

/** The player(s) with the most votes. */
export function mostVoted(g: SabGame): Seat[] {
  const tally = g.players.map(() => 0);
  for (const v of g.votes) if (v !== null) tally[v]++;
  return topSeats(tally);
}

/** The table convicts only a clear choice: a single most-voted player. */
export const caught = (g: SabGame) => {
  const top = mostVoted(g);
  return top.length === 1 && isSaboteur(g, top[0]);
};

export function sabScores(g: SabGame): number[] {
  return g.players.map((_, s) => {
    const sab = isSaboteur(g, s);
    let p = g.history.reduce((t, m) => t + (m.success !== sab ? MISSION_POINTS : 0), 0);
    if (g.stage === 'over') p += caught(g) !== sab ? VOTE_POINTS : 0;
    return p;
  });
}

export const saboteurRules: PartyRules<SabGame, SabAction> = {
  progress(g) {
    const ends = `${MISSIONS} missions, then a secret vote on who the Saboteur is.`;
    if (g.stage === 'vote' || g.stage === 'over') return { label: 'The final vote', aside: `All ${MISSIONS} missions done`, done: 1, ends };
    return roundsProgress(g.history.length, MISSIONS, g.stage !== 'reveal', 'Mission', ends);
  },
  start(players, seed, first) {
    const n = players.length;
    const saboteurs = shuffled(n, seed, 701).slice(0, saboteursFor(n)).sort((a, b) => a - b);
    const g: SabGame = { players: [...players], seed, first: first % n, saboteurs, energy: players.map(() => ENERGY), stage: 'roles', queue: [], team: [], cards: players.map(() => null), history: [], votes: players.map(() => null) };
    return { ...g, queue: rot(g) };
  },
  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'roles' || g.stage === 'cards' || g.stage === 'vote') return { kind: 'seat', seat: g.queue[0] };
    return { kind: 'table' };
  },
  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'roles') return seat === g.queue[0] && a.kind === 'seen' ? null : 'Hide and pass on';
    if (g.stage === 'cards') {
      if (seat !== g.queue[0] || a.kind !== 'card') return 'Not your turn';
      if (a.value === JAM) return isSaboteur(g, seat) ? null : 'Only a Saboteur can jam';
      return Number.isInteger(a.value) && a.value >= 0 && a.value <= Math.min(MAX_CARD, g.energy[seat]) ? null : 'Not enough energy';
    }
    if (g.stage === 'vote') return seat === g.queue[0] && a.kind === 'vote' && a.suspect !== seat && a.suspect >= 0 && a.suspect < g.players.length ? null : 'Vote for someone else';
    if (seat !== null) return 'A table action';
    if (g.stage === 'team') {
      if (a.kind !== 'team') return 'Pick the team';
      const ok = a.members.length === teamSize(g.players.length) && new Set(a.members).size === a.members.length && a.members.every((m) => m >= 0 && m < g.players.length);
      return ok ? null : `Pick ${teamSize(g.players.length)} players`;
    }
    return a.kind === 'next' ? null : 'Next';
  },
  apply(g, seat, a) {
    if (g.stage === 'roles') {
      const queue = g.queue.slice(1);
      return queue.length ? { ...g, queue } : { ...g, queue, stage: 'team' };
    }
    if (a.kind === 'team') {
      const team = [...a.members].sort((x, y) => x - y);
      return { ...g, team, stage: 'cards', cards: g.players.map(() => null), queue: rot(g).filter((s) => team.includes(s)) };
    }
    if (a.kind === 'card' && seat !== null) {
      const cards = g.cards.map((c, i) => (i === seat ? a.value : c));
      const energy = g.energy.map((e, i) => (i === seat && a.value > 0 ? e - a.value : e));
      const queue = g.queue.slice(1);
      if (queue.length) return { ...g, cards, energy, queue };
      const m = g.history.length;
      const total = sum(cards.map((c) => c ?? 0));
      const target = targetOf(g, m);
      const mission: SabMission = { leader: leaderOf(g, m), team: g.team, target, cards, total, success: total >= target };
      return { ...g, cards, energy, queue, history: [...g.history, mission], stage: 'reveal' };
    }
    if (a.kind === 'vote' && seat !== null) {
      const votes = g.votes.map((v, i) => (i === seat ? a.suspect : v));
      const queue = g.queue.slice(1);
      return queue.length ? { ...g, votes, queue } : { ...g, votes, queue, stage: 'over' };
    }
    // Next after a reveal.
    if (g.history.length >= MISSIONS) return { ...g, stage: 'vote', queue: rot(g) };
    return { ...g, stage: 'team', team: [] };
  },
  result(g) {
    const scores = sabScores(g);
    const names = g.saboteurs.map((s) => g.players[s]);
    const crewWin = scores[seats(g.players.length).find((s) => !isSaboteur(g, s))!] > scores[g.saboteurs[0]];
    const tie = scores[seats(g.players.length).find((s) => !isSaboteur(g, s))!] === scores[g.saboteurs[0]];
    const ok = g.history.filter((m) => m.success).length;
    return {
      headline: tie ? 'A draw between crew and Saboteur' : crewWin ? 'The crew wins' : g.saboteurs.length > 1 ? 'The Saboteurs win' : 'The Saboteur wins',
      detail: `${ok} of ${MISSIONS} missions succeeded. The table ${caught(g) ? 'caught' : 'missed'} ${nameList(names)}.`,
      unit: 'pts',
      rows: scores.map((score, seat) => ({ seat, score, note: `${isSaboteur(g, seat) ? 'Saboteur' : 'Crew'} · ${score} pts` })),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const played = g.history.filter((m) => m.team.includes(seat));
    const voters = g.votes.filter((v) => v === seat).length;
    const myVote = g.votes[seat];
    if (isSaboteur(g, seat)) {
      const jams = played.filter((m) => m.cards[seat] === JAM).length;
      return [`You were ${g.saboteurs.length > 1 ? 'a' : 'the'} Saboteur. You jammed ${jams} of the ${plural(played.length, 'mission')} you were on.`, `${plural(voters, 'player')} voted for you${caught(g) ? ' — and the table caught you' : ''}.`];
    }
    const spent = ENERGY - g.energy[seat];
    return [
      `You were crew. You spent ${spent} of ${ENERGY} energy on ${plural(played.length, 'mission')}.`,
      myVote !== null ? `You voted for ${g.players[myVote]}${isSaboteur(g, myVote) ? ' — right' : ' — wrong'}.` : '',
      voters ? `${plural(voters, 'player')} suspected you.` : 'Nobody suspected you.',
    ].filter(Boolean);
  },
  moves(g) {
    if (g.stage === 'roles') return [{ seat: g.queue[0], action: { kind: 'seen' } }];
    if (g.stage === 'team') {
      const n = g.players.length;
      const k = teamSize(n);
      const l = leaderOf(g, g.history.length);
      return [0, 1].map((off) => ({ seat: null, action: { kind: 'team' as const, members: seats(k).map((i) => (l + i + off) % n) } }));
    }
    if (g.stage === 'cards') {
      const s = g.queue[0];
      const opts = [0, Math.min(2, g.energy[s]), Math.min(MAX_CARD, g.energy[s])];
      return [...new Set(opts)].map((value) => ({ seat: s, action: { kind: 'card' as const, value } })).concat(isSaboteur(g, s) ? [{ seat: s, action: { kind: 'card', value: JAM } }] : []);
    }
    if (g.stage === 'vote') {
      const s = g.queue[0];
      return seats(g.players.length).filter((x) => x !== s).slice(0, 3).map((suspect) => ({ seat: s, action: { kind: 'vote' as const, suspect } }));
    }
    if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
    return [];
  },
};
