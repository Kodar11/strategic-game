import { type ComponentType, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { LeaveGuard } from '@/src/components/game/LeaveGuard';
import { track } from '@/src/observability';
import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Eye, EyeOff, X } from '@/src/components/ui/icons';
import type { PartyGameId } from '@/src/party/catalog';
import type { Progress, Seat } from '@/src/party/contract';
import { PARTY_RULES } from '@/src/party/rules';
import { haptic } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';
import { Avatar, type BoardProps, PlayerChoice } from './kit';
import { PARTY_BOARDS } from './registry';
import { PartyResults } from './Results';

/**
 * Runs any Party game: asks the rules what happens next and shows the hand-off, a player's private screen, the table
 * screen or the results. Private screens always open behind "Pass the phone to …", except when the same player is
 * already holding the phone or the game has no secrets.
 */
export function PartyTable({ game, players, seed, first }: { game: PartyGameId; players: string[]; seed: number; first: Seat }) {
  const rules = PARTY_RULES[game];
  const boards = PARTY_BOARDS[game];
  const [state, setState] = useState(() => rules.start(players, seed, first));
  const [holder, setHolder] = useState<Seat | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Counts actions, so each screen starts with fresh local state (a stepper, a selection).
  const [moves, setMoves] = useState(0);
  const [peek, setPeek] = useState<{ seat: Seat | null; open: boolean } | null>(null);
  const step = rules.step(state);
  const [startedAt] = useState(() => Date.now());

  useEffect(() => {
    track('party_game_started', { game_id: game, players: players.length });
  }, [game, players.length, seed]);

  const act = (seat: Seat | null) => (a: unknown) => {
    const problem = rules.validate(state, seat, a);
    if (problem) {
      setError(problem);
      return;
    }
    haptic.commit();
    const next = rules.apply(state, seat, a);
    const nextStep = rules.step(next);
    setError(null);
    setState(next);
    setMoves((m) => m + 1);
    if (!(nextStep.kind === 'seat' && nextStep.seat === seat)) setHolder(null);
  };

  if (step.kind === 'over') return <PartyResults game={game} state={state} players={players} seed={seed} first={first} startedAt={startedAt} />;

  const guard = (
    <>
      <LeaveGuard started over={false} body="This party game isn’t saved. If you leave now, it ends." />
      <ProgressStrip p={rules.progress(state)} />
    </>
  );
  const err = error ? (
    <AppText variant="small" color={colors.rivalText} align="center" accessibilityLiveRegion="polite">
      {error}
    </AppText>
  ) : null;

  // Peek: a player checks their own secret during a table screen.
  if (peek && boards.Peek) {
    const Peek = boards.Peek;
    const close = () => setPeek(null);
    if (peek.seat === null) {
      return (
        <View style={{ gap: space.md }}>
          {guard}
          <AppText variant="heading">Who wants to check their secret?</AppText>
          <PlayerChoice names={players} options={players.map((_, i) => i)} onPick={(s) => setPeek({ seat: s, open: false })} />
          <Button label="Back to the table" variant="secondary" icon={X} iconPosition="left" onPress={close} />
        </View>
      );
    }
    if (!peek.open)
      return (
        <View style={{ gap: space.md }}>
          {guard}
          <Handoff name={players[peek.seat]} seat={peek.seat} onOpen={() => setPeek({ ...peek, open: true })} />
        </View>
      );
    return (
      <View style={{ gap: space.md }}>
        {guard}
        <Peek state={state} names={players} seat={peek.seat} />
        <Button label="Hide it" icon={EyeOff} iconPosition="left" onPress={close} />
      </View>
    );
  }

  if (step.kind === 'seat') {
    const Board = boards.Private as ComponentType<BoardProps<unknown, unknown>>;
    if (!step.open && holder !== step.seat) {
      return (
        <View style={{ gap: space.md }}>
          {guard}
          <Handoff
            name={players[step.seat]}
            seat={step.seat}
            onOpen={() => {
              haptic.select();
              setHolder(step.seat);
            }}
          />
        </View>
      );
    }
    return (
      <View style={{ gap: space.md }}>
        {guard}
        {step.open ? (
          <View style={styles.turn}>
            <Avatar name={players[step.seat]} seat={step.seat} size={28} />
            <AppText variant="bodyStrong">{players[step.seat]}’s turn</AppText>
          </View>
        ) : null}
        <Board key={moves} state={state} names={players} seat={step.seat} act={act(step.seat)} />
        {err}
      </View>
    );
  }

  const Table = boards.Table as ComponentType<BoardProps<unknown, unknown>>;
  return (
    <View style={{ gap: space.md }}>
      {guard}
      <Table key={moves} state={state} names={players} seat={null} act={act(null)} />
      {err}
      {boards.Peek ? <Button label="Check my secret" variant="ghost" icon={Eye} iconPosition="left" compact onPress={() => setPeek({ seat: null, open: false })} style={{ alignSelf: 'center' }} /> : null}
    </View>
  );
}

/** Where the match stands: "Round 2 of 6 · 4 rounds after this", a bar, and how the game ends. Public on every screen. */
function ProgressStrip({ p }: { p: Progress }) {
  return (
    <View style={styles.progress} accessible accessibilityLabel={`${p.label}. ${p.aside}. ${p.ends}`}>
      <View style={styles.progressTop}>
        <AppText variant="bodyStrong">{p.label}</AppText>
        <AppText variant="small" color={colors.textMuted} style={{ flexShrink: 1 }} align="right">
          {p.aside}
        </AppText>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.round(Math.max(0.03, p.done) * 100)}%` }]} />
      </View>
      <AppText variant="caption" color={colors.textFaint}>
        {p.ends}
      </AppText>
    </View>
  );
}

/** "Pass the phone to Asha. Everyone else, look away." */
export function Handoff({ name, seat, onOpen }: { name: string; seat: Seat; onOpen: () => void }) {
  return (
    <View style={styles.handoff}>
      <EyeOff size={28} color={colors.textMuted} />
      <AppText variant="small" color={colors.textMuted} align="center">
        Pass the phone to
      </AppText>
      <View style={styles.turn}>
        <Avatar name={name} seat={seat} size={36} />
        <AppText variant="title" align="center">
          {name}
        </AppText>
      </View>
      <AppText variant="caption" color={colors.textFaint} align="center">
        Everyone else, look away.
      </AppText>
      <Button label={`I’m ${name}`} icon={Eye} onPress={onOpen} style={{ alignSelf: 'stretch' }} />
    </View>
  );
}

const styles = StyleSheet.create({
  handoff: { alignItems: 'center', gap: space.sm, padding: space.xl, borderRadius: radius.xl, backgroundColor: colors.bgRaised, borderWidth: 1, borderColor: colors.border },
  turn: { flexDirection: 'row', alignItems: 'center', gap: space.sm, justifyContent: 'center' },
  progress: { gap: space.xs, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  progressTop: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: space.sm },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.bgRaised, overflow: 'hidden', marginVertical: space.xxs },
  fill: { height: 6, borderRadius: 3, backgroundColor: colors.primary },
});
