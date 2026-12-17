import { type Href, useLocalSearchParams } from 'expo-router';

import { MessageScreen } from '@/src/components/ui/MessageScreen';
import { GuidedMatch, type GuideSource } from '@/src/features/guide/GuidedMatch';
import { GUIDE_IDS, isGuideId } from '@/src/guide/ids';

// Static web export renders a page per game, as it does for the game setup screens.
export function generateStaticParams() {
  return GUIDE_IDS.map((gameId) => ({ gameId }));
}

/** Where a finished first-play guide may continue to: the match the player had asked for, nothing else. */
const NEXT_PATHS = new Set(['/arena/play', '/games/play']);

function parseNext(raw: string | undefined): Href | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as { pathname?: unknown; params?: unknown };
    if (typeof v.pathname !== 'string' || !NEXT_PATHS.has(v.pathname)) return null;
    const params = v.params && typeof v.params === 'object' ? Object.fromEntries(Object.entries(v.params as Record<string, unknown>).filter(([, x]) => typeof x === 'string')) : {};
    return { pathname: v.pathname, params } as Href;
  } catch {
    return null;
  }
}

/**
 * A game's guided first match (src/features/guide). `source`: first_play (Play on a game never played; `next` is that
 * match), replay (How to Play) or offer (before a Tournament, Gauntlet or Party game).
 */
export default function LearnScreen() {
  const p = useLocalSearchParams<{ gameId: string; source?: string; next?: string }>();
  if (!isGuideId(p.gameId)) return <MessageScreen title="Game not found" body="This game has no guided match in this version of the app." />;
  const source: GuideSource = p.source === 'first_play' || p.source === 'offer' ? p.source : 'replay';
  return <GuidedMatch key={p.gameId} id={p.gameId} source={source} next={parseNext(p.next)} />;
}
