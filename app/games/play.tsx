import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/src/components/ui/AppText';
import { Backdrop } from '@/src/components/ui/Backdrop';
import { Button } from '@/src/components/ui/Button';
import { ListOrdered } from '@/src/components/ui/icons';
import { NewStars } from '@/src/features/mastery/RivalDossiers';
import { RehearsalNote, ResumedNote } from '@/src/features/resume/ResumedNote';
import { GuideGate } from '@/src/features/guide/GuideOffer';
import { cleanParams, contextOf, slotOf, useResume } from '@/src/features/resume/store';
import { type SaveTarget, useMatchSaver, useSavedMatch } from '@/src/features/resume/useMatchSaver';
import { MatchHeader } from '@/src/components/game/MatchChrome';
import { GameTable } from '@/src/components/game/stage/GameTable';
import { MatchEndHero } from '@/src/components/game/stage/MatchEndHero';
import { FinalRoundBanner } from '@/src/components/game/stage/fx';
import { VsBar } from '@/src/components/game/stage/VsBar';
import { GAME_TINT } from '@/src/features/games/ui/GameArt';
import { useRivalFace } from '@/src/features/games/useRivalFace';
import { MatchLog } from '@/src/components/game/MatchLog';
import { SignInRequiredScreen, useIsGuest } from '@/src/components/auth/SignInRequired';
import { MessageScreen } from '@/src/components/ui/MessageScreen';
import { toDataError } from '@/src/data/errors';
import { type ChallengeView, type ClassicServerMatch, type ServerMatch, isClassicMatch } from '@/src/data/games';
import { gamesRepo, useGames } from '@/src/data/games-session';
import { DIFFICULTY_LABEL, GAMES, personality } from '@/src/games/catalog';
import { type GameId, isDifficulty, isGameId } from '@/src/games/core';
import { ENGINES, engineFor } from '@/src/games/registry';
import { MYSTERY_NAME } from '@/src/games/rps-insight';
import type { RpsRound } from '@/src/games/rps';
import { type MatchView, usePracticeMatch, useServerMatch } from '@/src/features/games/useMatch';
import { track, useGameTelemetry } from '@/src/observability';
import { Board } from '@/src/features/games/ui/Board';
import { ordinal } from '@/src/games/competition';
import { Panel } from '@/src/features/games/ui/parts';
import { ResultPanel } from '@/src/features/games/ui/ResultPanel';
import { RpsReveal, RpsRounds } from '@/src/features/games/ui/RpsReveal';
import { ClassicReveal } from '@/src/features/games/ui/ClassicReveal';
import { GauntletResult } from '@/src/features/tournament/ui/GauntletResult';
import { GameReview } from '@/src/features/review/GameReview';
import { reviewClassic } from '@/src/review/review';
import { ReadOpponentPanel } from '@/src/features/games/ui/ReadOpponentPanel';
import { TournamentHint } from '@/src/features/tournament/ui/TournamentHint';
import { TournamentThought } from '@/src/features/tournament/ui/TournamentThought';
import { classicDebrief } from '@/src/features/tournament/reveal';
import { TournamentResult } from '@/src/features/tournament/ui/TournamentResult';
import { RepeatDone, RepeatPanel } from '@/src/features/repeat/RepeatPanel';
import { useRepeat } from '@/src/features/repeat/useRepeat';
import { CLASSIC_REPEAT } from '@/src/repeat/classic';
import { NO_REPEAT } from '@/src/repeat/plan';
import { ProLockedScreen } from '@/src/features/monetization/ProGate';
import { gameLocked } from '@/src/monetization/rules';
import { useAccess } from '@/src/monetization/store';
import { MAX_CONTENT_WIDTH, colors, space } from '@/src/theme/tokens';

/** `t`: a tournament match id (src/features/tournament): the result is recorded there and its reveal shown. */
type Params = { game?: string; bot?: string; difficulty?: string; opponent?: string; mode?: string; competitionId?: string; token?: string; n?: string; t?: string; r?: string; g?: string };

/**
 * Playing a match. Practice (`game`, `bot`, `difficulty`) runs on the device; any game with
 * `opponent=mystery` instead of a bot picks a hidden opponent on the device, so it never appears in the URL. `mode=competition` and
 * `mode=challenge` start — or resume — a match on the server, which decides the bot's moves and the score.
 */
