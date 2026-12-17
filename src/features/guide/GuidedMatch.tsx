import { type Href, router } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ARENA } from '@/src/arena/catalog';
import { isArenaId } from '@/src/arena/core';
import { arenaEngine } from '@/src/arena/registry';
import { AppText } from '@/src/components/ui/AppText';
import { Backdrop } from '@/src/components/ui/Backdrop';
import { VsBar, portraitFor } from '@/src/components/game/stage/VsBar';
import { StageLive } from '@/src/components/game/stage/GameTable';
import { Button, IconButton } from '@/src/components/ui/Button';
import { Check, CircleCheck, Play, RotateCcw, X } from '@/src/components/ui/icons';
import { type SpotlightHandle, SpotlightProvider } from '@/src/components/ui/Spotlight';
import { GAMES } from '@/src/games/catalog';
import type { GameId } from '@/src/games/core';
import { engineFor } from '@/src/games/registry';
import { type GuideRun, acknowledge, bodyOf, move, phaseOf, startRun } from '@/src/guide/core';
import type { ClassicGuideState } from '@/src/guide/engines';
import type { GuideId } from '@/src/guide/ids';
import { GUIDES, MOVE_ON, guideEngine } from '@/src/guide/scripts';
import { ARENA_TINT, ArenaArt } from '@/src/features/arena/ui/parts';
import { TEAM_GAMES } from '@/src/features/arena/ui/library';
import { GameArt } from '@/src/features/games/ui/GameArt';
import { track } from '@/src/observability';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { MAX_CONTENT_WIDTH, colors, radius, space } from '@/src/theme/tokens';
import { CoachPanel, type CoachContent } from './CoachPanel';
import { GuideBoard } from './GuideBoard';
import { useGuides } from './store';

/**
 * How the guide was opened. `first_play`: Play on a game the player has never played — `next` is that match.
 * `replay`: from How to Play. `offer`: accepted before a Tournament, Gauntlet or Party game — going back returns there.
 */
export type GuideSource = 'first_play' | 'replay' | 'offer';

export function guideInfo(id: GuideId): { title: string; rules: readonly string[]; tint: string; art: (size: number) => ReactNode; team: boolean } {
  if (isArenaId(id)) {
    const g = ARENA[id];
    return { title: g.title, rules: g.rules, tint: ARENA_TINT[id].fg, art: (size) => <ArenaArt game={id} size={size} />, team: TEAM_GAMES.has(id) };
  }
  const g = GAMES[id as GameId];
  return { title: g.title, rules: g.rules, tint: colors.primaryText, art: (size) => <GameArt game={id as GameId} size={size} />, team: false };
}

type Stage = 'intro' | 'play';

export function GuidedMatch({ id, source, next }: { id: GuideId; source: GuideSource; next: Href | null }) {
  const insets = useSafeAreaInsets();
  const info = guideInfo(id);
  const def = GUIDES[id];
  const script = def.script;
  const [stage, setStage] = useState<Stage>('intro');
  // A replay remounts the match with a fresh run (same setup: every replay is the same lesson).
  const [attempt, setAttempt] = useState(0);
  const startedAt = useRef(0);

  useEffect(() => {
    void useGuides.getState().load();
  }, []);

  const leave = () => {
    if (next) router.replace(next);
    else if (router.canGoBack()) router.back();
    else router.replace(isArenaId(id) ? { pathname: '/arena/[gameId]', params: { gameId: id } } : { pathname: '/games/[gameId]', params: { gameId: id } });
  };
  const skip = (at: 'intro' | 'playing', step: number) => {
    useGuides.getState().mark(id, 'skipped');
    track('guide_skipped', { game_id: id, source, at, step });
    leave();
  };
  const start = () => {
    startedAt.current = Date.now();
    track('guide_started', { game_id: id, source });
    setStage('play');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop />
      {stage === 'intro' ? (
        <Intro id={id} source={source} info={info} goal={script.goal} tools={script.tools} onStart={start} onSkip={() => skip('intro', 0)} topInset={insets.top} bottomInset={insets.bottom} />
      ) : (
        <Playing
          key={attempt}
          id={id}
          source={source}
          info={info}
          next={next}
          startedAt={startedAt}
          onSkip={(step) => skip('playing', step)}
          onReplay={() => {
            startedAt.current = Date.now();
            setAttempt((a) => a + 1);
          }}
          onLeave={leave}
          topInset={insets.top}
          bottomInset={insets.bottom}
        />
      )}
    </View>
  );
}

