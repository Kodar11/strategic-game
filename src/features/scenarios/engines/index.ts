import type { ScenarioEngine } from '../types.ts';
import { MODULE1_ENGINES } from './module1.ts';
import { MODULE2_ENGINES } from './module2.ts';
import { MODULE3_ENGINES } from './module3.ts';
import { MODULE4_ENGINES } from './module4.ts';
import { MODULE5_ENGINES } from './module5.ts';
import { MODULE6_ENGINES } from './module6.ts';
import { L23_ENGINES } from './change-the-game.ts';

/**
 * The registered scenario engines: the rules of all 69 paired scenarios (three per lesson, A, B, C), plus three
 * retired ones (l1.b.shared-project, l7.c.rare-invader, l22.a.startup-launch) kept so content published before
 * 2026-12-15 still loads. Content rows are joined to these by id and version; ids are stable and appear in saved runs
 * and exported data.
 */
export const SCENARIO_ENGINES: readonly ScenarioEngine[] = [
  ...MODULE1_ENGINES,
  ...MODULE2_ENGINES,
  ...MODULE3_ENGINES,
  ...MODULE4_ENGINES,
  ...MODULE5_ENGINES,
  ...MODULE6_ENGINES,
  ...L23_ENGINES,
];

/** Scenarios replaced on 2026-12-15. Their engines stay registered; their content rows are retired (status draft). */
export const RETIRED_SCENARIO_IDS = ['l1.b.shared-project', 'l7.c.rare-invader', 'l22.a.startup-launch'] as const;