export default function PlayScreen() {
  const p = useLocalSearchParams<Params>();
  const guest = useIsGuest();
  const access = useAccess();
  // Competition and friend-challenge matches are scored on the server under the player's account.
  if (guest && ((p.mode === 'competition' && p.competitionId) || (p.mode === 'challenge' && p.token)))
    return (
      <SignInRequiredScreen
        title={p.mode === 'competition' ? 'Game of the Week' : 'Friend challenge'}
        body="Ranked and challenge matches are scored on our server under your account. Sign in with Google to play — practice games work without an account."
      />
    );
  if (p.mode === 'competition' && p.competitionId) return <ServerLoader key={`c:${p.competitionId}:${p.n ?? ""}`} start={() => gamesRepo.startCompetitionMatch(p.competitionId!)} />;
  if (p.mode === 'challenge' && p.token) return <ServerLoader key={`t:${p.token}`} start={() => gamesRepo.startChallengeMatch(p.token!)} />;
  const mystery = p.opponent === 'mystery';
  if (!isGameId(p.game) || !isDifficulty(p.difficulty) || (!mystery && (!p.bot || !ENGINES[p.game].bots.includes(p.bot)))) {
    return <MessageScreen title="Game not found" body="That game, opponent or difficulty isn’t available." />;
  }
  const bot = mystery ? null : p.bot!;
  const tournament = typeof p.t === 'string' && p.t ? p.t : undefined;
  const gauntlet = typeof p.g === 'string' && p.g ? p.g : undefined;
  // Practice from the library only: Tournament matches and Gauntlet bouts are governed by their stage.
  if (!tournament && !gauntlet && gameLocked(access, 'classic', p.game)) {
    return <ProLockedScreen feature="game" itemId={p.game} kicker="Practice" title={GAMES[p.game].title} body="The starter games are free to practise. Pro opens every game and every rival, at every level." />;
  }
  const target: SaveTarget = { system: 'classic', game: p.game, context: contextOf(p), params: cleanParams({ game: p.game, bot: mystery ? undefined : p.bot, opponent: mystery ? 'mystery' : undefined, difficulty: p.difficulty, t: p.t, r: p.r, g: p.g }) };
  return <Practice key={`${p.game}:${bot ?? 'mystery'}:${p.difficulty}`} target={target} game={p.game} bot={bot} difficulty={p.difficulty} tournament={tournament} replay={p.r === '1'} gauntlet={gauntlet} />;
}

/** `bot` null: a mystery opponent. */
function Practice({ target, ...props }: { target: SaveTarget; game: GameId; bot: string | null; difficulty: 'easy' | 'medium' | 'hard'; tournament?: string; replay?: boolean; gauntlet?: string }) {
  const [round, setRound] = useState(0);
  // A replay from a moment (Game Review): the same seed and opponent, the moves before it kept. Never saved or recorded.
  const [rehearsal, setRehearsal] = useState<{ move: number; bot: string; snapshot: unknown } | null>(null);
  // A match left mid-way on this device continues where it stopped; a rematch (round > 0) starts clean.
  const { ready, saved } = useSavedMatch(target);
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;
  const again = () => {
    useResume.getState().clear(slotOf(target.system, target.game, target.context));
    setRehearsal(null);
    setRound((n) => n + 1);
  };
  const ranked = !!props.tournament || !!props.gauntlet;
  const replayFrom = ranked ? undefined : (move: number, bot: string, snapshot: unknown) => {
    track('replay_from_moment', { game_id: props.game, move });
    setRehearsal({ move, bot, snapshot });
    setRound((n) => n + 1);
  };
  if (rehearsal) return <PracticeSession key={round} {...props} bot={rehearsal.bot} resume={rehearsal.snapshot} rehearsal={rehearsal.move} onReplayFrom={replayFrom} onPlayAgain={again} />;
  // A Tournament match or Gauntlet bout in a game never played offers its guided match first (not mid-match).
  return (
    <GuideGate id={props.game} active={(!!props.tournament || !!props.gauntlet) && !saved} context={props.gauntlet ? 'Gauntlet' : 'Tournament'}>
      <PracticeSession key={round} {...props} save={target} resume={round === 0 ? saved?.inputs : undefined} onReplayFrom={replayFrom} onPlayAgain={again} />
    </GuideGate>
  );
}