function Intro({ id, source, info, goal, tools, onStart, onSkip, topInset, bottomInset }: { id: GuideId; source: GuideSource; info: ReturnType<typeof guideInfo>; goal: string; tools: string[]; onStart: () => void; onSkip: () => void; topInset: number; bottomInset: number }) {
  const reduced = useMotionReduced();
  return (
    <ScrollView contentContainerStyle={{ padding: space.lg, paddingTop: topInset + space.md, paddingBottom: bottomInset + space.huge, flexGrow: 1 }}>
      <View style={[styles.column, { flex: 1 }]}>
        <View style={{ flexDirection: 'row' }}>
          <IconButton icon={X} label="Close" onPress={source === 'first_play' ? onSkip : () => (router.canGoBack() ? router.back() : onSkip())} />
        </View>
        <Animated.View entering={reduced ? undefined : FadeIn.duration(260)} style={{ gap: space.xl, flex: 1, justifyContent: 'center' }}>
          <View style={{ alignItems: 'center', gap: space.md }}>
            {info.art(96)}
            <AppText variant="overline" color={info.tint} align="center">
              {source === 'replay' ? 'Guided match' : 'Your first match'}
            </AppText>
            <AppText variant="title" align="center" accessibilityRole="header">
              {info.title}
            </AppText>
            <AppText color={colors.textBody} align="center">
              A short match {info.team ? 'with a bot teammate' : 'against a bot'}. Each move is explained as it comes up.
            </AppText>
          </View>

          <View style={styles.goal}>
            <AppText variant="overline" color={colors.insight}>
              The goal
            </AppText>
            <AppText variant="bodyStrong">{goal}</AppText>
          </View>

          <View style={{ gap: space.sm }}>
            <AppText variant="overline" color={colors.textMuted}>
              What you’ll use
            </AppText>
            <View style={styles.chips}>
              {tools.map((t) => (
                <View key={t} style={styles.chip}>
                  <AppText variant="caption" color={colors.textBody}>
                    {t}
                  </AppText>
                </View>
              ))}
            </View>
          </View>

          <AppText variant="caption" color={colors.textMuted} align="center">
            About a minute · Practice: nothing is recorded{'\n'}It teaches how to play. How to win is yours to work out.
          </AppText>
        </Animated.View>

        <View style={{ gap: space.sm, marginTop: space.xl }}>
          <Button label="Start" icon={Play} onPress={onStart} />
          <Button label={source === 'replay' ? 'Not now' : 'Skip — I know how to play'} variant="ghost" onPress={source === 'replay' ? () => (router.canGoBack() ? router.back() : onSkip()) : onSkip} />
        </View>
      </View>
    </ScrollView>
  );
}

