import type { ComponentType } from 'react';

import { Coins, Crown, Dice5, Drama, Fish, Gavel, Handshake, Hash, KeyRound, Landmark, Luggage, type LucideIcon, Scale, ShieldAlert, Swords, VenetianMask } from '@/src/components/ui/icons';
import type { PartyGameId } from '@/src/party/catalog';
import type { Seat } from '@/src/party/contract';
import { PotPrivate, PotTable, TraitorsPeek, TraitorsPrivate, TraitorsTable, TwoThirdsPrivate, TwoThirdsTable } from './boards/classic';
import { BluffPrivate, BluffTable, LiarsDicePrivate, LiarsDiceTable } from './boards/dice-bluff';
import { AuctionPrivate, AuctionTable, CommonsPrivate, CommonsTable, CooperationPrivate, CooperationTable, TravelersPrivate, TravelersTable } from './boards/economy';
import { GambitBoard } from './boards/gambit';
import { CoalitionPrivate, CoalitionTable, UltimatumPrivate, UltimatumTable } from './boards/negotiate';
import { PowerPlayPeek, PowerPlayPrivate, PowerPlayTable, SaboteurPeek, SaboteurPrivate, SaboteurTable } from './boards/roles';
import { CodebreakerPrivate, CodebreakerTable } from './boards/words';
import type { BoardProps } from './kit';

type Board = ComponentType<BoardProps<any, any>>;

export interface PartyBoards {
  icon: LucideIcon;
  /** A player's private screen (or, for games with no secrets, the shared board). */
  Private: Board;
  /** What the table sees: reveals, discussions, public decisions. */
  Table: Board;
  /** "Check my secret" during table screens, for games where players hold a secret. */
  Peek?: ComponentType<{ state: any; names: string[]; seat: Seat }>;
}

const none: Board = () => null;

/** The screens for each Party game. Adding a game: rules in src/party/games, catalog entry, and a line here. */
export const PARTY_BOARDS: Record<PartyGameId, PartyBoards> = {
  'liars-dice': { icon: Dice5, Private: LiarsDicePrivate, Table: LiarsDiceTable },
  traitors: { icon: Drama, Private: TraitorsPrivate, Table: TraitorsTable, Peek: TraitorsPeek },
  codebreaker: { icon: KeyRound, Private: CodebreakerPrivate, Table: CodebreakerTable },
  bluff: { icon: VenetianMask, Private: BluffPrivate, Table: BluffTable },
  saboteur: { icon: ShieldAlert, Private: SaboteurPrivate, Table: SaboteurTable, Peek: SaboteurPeek },
  'power-play': { icon: Crown, Private: PowerPlayPrivate, Table: PowerPlayTable, Peek: PowerPlayPeek },
  coalition: { icon: Landmark, Private: CoalitionPrivate, Table: CoalitionTable },
  'two-thirds': { icon: Hash, Private: TwoThirdsPrivate, Table: TwoThirdsTable },
  ultimatum: { icon: Scale, Private: UltimatumPrivate, Table: UltimatumTable },
  auction: { icon: Gavel, Private: AuctionPrivate, Table: AuctionTable },
  pot: { icon: Coins, Private: PotPrivate, Table: PotTable },
  commons: { icon: Fish, Private: CommonsPrivate, Table: CommonsTable },
  travelers: { icon: Luggage, Private: TravelersPrivate, Table: TravelersTable },
  cooperation: { icon: Handshake, Private: CooperationPrivate, Table: CooperationTable },
  gambit: { icon: Swords, Private: GambitBoard, Table: none },
};