/** `rehearsal`: the move a replay from a moment starts at (nothing saved or recorded). */
function PracticeSession({ game, bot, difficulty, tournament, replay, gauntlet, onPlayAgain, onReplayFrom, save, resume, rehearsal }: { game: GameId; bot: string | null; difficulty: 'easy' | 'medium' | 'hard'; tournament?: string; replay?: boolean; gauntlet?: string; onPlayAgain: () => void; onReplayFrom?: (move: number, bot: string, snapshot: unknown) => void; save?: SaveTarget; resume?: unknown; rehearsal?: number }) {
  // A Tournament match or a Gauntlet bout: no practice controls (play again, try another opponent).
  const ranked = !!tournament || !!gauntlet;
  const view = usePracticeMatch(game, bot, difficulty, resume, rehearsal !== undefined);
  const [openedAt] = useState(() => Date.now());
  useMatchSaver(save, { seed: view.seed ?? 0, inputs: view.snapshot, count: view.rounds.length, guess: view.read?.current?.guess ?? null, played: view.rounds.length, total: view.totalRounds, over: view.done });
  // Game Review replays the match from its seed, so it is computed once, at the end.
  const review = useMemo(() => (view.done && view.seed !== null ? reviewClassic(ENGINES[game], game, { bot: view.bot, difficulty: view.difficulty, seed: view.seed }, view.rounds) : null), [view.done, view.seed, view.bot, view.difficulty, view.rounds, game]);
  const practise = (b: string) => (bot === b ? onPlayAgain() : router.replace({ pathname: '/games/play', params: { game, bot: b, difficulty } }));
  return (
    <MatchLayout
      view={view}
      tournament={tournament}
      rehearsal={rehearsal}
      result={
        <>
        {gauntlet && view.outcome ? <GauntletResult token={gauntlet} outcome={view.outcome} /> : null}
        <NewStars system="classic" game={game} opponent={view.bot} since={openedAt} />
        {tournament && view.outcome ? <TournamentResult matchId={tournament} outcome={view.outcome} level={difficulty === 'medium' ? 'normal' : difficulty} readCorrect={view.read?.current?.guess === view.bot} debrief={classicDebrief(view.game, view.bot, view.difficulty, view.rounds)} onRematch={onPlayAgain} replay={replay} /> : null}
        <ResultPanel
          view={view}
          rehearsal={rehearsal !== undefined}
          onPlayAgain={ranked ? undefined : onPlayAgain}
          playAgainLabel={view.opponent === 'mystery' ? 'Play again · new mystery bot' : 'Play again'}
          detail={game === 'rps' ? <RpsRounds rounds={view.rounds as RpsRound[]} /> : undefined}
          insight={game === 'rps' ? <RpsReveal view={view} onPractise={ranked ? undefined : practise} /> : <ClassicReveal view={view} onPractise={ranked ? undefined : practise} />}>
          {review ? <GameReview review={review} onReplayFrom={onReplayFrom && view.snapshot ? (move) => onReplayFrom(move, view.bot, { ...view.snapshot, mode: 'chosen', rounds: view.rounds.slice(0, move - 1), read: null, revealed: false }) : undefined} /> : null}
        </ResultPanel>
        </>
      }
    />
  );
}

function ServerLoader({ start }: { start: () => Promise<ServerMatch> }) {
  const [state, setState] = useState<{ status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; match: ServerMatch }>({ status: 'loading' });
  // `start` is fixed for this loader: the loader is keyed by the screen's params.
  const [begin] = useState(
    () => () =>
      start()
        .then((match) => setState({ status: 'ready', match }))
        .catch((e: unknown) => setState({ status: 'error', message: toDataError(e).message })),
  );
  useEffect(() => {
    void begin();
  }, [begin]);
  const run = () => {
    setState({ status: 'loading' });
    void begin();
  };

  if (state.status === 'loading') return <MessageScreen loading />;
  if (state.status === 'error') return <LoadError message={state.message} onRetry={run} />;
  const m = state.match;
  // A Strategy Arena Game of the Week: played through the arena-match function on its own screen.
  if (m.engine === 'arena') return <Redirect href={{ pathname: '/games/ranked', params: { matchId: m.id } }} />;
  if (!isClassicMatch(m) || m.rulesVersion !== ENGINES[m.game].rulesVersion) {
    return <MessageScreen title="Update needed" body="This match uses game rules that this version of the app doesn’t have. Update the app to play it." />;
  }
  return <ServerSession match={m} />;
}

function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'center', padding: space.xxl, paddingTop: insets.top, gap: space.lg }}>
      <Backdrop />
      <AppText variant="title" align="center">
        Couldn’t start the match
      </AppText>
      <AppText align="center" color={colors.textMuted}>
        {message}
      </AppText>
      <Button label="Try again" onPress={onRetry} />
      <Button label="Back to games" variant="secondary" onPress={() => (router.canGoBack() ? router.back() : router.replace('/games'))} />
    </View>
  );
}

