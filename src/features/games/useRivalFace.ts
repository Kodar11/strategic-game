import type { PortraitId } from '@/src/components/characters/cast';
import { type Face, type RivalLines, portraitFor } from '@/src/components/game/stage/VsBar';
import { findMatch } from '@/src/tournament/progress';
import { rivalOf, useTournamentContent } from '@/src/features/tournament/content';

/**
 * Who sits across the table. In a Tournament match it is the stage's rival, with their face and lines; in practice a
 * bot keeps one face per game and personality; a mystery opponent stays a question mark until it is revealed.
 */
export function useRivalFace({ game, opponent, hidden, field, tournament }: { game: string; opponent: string; hidden: boolean; field?: boolean; tournament?: string }): { face: Face; lines: RivalLines | null } {
  const doc = useTournamentContent((s) => s.doc);
  const season = useTournamentContent((s) => s.season);
  if (field) return { face: 'field', lines: null };
  if (hidden) return { face: 'mystery', lines: null };
  if (tournament) {
    const at = findMatch(season, tournament);
    if (at) {
      try {
        const r = rivalOf(doc, at.stage.rival);
        return { face: (r.portrait as PortraitId | undefined) ?? portraitFor(r.id), lines: r.lines };
      } catch {
        // A rival missing from the document: fall back to the practice face.
      }
    }
  }
  return { face: portraitFor(`${game}:${opponent}`), lines: null };
}