function Playing({
  id,
  source,
  info,
  next,
  startedAt,
  onSkip,
  onReplay,
  onLeave,
  topInset,
  bottomInset,
}: {
  id: GuideId;
  source: GuideSource;
  info: ReturnType<typeof guideInfo>;
  next: Href | null;
  startedAt: { current: number };
  onSkip: (step: number) => void;
  onReplay: () => void;
  onLeave: () => void;
  topInset: number;
  bottomInset: number;
}) {
  const script = GUIDES[id].script;
  const engine = useMemo(() => guideEngine(id), [id]);
  const [run, setRun] = useState<GuideRun<unknown>>(() => startRun(engine));
  const latest = useRef(run);
  const [nudge, setNudge] = useState<string | null>(null);
  // Remounted after a refused move, so a board that marked the move as made ("Locked in") resets.
  const [boardKey, setBoardKey] = useState(0);
  // The coach panel's height, and whether it was folded when measured: the fit check waits for the height that
  // matches the panel on screen, so it never scrolls for a panel that is about to change.
  const [panel, setPanel] = useState({ height: 220, folded: false });
  const panelHeight = panel.height;
  const scroll = useRef<ScrollView>(null);
  const scrollY = useRef(0);
  const completed = useRef(false);
  // What the last taught move did (script.recap), shown in the coach panel until the next move or "Got it".
  const [recap, setRecap] = useState<string | null>(null);
  // The action-step panel folds to its task line for a moment whose glowing control wouldn't fit above it; tapping
  // it unfolds it for that moment.
  const [foldedFor, setFoldedFor] = useState<string | null>(null);
  const unfoldedFor = useRef<string | null>(null);
  const spotlight = useRef<SpotlightHandle | null>(null);
  const bindSpotlight = useCallback((h: SpotlightHandle | null) => {
    spotlight.current = h;
  }, []);
  const { height: windowHeight } = useWindowDimensions();

  const phase = phaseOf(engine, script, run);
  const over = phase.kind === 'done';
  const steps = script.steps.length;
  const current = phase.kind === 'step' ? script.steps[phase.index] : null;
  // While a step waits for the board to move on, only the way forward glows.
  const focus = current?.expect && phase.kind === 'step' ? (phase.waiting ? WAITING_FOCUS : current.focus) : undefined;
  // A new moment to point at: a new step, a new board state, or a board reset after a refused move.
  const moment = `${phase.kind === 'step' ? phase.index : phase.kind}:${run.done.length}:${boardKey}:${engine.played(run.state)}`;
  const compact = foldedFor === moment;

  useEffect(() => {
    if (!over || completed.current) return;
    completed.current = true;
    useGuides.getState().mark(id, 'done');
    track('guide_completed', { game_id: id, source, duration_s: Math.round((Date.now() - startedAt.current) / 1000) });
    haptic.success();
    // Let the last reveal be seen, then bring the end card up.
    const t = setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 450);
    return () => clearTimeout(t);
  }, [over, id, source, startedAt]);


  // Bring the glowing control into sight between the header and the coach panel: fold the panel if the control is
  // hidden behind it, then scroll if it is still out of sight. Runs once the board has laid out for this moment, and
  // again after the panel changes height.
  useEffect(() => {
    if (!focus?.length || panel.folded !== compact) return;
    let cancelled = false;
    const t = setTimeout(() => {
      const nodes = spotlight.current?.nodes() ?? [];
      if (!nodes.length) return;
      const boxes: { top: number; bottom: number }[] = [];
      let pending = nodes.length;
      for (const n of nodes) {
        n.measureInWindow((_x, y, _w, h) => {
          if (h > 0) boxes.push({ top: y, bottom: y + h });
          if (--pending > 0 || cancelled || !boxes.length) return;
          const top = Math.min(...boxes.map((b) => b.top));
          const bottom = Math.max(...boxes.map((b) => b.bottom));
          const viewTop = topInset + 64;
          const viewBottom = windowHeight - panelHeight - space.md;
          if (bottom <= viewBottom && top >= viewTop) return;
          if (bottom > viewBottom && foldedFor !== moment && unfoldedFor.current !== moment) {
            setFoldedFor(moment); // measured again once the panel has folded
            return;
          }
          const down = bottom > viewBottom ? Math.min(bottom - viewBottom, Math.max(0, top - viewTop)) : top - viewTop;
          if (Math.abs(down) > 4) scroll.current?.scrollTo({ y: Math.max(0, scrollY.current + down), animated: true });
        });
      }
    }, 260);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [focus, moment, foldedFor, compact, panel, panelHeight, windowHeight, topInset]);

  const act = (a: unknown) => {
    const before = latest.current;
    const r = move(engine, script, before, a);
    if (r.outcome === 'blocked') {
      const p = phaseOf(engine, script, latest.current);
      const step = p.kind === 'step' ? script.steps[p.index] : null;
      setNudge(step?.task ? `Not that one yet — ${lower(step.task)}` : 'Read this first, then tap Got it — the board is yours after that.');
      setBoardKey((k) => k + 1);
      return;
    }
    if (r.outcome === 'illegal') {
      setNudge(r.why ?? null);
      return;
    }
    haptic.commit();
    latest.current = r.run;
    setRun(r.run);
    setNudge(null);
    // A taught move completes a step; say what it did. Moves in free play speak for themselves on the board.
    const taught = r.run.done.length > before.done.length;
    if (taught) setRecap(script.recap?.(before.state, r.run.state) ?? null);
    else if (phaseOf(engine, script, before).kind === 'step' && !script.passive?.(a)) setRecap(null);
    else if (phaseOf(engine, script, before).kind === 'free') setRecap(null);
  };

  const gotIt = () => {
    const nextRun = acknowledge(engine, script, latest.current);
    latest.current = nextRun;
    setRun(nextRun);
    setNudge(null);
    setRecap(null);
    haptic.select();
  };

  // Steps can come out of order (one waits for its moment while a later one fits now), so the counter shows progress.
  const shownStep = Math.min(run.done.length + 1, steps);
  const coach: CoachContent | null =
    phase.kind === 'step'
      ? script.steps[phase.index].expect
        ? { kind: 'action', step: shownStep, steps, title: script.steps[phase.index].title, body: bodyOf(script.steps[phase.index], run.state), task: script.steps[phase.index].task ?? '', waiting: phase.waiting, nudge, recap, compact }
        : { kind: 'info', step: shownStep, steps, title: script.steps[phase.index].title, body: bodyOf(script.steps[phase.index], run.state), nudge, recap }
      : phase.kind === 'free'
        ? { kind: 'free', rules: info.rules, recap }
        : null;

  const stepShown = phase.kind === 'step' ? phase.index + 1 : steps;

  return (
    <>
      <ScrollView
        ref={scroll}
        onScroll={(e) => {
          scrollY.current = e.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={32}
        contentContainerStyle={{ padding: space.lg, paddingTop: topInset + space.xs, paddingBottom: (coach ? panelHeight : bottomInset) + space.xl }} keyboardShouldPersistTaps="handled">
        <View style={styles.column}>
          <View style={styles.header}>
            <IconButton icon={X} label="Leave the guide" onPress={() => (over ? onLeave() : onSkip(stepShown))} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <AppText variant="bodyStrong" numberOfLines={1} accessibilityRole="header">
                {info.title}
              </AppText>
              <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
                Guided match · Practice
              </AppText>
            </View>
            {over ? null : <Button label="Skip" variant="ghost" compact onPress={() => onSkip(stepShown)} accessibilityHint="Leaves the guide. You can replay it from How to Play." />}
          </View>

          {(() => {
            const score = liveScore(id, run.state, info.team);
            return score ? <VsBar you={score.you} rival={score.rival} rivalName={score.rivalName} unit={score.unit} face={FIELD.has(id) ? 'field' : portraitFor(`guide:${id}`)} /> : null;
          })()}

          <SpotlightProvider focus={focus} bind={bindSpotlight}>
            <View key={boardKey}>
              <StageLive>
                <GuideBoard id={id} state={run.state} act={act} over={over} />
              </StageLive>
            </View>
          </SpotlightProvider>

          {over ? <EndCard id={id} info={info} state={run.state} source={source} next={next} onReplay={onReplay} onLeave={onLeave} /> : null}
        </View>
      </ScrollView>
      {coach ? (
        <View onLayout={(e) => setPanel({ height: e.nativeEvent.layout.height, folded: compact })} style={styles.panelHost} pointerEvents="box-none">
          <CoachPanel content={coach} onNext={gotIt} onExpand={() => {
            unfoldedFor.current = moment;
            setFoldedFor(null);
          }} bottomInset={bottomInset} />
        </View>
      ) : null}
    </>
  );
}

const WAITING_FOCUS = [MOVE_ON];

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Games that compare you with the best of several rivals (as the real match screen does). */
const FIELD = new Set<GuideId>(['auction', 'market', 'commons', 'coalition']);

/**
 * The running score, as the real match screen shows it. None for the team games and the Mole, whose real boards show
 * their own progress instead.
 */
function liveScore(id: GuideId, state: unknown, team: boolean): { you: number; rival: number; rivalName: string; unit?: string } | null {
  if (isArenaId(id)) {
    if (team || id === 'mole') return null;
    const res = arenaEngine(id).result(state);
    const field = FIELD.has(id);
    return { you: res.player, rival: field ? res.rival : res.standings.find((x) => !x.isPlayer)!.score, rivalName: field ? 'Best rival' : 'Opponent', unit: ARENA[id].unit };
  }
  const t = engineFor(id as GameId).totals((state as ClassicGuideState).rounds);
  return { you: t.player, rival: t.bot, rivalName: 'Bot' };
}

/** The practice score, in the game's own terms. Team games and the Mole report the shared or final result instead. */
function practiceLine(id: GuideId, state: unknown, team: boolean): string {
  const score = liveScore(id, state, team);
  if (!score) {
    const res = isArenaId(id) ? arenaEngine(id).result(state) : null;
    return res?.headline ? `${res.headline}.` : 'Match over.';
  }
  return `You ${score.you}${score.unit ? ` ${score.unit}` : ''} · ${score.rivalName.toLowerCase()} ${score.rival}`;
}

function EndCard({ id, info, state, source, next, onReplay, onLeave }: { id: GuideId; info: ReturnType<typeof guideInfo>; state: unknown; source: GuideSource; next: Href | null; onReplay: () => void; onLeave: () => void }) {
  const reduced = useMotionReduced();
  const script = GUIDES[id].script;
  const primary = source === 'first_play' && next ? 'Play your first real match' : source === 'offer' ? 'Back to your game' : 'Back to the game';
  return (
    <Animated.View entering={reduced ? undefined : FadeIn.duration(300)} style={styles.end}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <CircleCheck size={22} color={colors.success} strokeWidth={2.2} />
        <AppText variant="overline" color={colors.success}>
          Guide complete
        </AppText>
      </View>
      <AppText variant="title" accessibilityRole="header">
        You know how to play {info.title}.
      </AppText>
      <AppText variant="small" color={colors.textMuted} tabular>
        Practice result: {practiceLine(id, state, info.team)} — not recorded.
      </AppText>

      <View style={{ gap: space.xs }}>
        {script.tools.map((t) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
            <Check size={16} color={colors.success} strokeWidth={2.6} />
            <AppText variant="small" color={colors.textBody}>
              {t}
            </AppText>
          </View>
        ))}
      </View>

      <View style={styles.goal}>
        <AppText variant="overline" color={colors.insight}>
          In a real match
        </AppText>
        <AppText variant="small" color={colors.textBody}>
          {script.wrap}
        </AppText>
      </View>

      <View style={{ gap: space.sm }}>
        <Button label={primary} icon={source === 'first_play' && next ? Play : undefined} onPress={onLeave} />
        <Button label="Replay the guide" variant="secondary" icon={RotateCcw} iconPosition="left" onPress={onReplay} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  column: { maxWidth: MAX_CONTENT_WIDTH, width: '100%', alignSelf: 'center', gap: space.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  goal: { gap: space.xs, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.insightSoft, borderWidth: 1, borderColor: 'rgba(253,186,116,0.28)' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  chip: { paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.pill, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  end: { gap: space.md, padding: space.lg, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(74,222,128,0.3)' },
  panelHost: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