function ServerSession({ match }: { match: ClassicServerMatch }) {
  const view = useServerMatch(match);
  const extra = view.mode === 'competition' ? <CompetitionResult view={view} /> : view.server?.challengeToken ? <ChallengeResult view={view} token={view.server.challengeToken} /> : null;
  const again =
    view.mode === 'competition'
      ? () => router.replace({ pathname: '/games/play', params: { mode: 'competition', competitionId: view.server!.competitionId!, n: String(Date.now()) } })
      : () => router.replace({ pathname: '/games/play', params: { game: view.game, bot: view.bot, difficulty: view.difficulty } });
  return (
    <MatchLayout
      view={view}
      result={
        <ResultPanel
          view={view}
          onPlayAgain={again}
          playAgainLabel={view.mode === 'competition' ? 'Play again (uses an attempt)' : 'Practise against this bot'}
          detail={view.game === 'rps' ? <RpsRounds rounds={view.rounds as RpsRound[]} /> : undefined}
          insight={view.game === 'rps' ? <RpsReveal view={view} /> : undefined}>
          {extra}
        </ResultPanel>
      }
    />
  );
}

function CompetitionResult({ view }: { view: MatchView }) {
  const overview = useGames((s) => s.overview);
  const c = overview.status === 'ready' ? overview.data.competition : null;
  // The standing the server returned with the finished match; the overview's (possibly older) copy otherwise.
  const me = view.server?.standing ?? (c && c.id === view.server?.competitionId ? c.me : null);
  const max = me?.maxAttempts ?? c?.maxAttempts ?? 3;
  return (
    <Panel>
      <AppText variant="overline" color={colors.insight}>
        Game of the Week · ranked
      </AppText>
      <AppText variant="bodyStrong">
        This match scored {view.totals.player}
        {me?.isBest ? ' — your best this week.' : '. It was recorded by the server.'}
      </AppText>
      {me && me.best !== null ? (
        <AppText variant="small" color={colors.textBody}>
          Your best this week: {me.best} — {ordinal(me.rank ?? 0)} so far. {Math.max(0, max - me.attemptsUsed)} of {max} ranked attempts left.
        </AppText>
      ) : null}
      <Button label="Weekly leaderboard" variant="secondary" compact icon={ListOrdered} iconPosition="left" onPress={() => router.push({ pathname: '/leaderboard', params: { tab: 'weekly', competition: view.server!.competitionId! } })} />
    </Panel>
  );
}

/** Compares results only once both exist — never claims the friend played when they haven't. */
function ChallengeResult({ view, token }: { view: MatchView; token: string }) {
  const [c, setC] = useState<ChallengeView | null>(null);
  useEffect(() => {
    gamesRepo
      .getChallenge(token)
      .then(setC)
      .catch(() => undefined);
  }, [token]);
  if (!c) return null;
  const others = c.players - 1;
  return (
    <Panel>
      <AppText variant="overline" color={colors.accent}>
        Friend challenge
      </AppText>
      {c.isCreator ? (
        <AppText variant="small" color={colors.textBody}>
          {others > 0 ? `${others} ${others === 1 ? 'person has' : 'people have'} finished your challenge so far.` : 'Nobody else has finished your challenge yet. Share the link to invite someone.'}
        </AppText>
      ) : c.creatorResult ? (
        <AppText variant="bodyStrong">
          You {view.totals.player} · {c.creatorNickname ?? 'Your friend'} {c.creatorResult.playerScore}
          {view.totals.player > c.creatorResult.playerScore ? ' — you beat their score.' : view.totals.player < c.creatorResult.playerScore ? ' — they scored more.' : ' — level.'}
        </AppText>
      ) : (
        <AppText variant="small" color={colors.textBody}>
          {c.creatorNickname ?? 'Your friend'} hasn’t finished this challenge yet, so there’s nothing to compare. Open the link again later.
        </AppText>
      )}
    </Panel>
  );
}

