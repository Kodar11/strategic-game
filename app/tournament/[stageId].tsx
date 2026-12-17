import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/src/components/ui/AppText';
import { Backdrop } from '@/src/components/ui/Backdrop';
import { Button, IconButton } from '@/src/components/ui/Button';
import { ArrowLeft, BookOpen, ChevronRight, CircleCheck, Lock, Swords } from '@/src/components/ui/icons';
import { MessageScreen } from '@/src/components/ui/MessageScreen';
import { getLesson } from '@/src/content/lessons';
import { rivalOf } from '@/src/features/tournament/content';
import { GameIcon, LEVEL_NAME, gameTitle } from '@/src/features/tournament/games';
import { useTournament } from '@/src/features/tournament/store';
import { Kicker, ProgressBar, RivalMark, StarRow, toneColors } from '@/src/features/tournament/ui/parts';
import { useLoadTournament, useTournamentStatus } from '@/src/features/tournament/useStatus';
import { track } from '@/src/observability';
import { cleared, mainStages, matchOpen, recordOf, stars } from '@/src/tournament/progress';
import { MAX_CONTENT_WIDTH, colors, radius, space } from '@/src/theme/tokens';
import { ProLockedScreen } from '@/src/features/monetization/ProGate';
import { FREE_MAIN_STAGES, stageLocked } from '@/src/monetization/rules';
import { useAccess } from '@/src/monetization/store';

