import { ARENA_IDS, type ArenaGameId } from '../arena/core.ts';
import { GAME_IDS, type GameId } from '../games/core.ts';

/** Every game with a guided first match: all 23 (the 18 Strategy Arena games and the 5 classic games). */
export type GuideId = ArenaGameId | GameId;

export const GUIDE_IDS: readonly GuideId[] = [...ARENA_IDS, ...GAME_IDS];

export const isGuideId = (x: unknown): x is GuideId => typeof x === 'string' && (GUIDE_IDS as readonly string[]).includes(x);
