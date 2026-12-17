import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { MessageScreen } from '@/src/components/ui/MessageScreen';
import { DailyFrame } from '@/src/features/daily-mix/ui';
import { PartyTable } from '@/src/features/party/PartyTable';
import { useParty } from '@/src/features/party/store';
import { PARTY_INFO, type PartyGameId, fits, isPartyGame } from '@/src/party/catalog';
import { newSeed } from '@/src/party/contract';

/** Plays one Party game. `first` is who starts (it moves one seat on with each "Play again"). */
export default function PartyPlayScreen() {
  const { game, again, first } = useLocalSearchParams<{ game?: string; again?: string; first?: string }>();
  const players = useParty((s) => s.players);
  if (!isPartyGame(game) || !fits(game, players.length)) return <MessageScreen title="Set up the party first" body="Add the players and pick a game on the Party mode screen." />;
  const start = Math.max(0, Math.min(players.length - 1, Number(first) || 0));
  return (
    <DailyFrame title={PARTY_INFO[game].title} overline="Party mode">
      {/* `again` changes on "Play again", so the game starts over from a clean state. */}
      <Match key={again ?? '0'} game={game} players={players} first={start} />
    </DailyFrame>
  );
}

function Match({ game, players, first }: { game: PartyGameId; players: string[]; first: number }) {
  const [seed] = useState(newSeed);
  return <PartyTable game={game} players={players} seed={seed} first={first} />;
}
