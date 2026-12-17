import { useState } from 'react';

import type { ArenaGameId } from '@/src/arena/core';
import type { CoopAction, CoopState } from '@/src/arena/cooperation';
import type { GameId } from '@/src/games/core';
import { engineFor } from '@/src/games/registry';
import type { ClassicGuideState } from '@/src/guide/engines';
import type { GuideId } from '@/src/guide/ids';
import { GUIDES } from '@/src/guide/scripts';
import { isArenaId } from '@/src/arena/core';
import { AuctionBoard } from '@/src/features/arena/ui/AuctionBoard';
import { Decision, Reveal } from '@/src/features/arena/ui/CooperationMatch';
import { LIBRARY_BOARDS, TEAM_GAMES } from '@/src/features/arena/ui/library';
import { MarketBoard } from '@/src/features/arena/ui/MarketBoard';
import { SignalBoard } from '@/src/features/arena/ui/SignalBoard';
import { UltimatumGameBoard } from '@/src/features/arena/ui/UltimatumGameBoard';
import { Board } from '@/src/features/games/ui/Board';
import type { MatchView } from '@/src/features/games/useMatch';

/**
 * The game's real board, driven by the guided match instead of a recorded match. `act` goes through the guide's
 * gate (src/guide/core.ts), so a board never knows it is in a tutorial. `over`: the guided match has ended (the
 * match itself, or the guide's round cap), so the board shows its final state without controls.
 */
export function GuideBoard({ id, state, act, over }: { id: GuideId; state: unknown; act: (a: unknown) => void; over: boolean }) {
  if (isArenaId(id)) return <ArenaGuideBoard id={id} state={state} act={act} over={over} />;
  return <ClassicGuideBoard id={id as GameId} state={state as ClassicGuideState} act={act} over={over} />;
}

function ArenaGuideBoard({ id, state, act, over }: { id: ArenaGameId; state: any; act: (a: any) => void; over: boolean }) {
  const rivalName = TEAM_GAMES.has(id) ? 'Your teammate' : 'Your opponent';
  const props = { state, act, over, rivalName };
  if (id === 'cooperation') return <CoopGuideBoard state={state as CoopState} act={act} over={over} name={rivalName} />;
  const Library = LIBRARY_BOARDS[id as keyof typeof LIBRARY_BOARDS];
  if (Library) return <Library {...props} />;
  switch (id) {
    case 'ultimatum-game':
      return <UltimatumGameBoard {...props} />;
    case 'auction':
      return <AuctionBoard {...props} />;
    case 'market':
      return <MarketBoard {...props} />;
    case 'signal':
      return <SignalBoard {...props} />;
    default:
      return null;
  }
}

/** The Cooperation Game's decide-then-reveal pair, without the full match screen around it. */
function CoopGuideBoard({ state, act, over, name }: { state: CoopState; act: (a: CoopAction) => void; over: boolean; name: string }) {
  const played = state.rounds.length;
  const [acknowledged, setAcknowledged] = useState(played);
  if (played > acknowledged || (over && played > 0)) return <Reveal state={state} name={name} onNext={() => setAcknowledged(played)} hideNext={over} />;
  return <Decision key={played} state={state} name={name} onCommit={(move) => act({ move, round: played })} />;
}

function ClassicGuideBoard({ id, state, act, over }: { id: GameId; state: ClassicGuideState; act: (a: unknown) => void; over: boolean }) {
  const engine = engineFor(id);
  const g = GUIDES[id];
  const cap = g.script.cap ?? state.total;
  const totals = engine.totals(state.rounds);
  const view: MatchView = {
    mode: 'practice',
    game: id,
    bot: state.spec.bot,
    difficulty: 'easy',
    rounds: state.rounds,
    totalRounds: Math.min(cap, state.total),
    prompt: over ? null : engine.prompt(state.spec, state.rounds),
    done: over,
    totals,
    outcome: null,
    busy: false,
    error: null,
    play: act,
    server: null,
    seed: null,
    opponent: 'chosen',
    read: null,
  };
  return <Board view={view} />;
}
