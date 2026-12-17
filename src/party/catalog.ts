/**
 * The Party mode games, in the order the setup screen lists them: the ones most groups reach for first come first.
 * Pure data, so tests and the Games tab can read it without React Native.
 */

export const PARTY_IDS = [
  'liars-dice',
  'traitors',
  'codebreaker',
  'bluff',
  'saboteur',
  'power-play',
  'coalition',
  'two-thirds',
  'ultimatum',
  'auction',
  'pot',
  'commons',
  'travelers',
  'cooperation',
  'gambit',
] as const;

export type PartyGameId = (typeof PARTY_IDS)[number];
export const isPartyGame = (x: unknown): x is PartyGameId => typeof x === 'string' && (PARTY_IDS as readonly string[]).includes(x);

export type PartyKind = 'bluff' | 'deduce' | 'words' | 'negotiate' | 'trust' | 'outguess' | 'race';
export const KIND_NAME: Record<PartyKind, string> = {
  bluff: 'Bluffing',
  deduce: 'Hidden roles',
  words: 'Word game',
  negotiate: 'Negotiation',
  trust: 'Trust',
  outguess: 'Out-think the room',
  race: 'Board race',
};

export interface PartyInfo {
  title: string;
  line: string;
  players: [number, number];
  minutes: string;
  kind: PartyKind;
  /** The lesson behind it ("The idea behind it" on the results screen). */
  lesson?: string;
  /** The rules in three lines, shown before the first game. */
  howTo: [string, string, string];
}

