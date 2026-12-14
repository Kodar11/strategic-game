import { useLocalSearchParams } from 'expo-router';

import { MessageScreen } from '@/src/components/ui/MessageScreen';
import { LESSON_IDS, getLesson } from '@/src/content/lessons';
import { LESSON_COMPONENTS } from '@/src/features/lessons';
import { ProLockedScreen } from '@/src/features/monetization/ProGate';
import { FREE_LESSONS, lessonLocked } from '@/src/monetization/rules';
import { useAccess } from '@/src/monetization/store';
import { useProgress } from '@/src/store/progress';

// Static web export renders every page the app can show; content (loaded at run time) decides what each page holds.
export function generateStaticParams() {
  return LESSON_IDS.map((lessonId) => ({ lessonId }));
}

export default function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const hydrated = useProgress((s) => s.hydrated);
  const finished = useProgress((s) => s.completed.includes(lessonId as never));
  const access = useAccess();
  const lesson = getLesson(lessonId);

  if (!lesson) {
    return <MessageScreen title="Lesson not found" body="This link doesn't match any lesson. Pick one from the home screen." />;
  }
  // Wait for saved progress before mounting, so a resumed lesson never overwrites its own save.
  if (!hydrated) return <MessageScreen loading />;
  if (lessonLocked(access, lesson.number, finished)) {
    return (
      <ProLockedScreen
        feature="lesson"
        itemId={lesson.id}
        kicker={`Lesson ${lesson.number}`}
        title={lesson.title}
        body={`The first ${FREE_LESSONS} lessons are free. Pro opens this one and every lesson after it, and anything you finish stays yours.`}
      />
    );
  }

  const Lesson = LESSON_COMPONENTS[lesson.id];
  // Keyed by id so moving to the next lesson remounts with fresh state.
  return <Lesson key={lesson.id} lesson={lesson} />;
}
