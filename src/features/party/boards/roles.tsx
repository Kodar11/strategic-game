import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Card';
import { OptionButton } from '@/src/features/daily-mix/ui';
import { type Seat, nameList, plural } from '@/src/party/contract';
import { CLAIM_OF, MOVE_NAME, type PowerAction, type PowerGame, type PowerMove, type PowerTurn, ROLE_NAME, WIN_COINS, inGame, living } from '@/src/party/games/power-play';
import { ENERGY, JAM, MAX_CARD, MISSIONS, type SabAction, type SabGame, isSaboteur, leaderOf, sabScores, targetOf, teamSize } from '@/src/party/games/saboteur';
import { colors, radius, space } from '@/src/theme/tokens';
import { Avatar, Body, type BoardProps, Chip, Heading, HideButton, Hint, Kicker, PlayerChoice, Public, Secret, Wrap } from '../kit';
import { NextButton } from './classic';

// ── The Saboteur ─────────────────────────────────────────────────────────────

function SabRole({ g, seat, names }: { g: SabGame; seat: Seat; names: string[] }) {
  const sab = isSaboteur(g, seat);
  const fellows = g.saboteurs.filter((s) => s !== seat).map((s) => names[s]);
  return (
    <Secret tone={sab ? colors.rival : colors.primary}>
      <Kicker color={sab ? colors.rivalText : colors.primaryText}>Your role</Kicker>
      <AppText variant="title">{sab ? 'Saboteur' : 'Crew'}</AppText>
      <Body>{sab ? `Make missions fail without being caught. You may play a Jam (−1) for free.${fellows.length ? ` Your fellow Saboteur: ${nameList(fellows)}.` : ''}` : 'Make missions succeed, and work out who is jamming them. Spend your energy wisely — it has to last.'}</Body>
      <Hint>
        Energy left: {g.energy[seat]} of {ENERGY}
      </Hint>
    </Secret>
  );
}

function MissionLog({ g, names }: { g: SabGame; names: string[] }) {
  if (!g.history.length) return null;
  return (
    <View style={{ gap: 4 }}>
      {g.history.map((m, i) => (
        <AppText key={i} variant="caption" color={m.success ? colors.success : colors.rivalText}>
          Mission {i + 1}: {m.total} of {m.target} {m.success ? '✓' : '✗'} · {m.team.map((s) => names[s]).join(', ')}
        </AppText>
      ))}
    </View>
  );
}

export function SaboteurPrivate({ state: g, seat, names, act }: BoardProps<SabGame, SabAction>) {
  const s = seat!;
  const [card, setCard] = useState<number | null>(null);
  const [suspect, setSuspect] = useState<Seat | null>(null);
  if (g.stage === 'roles') {
    return (
      <View style={{ gap: space.md }}>
        <SabRole g={g} seat={s} names={names} />
        <HideButton onPress={() => act({ kind: 'seen' })} />
      </View>
    );
  }
  if (g.stage === 'vote') {
    return (
      <Secret>
        <Heading>Who is the Saboteur?</Heading>
        <Body>Vote in secret. If the most-voted player is a Saboteur, the crew gets +3 each; otherwise the Saboteurs do.</Body>
        <MissionLog g={g} names={names} />
        <PlayerChoice names={names} options={names.map((_, i) => i).filter((i) => i !== s)} selected={suspect} onPick={setSuspect} />
        <Button label={suspect === null ? 'Pick a player' : `Vote for ${names[suspect]}`} disabled={suspect === null} onPress={() => suspect !== null && act({ kind: 'vote', suspect })} />
      </Secret>
    );
  }
  const m = g.history.length;
  const max = Math.min(MAX_CARD, g.energy[s]);
  return (
    <Secret tone={isSaboteur(g, s) ? colors.rival : colors.primary}>
      <Kicker color={isSaboteur(g, s) ? colors.rivalText : colors.primaryText}>
        Mission {m + 1} · you are {isSaboteur(g, s) ? 'the Saboteur' : 'crew'}
      </Kicker>
      <Heading>Play a card</Heading>
      <Body>
        Target {targetOf(g, m)} from a team of {g.team.length}. Only the total will be shown. You have {g.energy[s]} energy left for {plural(MISSIONS - m, 'mission')}.
      </Body>
      <Wrap>
        {Array.from({ length: max + 1 }, (_, v) => (
          <Chip key={v} label={`${v} energy`} on={card === v} onPress={() => setCard(v)} />
        ))}
        {isSaboteur(g, s) ? <Chip label="Jam (−1)" on={card === JAM} onPress={() => setCard(JAM)} tint={colors.rival} /> : null}
      </Wrap>
      <Button label={card === null ? 'Choose a card' : 'Play it'} disabled={card === null} onPress={() => card !== null && act({ kind: 'card', value: card })} />
    </Secret>
  );
}

