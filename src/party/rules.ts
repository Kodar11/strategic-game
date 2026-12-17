import type { PartyGameId } from './catalog.ts';
import type { AnyRules } from './contract.ts';
import { bluffRules } from './games/bluff.ts';
import { codebreakerRules } from './games/codebreaker.ts';
import { auctionRules, commonsRules, cooperationRules } from './games/economy.ts';
import { gambitRules } from './games/gambit.ts';
import { liarsDiceRules } from './games/liars-dice.ts';
import { coalitionRules, ultimatumRules } from './games/negotiate.ts';
import { powerPlayRules } from './games/power-play.ts';
import { saboteurRules } from './games/saboteur.ts';
import { potRules, travelersRules, twoThirdsRules } from './games/simple.ts';
import { traitorsRules } from './games/traitors.ts';

/** Every Party game's rules, by id. Pure: the screens add their boards in src/features/party. */
export const PARTY_RULES: Record<PartyGameId, AnyRules> = {
  'liars-dice': liarsDiceRules,
  traitors: traitorsRules,
  codebreaker: codebreakerRules,
  bluff: bluffRules,
  saboteur: saboteurRules,
  'power-play': powerPlayRules,
  coalition: coalitionRules,
  'two-thirds': twoThirdsRules,
  ultimatum: ultimatumRules,
  auction: auctionRules,
  pot: potRules,
  commons: commonsRules,
  travelers: travelersRules,
  cooperation: cooperationRules,
  gambit: gambitRules,
};