function MatchLayout({ view, result, tournament, rehearsal }: { view: MatchView; result: React.ReactNode; tournament?: string; rehearsal?: number }) {
  const insets = useSafeAreaInsets();
  // One match per mount: practice rematches and each server match get a new key (see the screens above).
  useGameTelemetry(
    { game_id: view.game, system: 'classic', mode: view.mode === 'competition' ? 'ranked' : view.mode === 'challenge' ? 'friend' : tournament ? 'tournament' : 'practice', level: view.difficulty, mystery: view.opponent === 'mystery' },
    { round: view.rounds.length, roundsTotal: view.totalRounds, finished: view.done, outcome: view.outcome },
  );
  const repeatable = CLASSIC_REPEAT[view.game];
  const repeat = useRepeat(repeatable ?? NO_REPEAT, {
    ctx: view.rounds,
    progress: { played: view.rounds.length, total: view.totalRounds, busy: view.busy, over: view.rounds.length >= view.totalRounds, error: view.error !== null },
    // The match's own submit, so busy, finished and server matches behave exactly as for a tap.
    play: (m) => {
      if (engineFor(view.game).parseMove(m, view.prompt) === null) return false;
      view.play(m);
      return true;
    },
  });
  // While a repeat runs the board is read-only: one round never gets two moves.
  const board = repeat.running ? { ...view, busy: true, play: () => undefined } : view;
  // Skipping the end-of-match read is already an explicit "show me the results".
  const readView = view.read && repeat.holding ? { ...view, read: { ...view.read, skip: () => (repeat.release(), view.read!.skip()) } } : view;
  const g = GAMES[view.game];
  const hidden = view.opponent === 'mystery' && !view.done;
  const botName = view.game === 'two-thirds' ? 'Rounds to the crowd' : hidden ? 'Opponent' : (personality(view.game, view.bot)?.name ?? view.bot);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/games'));
  const { face, lines } = useRivalFace({ game: view.game, opponent: view.bot, hidden, field: view.game === 'two-thirds', tournament });
  const playing = !(view.done && !repeat.holding);
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop />
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space.lg, paddingTop: insets.top + space.xs, paddingBottom: insets.bottom + (playing ? space.lg : space.huge) }} keyboardShouldPersistTaps="handled">
        <View style={[styles.column, playing && { flexGrow: 1 }]}>
          {rehearsal !== undefined && !view.done ? <RehearsalNote move={rehearsal} /> : view.resumed && !view.done ? <ResumedNote /> : null}
          <MatchHeader title={g.title} meta={`${hidden ? MYSTERY_NAME : (personality(view.game, view.bot)?.name ?? view.bot)} · ${DIFFICULTY_LABEL[view.difficulty]} · ${view.mode === 'competition' ? 'Game of the Week' : view.mode === 'challenge' ? 'Friend challenge' : tournament ? 'Tournament' : 'Practice'}`} progress={`Round ${Math.min(view.rounds.length + (view.done ? 0 : 1), view.totalRounds)}/${view.totalRounds}`} backLabel={view.done ? 'Back' : 'Leave — you can resume this match later'} onBack={close} />
          {view.done ? null : <VsBar you={view.totals.player} rival={view.totals.bot} rivalName={botName} face={face} lines={lines} busy={view.busy} />}
          <FinalRoundBanner show={!view.done && view.totalRounds > 1 && view.rounds.length === view.totalRounds - 1} />
          {tournament ? <TournamentThought matchId={tournament} played={view.rounds.length} total={view.totalRounds} over={view.done} /> : null}
          {tournament && !view.done ? <TournamentHint matchId={tournament} /> : null}
          {view.mode !== 'practice' && !view.done ? (
            <AppText variant="caption" color={colors.textMuted} align="center">
              Server match · {view.mode === 'competition' ? 'resume any time this week' : 'resume from the link'}
            </AppText>
          ) : null}
          {view.error ? (
            <AppText variant="small" color={colors.danger} accessibilityLiveRegion="assertive">
              {view.error}
            </AppText>
          ) : null}
          {playing ? (
            <GameTable tint={GAME_TINT[view.game].fg} game={view.game}>
              <Board view={board} />
            </GameTable>
          ) : null}
          {repeatable ? <RepeatPanel repeat={repeat} hidden={!!view.read?.awaiting} /> : null}
          <ReadOpponentPanel view={readView} />
          {view.done && !repeat.holding && view.outcome && view.game !== 'two-thirds' ? <MatchEndHero outcome={view.outcome} you={view.totals.player} rival={view.totals.bot} face={face} silent={!!tournament} /> : null}
          {view.done ? repeat.holding ? <RepeatDone repeat={repeat} /> : result : null}
          {view.done && !repeat.holding ? (
            <MatchLog title="Final board" summary={`All ${view.rounds.length} rounds`}>
              <Board view={board} />
            </MatchLog>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { maxWidth: MAX_CONTENT_WIDTH, width: '100%', alignSelf: 'center', gap: space.sm },
});