export function SaboteurTable({ state: g, names, act }: BoardProps<SabGame, SabAction>) {
  const [team, setTeam] = useState<Seat[]>([]);
  const k = teamSize(names.length);
  const m = g.history.length;
  if (g.stage === 'team') {
    const leader = leaderOf(g, m);
    const toggle = (s: Seat) => setTeam((t) => (t.includes(s) ? t.filter((x) => x !== s) : t.length < k ? [...t, s] : t));
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Kicker>
            This mission needs {targetOf(g, m)} energy
          </Kicker>
          <Heading>{names[leader]} picks a team of {k}</Heading>
          <Body>Talk it over. The leader decides who goes — and who sits out.</Body>
          <MissionLog g={g} names={names} />
        </Public>
        <Wrap>
          {names.map((n, i) => (
            <Chip key={i} label={n} on={team.includes(i)} onPress={() => toggle(i)} />
          ))}
        </Wrap>
        <Button label={team.length === k ? 'Send this team' : `Pick ${k - team.length} more`} disabled={team.length !== k} onPress={() => act({ kind: 'team', members: team })} />
      </View>
    );
  }
  const last = g.history[m - 1];
  const crew = names.findIndex((_, i) => !isSaboteur(g, i));
  const scores = sabScores(g);
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The mission result</Kicker>
        <AppText variant="title" color={last.success ? colors.success : colors.rivalText}>
          {last.success ? 'Success' : 'Failed'}
        </AppText>
        <Heading>
          Total {last.total} of {last.target} needed
        </Heading>
        <Body>Team: {nameList(last.team.map((s) => names[s]))}. Was it a jam, or someone saving energy?</Body>
        <Badge label={`Crew ${scores[crew]} · Saboteur ${scores[g.saboteurs[0]]}`} style={{ alignSelf: 'flex-start' }} />
      </Public>
      <NextButton act={act} last={false} label={m >= MISSIONS ? 'Time to vote' : 'Next mission'} />
    </View>
  );
}

export function SaboteurPeek({ state, seat, names }: { state: SabGame; seat: Seat; names: string[] }) {
  return <SabRole g={state} seat={seat} names={names} />;
}

// ── The Power Play ───────────────────────────────────────────────────────────

function Hand({ g, seat }: { g: PowerGame; seat: Seat }) {
  return (
    <Wrap>
      {g.hands[seat].map((r, i) => (
        <View key={i} style={styles.card}>
          <AppText variant="bodyStrong">{ROLE_NAME[r]}</AppText>
        </View>
      ))}
      {g.lost[seat].map((r, i) => (
        <View key={`l${i}`} style={[styles.card, styles.lost]}>
          <AppText variant="small" color={colors.textFaint} style={{ textDecorationLine: 'line-through' }}>
            {ROLE_NAME[r]}
          </AppText>
        </View>
      ))}
    </Wrap>
  );
}

