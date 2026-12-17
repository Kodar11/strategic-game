import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Card';
import { ArrowRight, Moon, Sun } from '@/src/components/ui/icons';
import { Slider } from '@/src/components/ui/Slider';
import { OptionButton } from '@/src/features/daily-mix/ui';
import type { Seat } from '@/src/party/contract';
import { type TraitorsAction, type TraitorsGame, chooser } from '@/src/party/games/traitors';
import { potScores, twoThirdsScores } from '@/src/party/games/simple';
import type { SecretAction, SecretGame } from '@/src/party/games/secret-rounds';
import { type GuessRound, POT_COINS, type PotRound, fellowTraitors, victims } from '@/src/party/party';
import { colors, space } from '@/src/theme/tokens';
import { Body, type BoardProps, Heading, HideButton, Kicker, Line, Public, Secret, Tally } from '../kit';

// ── Shared: the "next round" button under a reveal ────────────────────────────

export function NextButton<A>({ act, last, next = { kind: 'next' } as A, label }: { act: (a: A) => void; last: boolean; next?: A; label?: string }) {
  return <Button label={label ?? (last ? 'See the results' : 'Next round')} icon={ArrowRight} onPress={() => act(next)} />;
}

// ── The Traitors ─────────────────────────────────────────────────────────────

function RoleCard({ g, seat, names }: { g: TraitorsGame; seat: Seat; names: string[] }) {
  const traitor = g.t.roles[seat] === 'traitor';
  const fellows = fellowTraitors(g.t, seat).map((i) => names[i]);
  return (
    <Secret tone={traitor ? colors.rival : colors.primary}>
      <Kicker color={traitor ? colors.rivalText : colors.primaryText}>Your role</Kicker>
      <AppText variant="title">{traitor ? 'Traitor' : 'Faithful'}</AppText>
      <Body>{traitor ? `Each night you remove one Faithful. By day, blend in.${fellows.length ? ` Your fellow Traitor: ${fellows.join(', ')}.` : ''}` : 'Find the Traitors. By day, argue, accuse, and vote one player out.'}</Body>
    </Secret>
  );
}

export function TraitorsPrivate({ state: g, seat, names, act }: BoardProps<TraitorsGame, TraitorsAction>) {
  const s = seat!;
  if (g.stage === 'roles') {
    return (
      <View style={{ gap: space.md }}>
        <RoleCard g={g} seat={s} names={names} />
        <HideButton onPress={() => act({ kind: 'seen' })} />
      </View>
    );
  }
  const pick = chooser(g);
  if (g.t.roles[s] !== 'traitor') {
    return (
      <Secret>
        <Moon size={22} color={colors.textMuted} />
        <Heading>You’re asleep</Heading>
        <Body>Take a moment, so nobody can tell who was choosing. Then hide and pass on.</Body>
        <HideButton onPress={() => act({ kind: 'seen' })} />
      </Secret>
    );
  }
  if (s !== pick) {
    return (
      <Secret tone={colors.rival}>
        <Heading>Your partner chooses tonight</Heading>
        <Body>{g.target !== null ? `${names[pick!]} chose ${names[g.target]}.` : `${names[pick!]} picks tonight’s target.`} Hide and pass on.</Body>
        <HideButton onPress={() => act({ kind: 'seen' })} />
      </Secret>
    );
  }
  return (
    <Secret tone={colors.rival}>
      <Heading color={colors.rivalText}>Choose tonight’s target</Heading>
      {victims(g.t).map((v) => (
        <OptionButton key={v} label={names[v]} onPress={() => act({ kind: 'target', victim: v })} />
      ))}
    </Secret>
  );
}

function LastFate({ g, names }: { g: TraitorsGame; names: string[] }) {
  const last = g.t.last;
  if (!last) return null;
  const name = names[last.player];
  return (
    <AppText variant="bodyStrong" color={last.role === 'traitor' ? colors.rivalText : colors.text}>
      {last.kind === 'murdered' ? `${name} was removed in the night. They were Faithful.` : `${name} was banished. They were ${last.role === 'traitor' ? 'a Traitor' : 'Faithful'}.`}
    </AppText>
  );
}