export const PARTY_INFO: Record<PartyGameId, PartyInfo> = {
  'liars-dice': {
    title: 'Liar’s Dice',
    line: 'Hidden dice, rising bids, and one word: “Liar!”',
    players: [2, 6],
    minutes: '10–20 min',
    kind: 'bluff',
    lesson: 'bayesian-uncertainty',
    howTo: [
      'Everyone rolls in secret. On your turn, look at your dice and bid on the whole table: “at least three 5s”.',
      'Raise the bid (more dice, or the same number of a higher face), or call “Liar!” on the last one.',
      'All dice are shown. A wrong call or a false bid costs a die. Last player with dice wins.',
    ],
  },
  traitors: {
    title: 'The Traitors',
    line: 'Someone at the table is lying. Find them before they find you.',
    players: [4, 10],
    minutes: '15–25 min',
    kind: 'deduce',
    howTo: [
      'Everyone gets a secret role: Faithful or Traitor.',
      'By day the table argues and banishes one player. By night the Traitors remove one Faithful.',
      'The Faithful win when every Traitor is gone; the Traitors win once they match the Faithful.',
    ],
  },
  codebreaker: {
    title: 'The Codebreaker',
    line: 'One word, out loud. Will the table hear what you meant?',
    players: [3, 10],
    minutes: '10–20 min',
    kind: 'words',
    lesson: 'coordination-problem',
    howTo: [
      'Each turn one player secretly sees which 3 of the 12 words are targets, and which word is the trap.',
      'They say one clue word out loud and pick how many targets it fits. No other hints!',
      'The table taps words together. Targets score for the clue-giver; the trap costs 2. Best clue-giver wins.',
    ],
  },
  bluff: {
    title: 'Bluff',
    line: 'Push your luck, claim what your tokens are worth. Believe it — or call it.',
    players: [2, 6],
    minutes: '10–15 min',
    kind: 'bluff',
    lesson: 'signaling',
    howTo: [
      'On your turn draw tokens in secret: Gold 3, Silver 1, Stone 0. Draw more if you dare — a Crack ends your turn with nothing.',
      'Claim what your tokens are worth. Anyone at the table can call it.',
      'Caught bluffing: you lose 2, the caller gains 3. An honest claim that’s called: you score, the caller loses 2.',
    ],
  },
  saboteur: {
    title: 'The Saboteur',
    line: 'The missions keep failing. Someone is jamming them.',
    players: [4, 8],
    minutes: '15–20 min',
    kind: 'deduce',
    lesson: 'incentive-shift',
    howTo: [
      'Secret roles: crew or Saboteur. Each mission the leader benches players; the team plays energy cards in secret.',
      'Only the total is shown. The Saboteur can play a Jam (−1). Low energy looks the same as a jam.',
      'Successful missions score for the crew, failures for the Saboteur. At the end everyone votes on who it was.',
    ],
  },
  'power-play': {
    title: 'The Power Play',
    line: 'Claim any role — whether you hold it or not.',
    players: [2, 6],
    minutes: '10–20 min',
    kind: 'bluff',
    lesson: 'credibility',
    howTo: [
      'You hold two secret role cards and 2 coins. On your turn take 1 coin, or claim a role to act: Treasurer +3, Thief steals 2, Oracle peeks at a card.',
      'You don’t need the role you claim. Anyone may challenge. A liar loses a card; a wrong challenger loses one.',
      'Lose both cards and you’re out. Last one standing, or first to 10 coins, wins.',
    ],
  },
  coalition: {
    title: 'The Coalition',
    line: 'A prize each round, and you need a majority to take it.',
    players: [3, 5],
    minutes: '10–20 min',
    kind: 'negotiate',
    lesson: 'coalitions',
    howTo: [
      'Each party gets a share of the seats. Each round one party proposes a coalition with a majority and splits 12 points.',
      'Talk, promise, threaten — out loud. Then the members vote in secret.',
      'Everyone in the coalition must accept or nobody gets anything. Most points wins.',
    ],
  },
  'two-thirds': {
    title: 'Two-Thirds',
    line: 'Guess two-thirds of everyone’s average. Out-think the room.',
    players: [3, 10],
    minutes: '5 min',
    kind: 'outguess',
    lesson: 'strategy-detective',
    howTo: [
      'Everyone secretly picks a number from 0 to 100.',
      'The target is two-thirds of the average of all the numbers.',
      'Closest scores a point. Three rounds.',
    ],
  },
  ultimatum: {
    title: 'The Ultimatum',
    line: 'One offer. Take it or leave it — and nobody gets anything.',
    players: [2, 8],
    minutes: '10 min',
    kind: 'negotiate',
    lesson: 'bargaining',
    howTo: [
      'Each round one player splits a pot of tokens with the next player, in secret.',
      'The other player sees the offer and accepts or rejects it, also in secret.',
      'Accept: the split happens. Reject: both get nothing. Most tokens wins.',
    ],
  },
  auction: {
    title: 'The Auction House',
    line: 'Bid in secret on lots nobody knows the true value of.',
    players: [3, 6],
    minutes: '10–15 min',
    kind: 'outguess',
    lesson: 'auctions',
    howTo: [
      'Each lot has a true value. Everyone sees their own private estimate of it — close, but not exact.',
      'Everyone bids in secret. The highest bid wins the lot and pays its bid.',
      'Profit is the true value minus your bid — it can be negative. Most profit wins.',
    ],
  },
  pot: {
    title: 'The Pot',
    line: 'Share and everyone gains. Keep and you gain more — unless everyone keeps.',
    players: [3, 10],
    minutes: '5–10 min',
    kind: 'trust',
    lesson: 'cooperation-trap',
    howTo: [
      'Each round everyone secretly keeps their 10 coins or puts them in the pot.',
      'The pot is doubled and shared equally by everyone.',
      'Only how many shared is shown — never who. Five rounds; most coins wins.',
    ],
  },
  commons: {
    title: 'The Commons',
    line: 'Everyone fishes the same lake. Take more today, or leave fish for tomorrow.',
    players: [3, 8],
    minutes: '10 min',
    kind: 'trust',
    lesson: 'repeated-cooperation',
    howTo: [
      'Each round every boat secretly decides how many fish to take, 0 to 10.',
      'The lake regrows between rounds — fastest when it’s half full. Below a tenth it collapses for good.',
      'If the lake survives, the fish left are shared out at the end. If it collapses, everybody loses.',
    ],
  },
  travelers: {
    title: 'The Traveler’s Dilemma',
    line: 'Everyone claims for the same lost bag. The airline pays the lowest claim.',
    players: [2, 8],
    minutes: '5–10 min',
    kind: 'outguess',
    lesson: 'iterated-dominance',
    howTo: [
      'Everyone secretly claims 2 to 20 for an identical lost bag.',
      'Everyone is paid the lowest claim. The lowest claimers get +2 for honesty; everyone above them −2.',
      'Undercutting always looks smarter. Five rounds; most money wins.',
    ],
  },
  cooperation: {
    title: 'The Cooperation Game',
    line: 'Pair up, round after round. Trust your partner — or betray them.',
    players: [2, 8],
    minutes: '10 min',
    kind: 'trust',
    lesson: 'repeated-cooperation',
    howTo: [
      'Each round you’re paired with someone. You both secretly choose: Cooperate or Betray.',
      'Both cooperate: 3 each. Both betray: 1 each. Betray a cooperator: you get 5, they get 0.',
      'Everyone meets everyone. At the end you see who trusted whom. Most points wins.',
    ],
  },
  gambit: {
    title: 'The Gambit',
    line: 'Race three pieces home. Sure steps, or risky leaps and strikes?',
    players: [2, 2],
    minutes: '10 min',
    kind: 'race',
    lesson: 'bayesian-uncertainty',
    howTo: [
      'Each side races three pieces across the board. Two pieces home wins.',
      'Step one square for sure, Dash two squares (50 %), or Strike an enemy diagonally ahead (55 %).',
      'A failed strike knocks your piece back. No secrets — just pass the phone.',
    ],
  },
};

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 10;

export const fits = (game: PartyGameId, n: number) => n >= PARTY_INFO[game].players[0] && n <= PARTY_INFO[game].players[1];