function TableStatus({ g, names }: { g: PowerGame; names: string[] }) {
  return (
    <View style={{ gap: 4 }}>
      {names.map((n, i) => (
        <View key={i} style={styles.status}>
          <Avatar name={n} seat={i} size={24} dim={!inGame(g, i)} />
          <AppText variant="small" style={{ flex: 1 }} color={inGame(g, i) ? colors.text : colors.textFaint}>
            {n}
          </AppText>
          <AppText variant="caption" color={colors.textMuted} tabular>
            {inGame(g, i) ? `${plural(g.hands[i].length, 'card')} · ${g.coins[i]} coins` : 'out'}
            {g.lost[i].length ? ` · lost ${g.lost[i].map((r) => ROLE_NAME[r]).join(', ')}` : ''}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const MOVE_LINE: Record<PowerMove, string> = { income: '+1 coin · no claim', treasury: 'Claim Treasurer · +3 coins', steal: 'Claim Thief · take 2 coins', foresight: 'Claim Oracle · see one of their cards' };

export function PowerPlayPrivate({ state: g, seat, names, act }: BoardProps<PowerGame, PowerAction>) {
  const s = seat!;
  const others = living(g).filter((x) => x !== s);
  const [target, setTarget] = useState<Seat | null>(others.length === 1 ? others[0] : null);
  if (g.stage === 'peek') {
    const t = g.cur!;
    return (
      <Secret tone={colors.accent}>
        <Kicker color={colors.accent}>Foresight</Kicker>
        <Heading>
          One of {names[t.target!]}’s cards: {ROLE_NAME[t.seen!]}
        </Heading>
        <Body>Only you know this. Remember it, then hide and pass on.</Body>
        <HideButton onPress={() => act({ kind: 'seen' })} />
      </Secret>
    );
  }
  const holds = (m: PowerMove) => m === 'income' || g.hands[s].includes(CLAIM_OF[m as Exclude<PowerMove, 'income'>]);
  return (
    <View style={{ gap: space.md }}>
      <Secret tone={colors.primary}>
        <Kicker color={colors.primaryText}>
          Your cards · {g.coins[s]} coins · first to {WIN_COINS} wins
        </Kicker>
        <Hand g={g} seat={s} />
      </Secret>
      <Public>
        <TableStatus g={g} names={names} />
      </Public>
      <Secret>
        <Heading>Your move</Heading>
        <Hint>Targets for Steal and Foresight:</Hint>
        <PlayerChoice names={names} options={others} selected={target} onPick={setTarget} />
        {(['income', 'treasury', 'steal', 'foresight'] as PowerMove[]).map((m) => {
          const needs = m === 'steal' || m === 'foresight';
          const disabled = needs && target === null;
          return (
            <Button
              key={m}
              label={`${MOVE_NAME[m]}${needs && target !== null ? ` · ${names[target]}` : ''}`}
              kicker={`${MOVE_LINE[m]}${m !== 'income' ? (holds(m) ? ' · you hold it' : ' · a bluff') : ''}`}
              variant={m === 'income' ? 'secondary' : 'primary'}
              disabled={disabled}
              onPress={() => act(needs ? { kind: 'move', move: m, target: target! } : { kind: 'move', move: m })}
            />
          );
        })}
      </Secret>
    </View>
  );
}

function describe(t: PowerTurn, names: string[]): string[] {
  const a = names[t.actor];
  const out: string[] = [];
  const claim = t.move === 'income' ? '' : ROLE_NAME[CLAIM_OF[t.move as Exclude<PowerMove, 'income'>]];
  if (t.challenger !== null) out.push(t.truthful ? `${names[t.challenger]} challenged — but ${a} really was the ${claim}.` : `${names[t.challenger]} challenged — ${a} was bluffing!`);
  if (t.blocked || t.blockChallenger !== null) {
    if (t.blockChallenger !== null) out.push(t.blockTruthful ? `${names[t.target!]} blocked as Guard; ${names[t.blockChallenger]} challenged, but the Guard was real.` : `${names[t.target!]} claimed Guard; ${names[t.blockChallenger]} challenged and exposed the bluff.`);
    else out.push(`${names[t.target!]} blocked as Guard. Nobody challenged.`);
  }
  for (const l of t.lost) out.push(`${names[l.seat]} lost a card: ${ROLE_NAME[l.role]}.`);
  if (t.succeeded) out.push(t.move === 'treasury' ? `${a} takes 3 coins.` : t.move === 'steal' ? `${a} steals ${t.stolen} from ${names[t.target!]}.` : `${a} looked at one of ${names[t.target!]}’s cards.`);
  else out.push(`${a}’s ${MOVE_NAME[t.move]} failed.`);
  return out;
}

export function PowerPlayTable({ state: g, names, act }: BoardProps<PowerGame, PowerAction>) {
  const t = g.cur!;
  const a = names[t.actor];
  if (g.stage === 'outcome') {
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Kicker>{a}’s turn</Kicker>
          {describe(t, names).map((line, i) => (
            <AppText key={i} variant={i === 0 ? 'bodyStrong' : 'small'} color={colors.textBody}>
              {line}
            </AppText>
          ))}
        </Public>
        <Public>
          <TableStatus g={g} names={names} />
        </Public>
        <NextButton act={act} last={false} label="Next turn" />
      </View>
    );
  }
  const claim = ROLE_NAME[CLAIM_OF[t.move as Exclude<PowerMove, 'income'>]];
  if (g.stage === 'block') {
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Kicker>{a} steals</Kicker>
          <Heading>{names[t.target!]}: block it by claiming Guard?</Heading>
          <Body>You don’t need to hold a Guard. Anyone can challenge the block.</Body>
        </Public>
        <OptionButton label={`${names[t.target!]} blocks (claims Guard)`} onPress={() => act({ kind: 'block' })} />
        <Button label="Let it happen" variant="secondary" onPress={() => act({ kind: 'allow' })} />
      </View>
    );
  }
  const claimant = g.stage === 'challenge' ? t.actor : t.target!;
  const what = g.stage === 'challenge' ? `${a} claims ${claim}${t.target !== null ? ` against ${names[t.target]}` : ''}` : `${names[t.target!]} claims Guard to block`;
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>Claim</Kicker>
        <Heading>{what}</Heading>
        <Body>Does anyone challenge? A wrong challenge costs the challenger a card; a right one costs {names[claimant]} a card.</Body>
      </Public>
      {living(g)
        .filter((s) => s !== claimant)
        .map((s) => (
          <OptionButton key={s} label={`${names[s]} challenges`} onPress={() => act({ kind: 'challenge', by: s })} />
        ))}
      <Button label="No challenge" variant="secondary" onPress={() => act({ kind: 'pass' })} />
    </View>
  );
}

export function PowerPlayPeek({ state, seat }: { state: PowerGame; seat: Seat; names: string[] }) {
  return (
    <Secret tone={colors.primary}>
      <Kicker color={colors.primaryText}>Your cards · {state.coins[seat]} coins</Kicker>
      <Hand g={state} seat={seat} />
    </Secret>
  );
}

const styles = StyleSheet.create({
  card: { paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.md, backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.borderStrong },
  lost: { backgroundColor: 'transparent', borderStyle: 'dashed' },
  status: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