/** One stage of the bracket: its rival, the intro scene the first time, its matches, and optional lessons on its theme. */
export default function StageScreen() {
  const { stageId } = useLocalSearchParams<{ stageId?: string }>();
  const insets = useSafeAreaInsets();
  useLoadTournament();
  const t = useTournamentStatus();
  const loaded = useTournament((s) => s.loaded);
  const status = t.stages.find((s) => s.stage.id === stageId);
  const tracked = useRef(false);
  const access = useAccess();
  const firstVisit = !!status && !t.progress.seen.includes(status.stage.id);

  useEffect(() => {
    if (!loaded || !status || tracked.current || !status.unlocked) return;
    tracked.current = true;
    track('tournament_stage_opened', { season_id: t.season.id, stage_id: status.stage.id, first: firstVisit });
  }, [loaded, status, firstVisit, t.season.id]);

  if (!loaded) return <MessageScreen loading />;
  if (!status) return <MessageScreen title="Stage not found" body="This part of the Tournament isn’t available." />;

  const { stage } = status;
  const rival = rivalOf(t.doc, stage.rival);
  const tone = toneColors(rival.tone);
  const main = mainStages(t.season);
  if (stageLocked(access, stage.kind === 'side' ? null : main.indexOf(stage))) {
    return <ProLockedScreen feature="tournament_stage" itemId={stage.id} kicker={t.season.title} title={`${rival.name} is waiting`} body={`The first ${FREE_MAIN_STAGES} stages are free. Pro opens the rest of the season, the side stages and the Gauntlet.`} />;
  }
  const previous = stage.kind === 'side' ? main[0] : (main[main.indexOf(stage) - 1] ?? null);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop warm={0.15} />
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingTop: insets.top + space.xs, paddingBottom: insets.bottom + space.huge }}>
        <View style={styles.column}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
            <IconButton icon={ArrowLeft} label="Back" onPress={close} />
            <AppText variant="bodyStrong" color={colors.textMuted}>
              {t.season.title}
            </AppText>
          </View>

          <View style={{ flexDirection: 'row', gap: space.lg, alignItems: 'center' }}>
            <RivalMark rival={rival} size={64} dim={!status.unlocked} done={status.cleared} />
            <View style={{ flex: 1, gap: 2 }}>
              <Kicker tone={rival.tone}>{`${stage.title} · ${stage.theme}`}</Kicker>
              <AppText variant="title" accessibilityRole="header">
                {rival.name}
              </AppText>
              <AppText variant="small" color={colors.textMuted}>
                {rival.epithet} · {rival.bio}
              </AppText>
            </View>
          </View>

          {!status.unlocked ? (
            <View style={styles.panel}>
              <Lock size={18} color={colors.textMuted} />
              <AppText color={colors.textBody}>Clear {previous ? `${previous.title}` : 'the previous stage'} to enter this stage.</AppText>
            </View>
          ) : (
            <>
              {firstVisit ? (
                <View style={[styles.scene, { borderColor: tone.solid }]}>
                  {stage.intro.map((line, i) => (
                    <AppText key={i} color={i === 0 ? colors.text : colors.textBody} variant={i === 0 ? 'bodyStrong' : 'body'}>
                      {line}
                    </AppText>
                  ))}
                  <Button label="Enter" compact onPress={() => useTournament.getState().markSeen(stage.id)} style={{ alignSelf: 'flex-start' }} />
                </View>
              ) : null}

              <View>
                <ProgressBar value={status.clearedCount} max={stage.matches.length} color={tone.solid} />
                <AppText variant="caption" color={colors.textMuted} tabular style={{ marginTop: space.xs }}>
                  {status.clearedCount} of {stage.matches.length} cleared · {status.stars} of {status.maxStars} stars
                </AppText>
              </View>

              <View style={{ gap: space.sm }}>
                {stage.matches.map((m) => {
                  const rec = recordOf(t.progress, m.id);
                  const open = matchOpen(status, m);
                  const done = cleared(rec);
                  return (
                    <Pressable
                      key={m.id}
                      disabled={!open}
                      onPress={() => router.push({ pathname: '/tournament/match/[matchId]', params: { matchId: m.id } })}
                      accessibilityRole="button"
                      accessibilityState={{ disabled: !open }}
                      accessibilityLabel={`${m.duel ? 'Rival duel: ' : ''}${gameTitle(m)}, ${LEVEL_NAME[m.level]}. ${!open ? (status.unlocked ? 'Clear the other matches first.' : 'This stage is still locked.') : done ? (rec.skipped && !rec.won ? 'Skipped.' : 'Cleared.') : 'Not cleared yet.'} ${stars(rec)} of 3 stars.`}
                      style={({ pressed }) => [styles.match, m.duel && { borderColor: tone.solid }, !open && { opacity: 0.55 }, pressed && { opacity: 0.85 }]}>
                      <GameIcon match={m} size={44} />
                      <View style={{ flex: 1, gap: 2 }}>
                        {m.duel ? (
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Swords size={12} color={tone.fg} />
                            <AppText variant="overline" color={tone.fg}>
                              Rival duel
                            </AppText>
                          </View>
                        ) : null}
                        <AppText variant="bodyStrong">{gameTitle(m)}</AppText>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
                          <StarRow count={stars(rec)} />
                          <AppText variant="caption" color={colors.textMuted}>
                            {LEVEL_NAME[m.level]}
                            {rec.skipped && !rec.won ? ' · skipped' : ''}
                            {rec.replay ? ' · Hard Replay cleared' : ''}
                          </AppText>
                        </View>
                      </View>
                      {!open ? <Lock size={16} color={colors.textFaint} /> : done ? <CircleCheck size={18} color={colors.success} strokeWidth={2.4} /> : <ChevronRight size={18} color={colors.textMuted} />}
                    </Pressable>
                  );
                })}
              </View>

              {status.cleared ? (
                <AppText variant="small" color={colors.success}>
                  {rival.lines.defeated}
                </AppText>
              ) : null}
              <AppText variant="caption" color={colors.textMuted}>
                Stars: win · read the hidden style correctly · win on Hard.
              </AppText>

              {stage.lessons.length > 0 ? <StageLessons lessons={stage.lessons} /> : null}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

/** Optional lessons on this stage's theme. They never lock a match: the games teach on their own. */
function StageLessons({ lessons }: { lessons: readonly string[] }) {
  return (
    <View style={[styles.panel, { flexDirection: 'column', alignItems: 'stretch' }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <BookOpen size={18} color={colors.textMuted} />
        <AppText variant="bodyStrong" style={{ flex: 1 }}>
          Want the theory?
        </AppText>
      </View>
      <AppText variant="small" color={colors.textBody}>
        Optional lessons on this rival’s game. You don’t need them to play.
      </AppText>
      <View style={{ gap: space.xs }}>
        {lessons.map((id) => {
          const l = getLesson(id);
          if (!l) return null;
          return (
            <Pressable key={id} onPress={() => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: id } })} accessibilityRole="link" style={styles.lessonLink}>
              <AppText variant="small" color={colors.primaryText} style={{ flex: 1 }}>
                Lesson {l.number}: {l.title}
              </AppText>
              <ChevronRight size={16} color={colors.primaryText} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { maxWidth: MAX_CONTENT_WIDTH, width: '100%', alignSelf: 'center', gap: space.lg },
  panel: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  scene: { gap: space.sm, padding: space.lg, borderRadius: radius.lg, borderLeftWidth: 3, backgroundColor: colors.bgRaised },
  match: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  lessonLink: { flexDirection: 'row', alignItems: 'center', gap: space.xs, minHeight: 44 },
});