export function TraitorsTable({ state: g, names, act }: BoardProps<TraitorsGame, TraitorsAction>) {
  const alive = names.map((_, i) => i).filter((i) => g.t.alive[i]);
  if (g.stage === 'morning') {
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Sun size={24} color={colors.insight} />
          <LastFate g={g} names={names} />
        </Public>
        <NextButton act={act} last={false} label={`Start day ${g.t.round}`} />
      </View>
    );
  }
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The day vote</Kicker>
        {g.t.last?.kind === 'banished' ? <LastFate g={g} names={names} /> : null}
        <Heading>Talk it out, then vote</Heading>
        <Body>Discuss who might be a Traitor. When the table agrees — or by a show of hands — tap the player to banish. Their role is revealed.</Body>
        <Badge label={`${alive.length} still in`} style={{ alignSelf: 'flex-start' }} />
      </Public>
      {alive.map((i) => (
        <OptionButton key={i} label={`Banish ${names[i]}`} onPress={() => act({ kind: 'banish', player: i })} />
      ))}
    </View>
  );
}

export function TraitorsPeek({ state, seat, names }: { state: TraitorsGame; seat: Seat; names: string[] }) {
  return <RoleCard g={state} seat={seat} names={names} />;
}

// ── Two-Thirds ───────────────────────────────────────────────────────────────

type TwoThirds = SecretGame<number, GuessRound, null>;

export function TwoThirdsPrivate({ act }: BoardProps<TwoThirds, SecretAction<number>>) {
  const [v, setV] = useState(50);
  return (
    <Secret>
      <Heading>Pick a number from 0 to 100</Heading>
      <Body>Closest to two-thirds of everyone’s average scores a point.</Body>
      <AppText variant="number" align="center" color={colors.primaryText} tabular>
        {v}
      </AppText>
      <Slider value={v} min={0} max={100} step={1} onChange={setV} label="Your number" hideLabel showValue={false} />
      <Button label={`Lock in ${v}`} onPress={() => act({ kind: 'pick', choice: v })} />
    </Secret>
  );
}

export function TwoThirdsTable({ state: g, names, act }: BoardProps<TwoThirds, SecretAction<number>>) {
  const last = g.history[g.history.length - 1];
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The reveal</Kicker>
        <Heading>
          Average {last.average.toFixed(1)} → target {last.target.toFixed(1)}
        </Heading>
        <Body>Closest: {last.winners.map((i) => `${names[i]} (${last.guesses[i]})`).join(', ')}</Body>
        {names
          .map((_, i) => i)
          .sort((a, b) => last.guesses[a] - last.guesses[b])
          .map((i) => (
            <Line key={i} seat={i} name={names[i]} value={String(last.guesses[i])} tone={last.winners.includes(i) ? colors.insight : undefined} />
          ))}
      </Public>
      <Tally names={names} scores={twoThirdsScores(names.length, g.history)} unit="pts" />
      <NextButton act={act} last={g.history.length >= g.total} />
    </View>
  );
}

// ── The Pot ──────────────────────────────────────────────────────────────────

type Pot = SecretGame<boolean, PotRound & { share: boolean[] }, null>;

export function PotPrivate({ act }: BoardProps<Pot, SecretAction<boolean>>) {
  return (
    <Secret>
      <Heading>Your {POT_COINS} coins</Heading>
      <Body>Coins in the pot are doubled and shared equally by everyone. Coins you keep are yours alone.</Body>
      <OptionButton label="Put them in the pot" onPress={() => act({ kind: 'pick', choice: true })} />
      <OptionButton label="Keep them" onPress={() => act({ kind: 'pick', choice: false })} />
    </Secret>
  );
}

export function PotTable({ state: g, names, act }: BoardProps<Pot, SecretAction<boolean>>) {
  const last = g.history[g.history.length - 1];
  const n = names.length;
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The reveal</Kicker>
        <Heading>
          {last.shared} of {n} shared
        </Heading>
        <Body>{last.shared === n ? `Everyone shared: ${POT_COINS * 2} coins each — the best the table can do.` : last.shared === 0 ? `Nobody shared: ${POT_COINS} coins each. Everyone could have had ${POT_COINS * 2}.` : `Sharers got ${Math.min(...last.payout)}, keepers got ${Math.max(...last.payout)}. Who kept? The phone won’t say.`}</Body>
      </Public>
      <Tally names={names} scores={potScores(n, g.history)} unit="coins" />
      <NextButton act={act} last={g.history.length >= g.total} />
    </View>
  );
}
