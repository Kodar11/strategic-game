import { auctionPrompt } from '../arena/auction.ts';
import type { AnyArenaEngine, ArenaGameId, MatchLength, Setup } from '../arena/core.ts';
import { PRICE_MAX, PRICE_MIN } from '../arena/market.ts';
import { arenaEngine } from '../arena/registry.ts';
import { SIGNALS, signalPrompt } from '../arena/signal.ts';
import { ultPrompt } from '../arena/ultimatum-game.ts';
import type { GameId, MatchSpec } from '../games/core.ts';
import { RPS_MOVES } from '../games/rps.ts';
import { engineFor } from '../games/registry.ts';
import { ULT_PIE } from '../games/ultimatum.ts';
import type { GuideEngine } from './core.ts';

/**
 * Adapters from the two engine families to the guide's engine. A guided match is always practice: these never touch
 * records, uploads or the server.
 */

/** The fixed setup of an arena guided match: always the easiest level and the shortest length. */
export interface ArenaGuideSetup {
  persona: string;
  variant: string;
  seed: number;
  length?: MatchLength;
}

/** A legal-move sample for the five arena engines that don't list their moves. */
function arenaSample(id: ArenaGameId, s: any): unknown[] {
  switch (id) {
    case 'cooperation':
      return s.rounds.length >= s.total ? [] : [{ move: 'C', round: s.rounds.length }, { move: 'D', round: s.rounds.length }];
    case 'ultimatum-game': {
      const p = ultPrompt(s);
      if (!p) return [];
      return p.terms.proposer === 'player' ? [0, Math.floor(p.terms.pool / 2), p.terms.pool] : ['accept', 'reject'];
    }
    case 'auction': {
      const p = auctionPrompt(s);
      return p ? [0, Math.min(p.cash, p.lot.lo)] : [];
    }
    case 'market':
      return s.rounds.length >= s.total ? [] : [PRICE_MIN, 12, PRICE_MAX];
    case 'signal': {
      const p = signalPrompt(s);
      if (!p) return [];
      return p.role === 'send' ? [...SIGNALS] : [...(s.tested ? [] : ['investigate']), 'invest', 'pass'];
    }
    default:
      return [];
  }
}

export function arenaGuideEngine(id: ArenaGameId, g: ArenaGuideSetup): GuideEngine<any, any> & { engine: AnyArenaEngine; setup: Setup<string, string> } {
  const engine = arenaEngine(id);
  const setup: Setup<string, string> = { persona: g.persona, level: 'easy', length: g.length ?? 'short', variant: g.variant, seed: g.seed };
  return {
    engine,
    setup,
    create: () => engine.create(setup),
    validate: (s, a) => engine.validate(s, a),
    apply: (s, a) => engine.apply(s, a),
    isOver: (s) => engine.isOver(s),
    played: (s) => engine.played(s),
    moves: (s) => (engine.isOver(s) ? [] : engine.moves ? engine.moves(s) : arenaSample(id, s)),
  };
}

/** A classic game's guided match: the same rounds a practice match records, on the device. */
export interface ClassicGuideState {
  spec: MatchSpec;
  rounds: unknown[];
  total: number;
}

function classicSample(id: GameId, prompt: any): unknown[] {
  switch (id) {
    case 'rps':
      return [...RPS_MOVES];
    case 'split-steal':
      return ['split', 'steal'];
    case 'stag-hunt':
      return ['stag', 'hare'];
    case 'two-thirds':
      return [0, 33, 50, 100];
    case 'ultimatum':
      return prompt?.role === 'propose' ? [1, Math.floor(ULT_PIE / 2), 9] : ['accept', 'reject'];
  }
}

export function classicGuideEngine(id: GameId, bot: string, seed: number): GuideEngine<ClassicGuideState, unknown> {
  const engine = engineFor(id);
  const prompt = (s: ClassicGuideState) => engine.prompt(s.spec, s.rounds);
  return {
    create: () => ({ spec: { bot, difficulty: 'easy', seed }, rounds: [], total: engine.rounds }),
    validate: (s, a) => (s.rounds.length >= s.total ? 'The match is over.' : engine.parseMove(a, prompt(s)) === null ? 'That move isn’t available now.' : null),
    apply: (s, a) => ({ ...s, rounds: [...s.rounds, engine.resolve(s.spec, s.rounds, engine.parseMove(a, prompt(s)))] }),
    isOver: (s) => s.rounds.length >= s.total,
    played: (s) => s.rounds.length,
    moves: (s) => (s.rounds.length >= s.total ? [] : classicSample(id, prompt(s))),
  };
}
