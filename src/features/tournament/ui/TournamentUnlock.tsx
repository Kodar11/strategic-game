import { StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Layers } from '@/src/components/ui/icons';
import { getLesson } from '@/src/content/lessons';
import { colors, radius, space } from '@/src/theme/tokens';

/**
 * At the end of a lesson: the strategy card it adds to the player's collection (its idea becomes a hint in the
 * Tournament matches on that theme). Lessons no longer unlock rival duels: games are the main way to learn and lessons
 * stay optional (decided 2026-12-17).
 */
export function TournamentUnlock({ lessonId }: { lessonId: string }) {
  const lesson = getLesson(lessonId);
  if (!lesson) return null;

  return (
    <View style={styles.card} accessible accessibilityLabel={`Strategy card collected: ${lesson.concept}.`}>
      <View style={styles.row}>
        <Layers size={16} color={colors.insight} />
        <AppText variant="small" color={colors.textBody} style={{ flex: 1 }}>
          Strategy card collected: <AppText variant="small" weight="semibold" color={colors.text}>{lesson.concept}</AppText>
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space.sm, padding: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: 'rgba(253,186,116,0.35)', backgroundColor: colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
