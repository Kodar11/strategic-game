/**
 * The analytics event catalogue: every product event Tactiqo may send, its allowed properties, when it fires and its
 * privacy class. Nothing else can be sent — `track()` (core.ts) refuses an unknown event and drops any property that
 * isn't listed here for that event, after the global privacy checks in privacy.ts.
 *
 * Rules for adding an event (see docs/OBSERVABILITY.md):
 * - It answers a product or reliability question nobody can answer from what already exists.
 * - It fires at one semantic boundary, once (completion events never repeat for one run).
 * - Its properties are identifiers, enums, counts, durations or booleans. Never answers, confidence ratings, free
 *   text, nicknames, emails, seeds, hidden roles or a mystery opponent's identity. Supabase keeps the learning record;
 *   PostHog only sees behaviour.
 * - A replay, a "rate" or a funnel is derived from these events in PostHog, not sent as an event of its own.
 *
 * Privacy classes: `behaviour` (what someone did in the app, pseudonymous), `account` (sign-in lifecycle; no identity
 * data), `performance` (timings). `reserved` events are defined for billing and must not be sent before it exists.
 */

/** How one property may look. `id`: a slug-like identifier (lowercase letters, digits, `.`, `_`, `-`, `:`, ≤ 64). */
export type PropSpec = 'id' | 'int' | 'bool' | readonly string[];

export type PrivacyClass = 'behaviour' | 'account' | 'performance' | 'reserved';

export interface EventSpec {
  /** When it fires, exactly. */
  readonly trigger: string;
  readonly privacy: PrivacyClass;
  readonly props: Readonly<Record<string, PropSpec>>;
}

const ONBOARDING_STEP = ['envelope', 'read', 'meaning', 'goal', 'table', 'plan'] as const;
const GAME_SYSTEM = ['classic', 'arena'] as const;
/** Every way a match is played today: on the device, Game of the Week (server), a friend's challenge link (server). */
const GAME_MODE = ['practice', 'ranked', 'friend', 'tournament'] as const;
const OUTCOME = ['win', 'draw', 'loss'] as const;
/** How a guided first match was opened: before a first match, from How to Play, or offered before a Tournament, Gauntlet or Party game. */
const GUIDE_SOURCE = ['first_play', 'replay', 'offer'] as const;
const SCORE_BAND = ['0-39', '40-59', '60-79', '80-100'] as const;
const PERIOD = ['monthly', 'annual', 'lifetime'] as const;
/** A player's plan as billing analytics sees it (src/monetization/plan.ts `planState`). */
const PLAN_STATE = ['free', 'trial', 'trial_cancelled', 'pro', 'pro_cancelled', 'billing_issue', 'founder'] as const;

/** The properties that describe a match, shared by the game_* events. */
const MATCH = {
  game_id: 'id',
  system: GAME_SYSTEM,
  mode: GAME_MODE,
  level: 'id',
  variant: 'id',
  length: 'id',
  /** The opponent was hidden at the start ("mystery" practice). Never which opponent it was. */
  mystery: 'bool',
  /** The match was already under way when this screen opened it (a resumed server match). */
  resumed: 'bool',
  /** Game of the Week: which of the week's ranked attempts this is. */
  attempt_number: 'int',
} as const satisfies Record<string, PropSpec>;

const LESSON = { lesson_id: 'id', lesson_number: 'int', module: 'id' } as const satisfies Record<string, PropSpec>;

export const EVENTS = {
  // ── Onboarding ──────────────────────────────────────────────────────────────────────────────────────────────────
  onboarding_step: {
    trigger: 'A part of the welcome ("The First Read") is shown: the sealed envelope and Maya round, the read of the Host, what it means, goal and pace, the rivals, the plan.',
    privacy: 'behaviour',
    props: { step: ONBOARDING_STEP, replay: 'bool' },
  },
  onboarding_finished: {
    trigger: 'The welcome ends on its last part: `next: match` opens the first Qualifier, `explore` goes to the app. `skipped` when Skip (or Android back from the first part) was used on the way.',
    privacy: 'behaviour',
    props: {
      result: ['completed', 'skipped'],
      at_step: ONBOARDING_STEP,
      /** The first decision's move. A move in a toy game, not a learning record. */
      choice: ['share', 'take'],
      /** The Host's habit was found (three wins) rather than given away. */
      read_solved: 'bool',
      /** The learning goal picked in the welcome (the same setting the Profile shows). */
      goal: ['anticipating', 'incentives', 'coordination', 'uncertainty', 'none'],
      daily_minutes: 'int',
      next: ['explore', 'match'],
      replay: 'bool',
    },
  },

  // ── Learning ────────────────────────────────────────────────────────────────────────────────────────────────────
  lesson_started: {
    trigger: 'A lesson screen opens a run (first open, resume, or a replay started with Restart).',
    privacy: 'behaviour',
    props: { ...LESSON, is_replay: 'bool', resumed: 'bool', source: 'id' },
  },
  lesson_completed: {
    trigger: 'The lesson reaches its completion step. Once per run.',
    privacy: 'behaviour',
    props: { ...LESSON, is_replay: 'bool', duration_s: 'int' },
  },
  lesson_exited: {
    trigger: 'The lesson screen closes before its completion step (the resume point is kept).',
    privacy: 'behaviour',
    props: { ...LESSON, step: 'int', total_steps: 'int', duration_s: 'int' },
  },
  scenario_completed: {
    trigger: 'A practice scenario reaches its result. No prediction, answer or verdict is sent.',
    privacy: 'behaviour',
    props: { scenario_id: 'id', lesson_id: 'id', slot: ['A', 'B', 'C'], is_replay: 'bool' },
  },
  checkpoint_submitted: {
    trigger: 'A checkpoint (module assessment or the final) is submitted.',
    privacy: 'behaviour',
    props: { assessment_id: 'id', passed: 'bool', score_band: SCORE_BAND, attempt_number: 'int' },
  },

  // ── Games: one family for all 23 games and every mode ──────────────────────────────────────────────────────────
  game_started: {
    trigger: 'A match screen starts a match, or opens a server match still in progress (resumed).',
    privacy: 'behaviour',
    props: MATCH,
  },
  game_finished: {
    trigger: 'The match result is shown. Once per match.',
    privacy: 'behaviour',
    props: { ...MATCH, outcome: OUTCOME, rounds: 'int', duration_s: 'int' },
  },
  game_exited: {
    trigger: 'The match screen closes before the result (a server match can be resumed later).',
    privacy: 'behaviour',
    props: { ...MATCH, round: 'int', rounds_total: 'int', duration_s: 'int' },
  },
  reflection_link_opened: {
    trigger: 'A post-game reflection’s link to its lesson is tapped (the game → lesson loop).',
    privacy: 'behaviour',
    props: { game_id: 'id', lesson_id: 'id' },
  },

  // ── Daily Challenge (Game of the Week uses the game_* events with mode "ranked") ────────────────────────────────
  daily_submitted: {
    trigger: 'A Daily Challenge answer is checked: the official answer (recorded on the server) or a practice answer.',
    privacy: 'behaviour',
    props: { challenge_date: 'id', official: 'bool', format: 'id', result: ['recorded', 'existing', 'practice'] },
  },

  // ── Tournament (its matches also send the game_* events, with mode "tournament") ───────────────────────────────
  tournament_stage_opened: {
    trigger: 'A tournament stage screen opens. `first`: the stage’s intro scene is shown for the first time.',
    privacy: 'behaviour',
    props: { season_id: 'id', stage_id: 'id', first: 'bool' },
  },
  tournament_match_finished: {
    trigger: 'A tournament match’s result is recorded. Once per game played. Never which hidden opponent it was.',
    privacy: 'behaviour',
    props: { season_id: 'id', stage_id: 'id', match_id: 'id', game_id: 'id', level: 'id', outcome: OUTCOME, stars: 'int', first_clear: 'bool', read_correct: 'bool', attempt_number: 'int', replay: 'bool' },
  },
  tournament_rival_defeated: {
    trigger: 'A stage’s duel is won for the first time.',
    privacy: 'behaviour',
    props: { season_id: 'id', stage_id: 'id', rival_id: 'id', attempts: 'int' },
  },
  tournament_match_skipped: {
    trigger: 'A match is skipped after three games without a win (never a duel).',
    privacy: 'behaviour',
    props: { season_id: 'id', stage_id: 'id', match_id: 'id' },
  },
  mind_check_completed: {
    trigger: 'A Mind Check form is finished. Once per form.',
    privacy: 'behaviour',
    props: { form: ['a', 'b', 'c'], correct: 'int', total: 'int' },
  },

  // ── Stories ─────────────────────────────────────────────────────────────────────────────────────────────────────
  story_started: {
    trigger: 'A story screen opens (new, or resuming a saved position).',
    privacy: 'behaviour',
    props: { story_id: 'id', resumed: 'bool' },
  },
  story_finished: {
    trigger: 'A story reaches an ending and opens its reflection. Once per run.',
    privacy: 'behaviour',
    props: { story_id: 'id', ending_id: 'id', finish_number: 'int' },
  },

  // ── Party mode ─────────────────────────────────────────────────────────────────────────────────────────────────
  party_game_started: {
    trigger: 'A Party mode game starts on one phone (also on “Play again”). Player names are never sent.',
    privacy: 'behaviour',
    props: { game_id: 'id', players: 'int' },
  },
  party_game_finished: {
    trigger: 'A Party mode results screen opens. Once per game.',
    privacy: 'behaviour',
    props: { game_id: 'id', players: 'int', duration_s: 'int' },
  },

  // ── Guided first match (src/features/guide) ──────────────────────────────────────────────────────────────────────
  guide_started: { trigger: 'A guided first match leaves its intro card and its first step shows. Once per run.', privacy: 'behaviour', props: { game_id: 'id', source: GUIDE_SOURCE } },
  guide_completed: { trigger: 'A guided first match reaches its end card. Once per run.', privacy: 'behaviour', props: { game_id: 'id', source: GUIDE_SOURCE, duration_s: 'int' } },
  guide_skipped: {
    trigger: 'The player skips a guided first match: from its intro, part-way through (step = the step shown), or from the offer before a Tournament, Gauntlet or Party game.',
    privacy: 'behaviour',
    props: { game_id: 'id', source: GUIDE_SOURCE, at: ['intro', 'playing', 'offer'], step: 'int' },
  },

  // ── Social ──────────────────────────────────────────────────────────────────────────────────────────────────────
  challenge_link_created: { trigger: 'A friend-challenge link is created.', privacy: 'behaviour', props: { game_id: 'id' } },
  challenge_link_opened: { trigger: 'A friend-challenge link opens and loads.', privacy: 'behaviour', props: { game_id: 'id' } },
  nickname_set: { trigger: 'A nickname is saved. The nickname itself is never sent.', privacy: 'behaviour', props: {} },

  // ── Account ─────────────────────────────────────────────────────────────────────────────────────────────────────
  sign_in_started: {
    trigger: '“Continue with Google” is tapped.',
    privacy: 'account',
    props: { source: 'id' },
  },
  sign_in_finished: {
    trigger: 'A sign-in attempt ends: success, cancelled by the player, or failed.',
    privacy: 'account',
    props: { source: 'id', result: ['success', 'cancelled', 'failed'], is_new_account: 'bool', method: ['browser', 'native'] },
  },
  sign_in_invite_dismissed: { trigger: '“Not now” on the Learn tab’s sign-in invitation.', privacy: 'account', props: {} },
  signed_out: { trigger: 'The player signs out (forced: they chose to drop unsent changes).', privacy: 'account', props: { forced: 'bool' } },
  // Sent AFTER the identity is reset, as an anonymous event, so it can't re-create the deleted account's PostHog person.
  account_deleted: { trigger: 'The server confirmed the account deletion; sent anonymously once the identity is reset.', privacy: 'account', props: {} },

  // ── Performance ─────────────────────────────────────────────────────────────────────────────────────────────────
  app_ready: {
    trigger: 'Cold start finished: content and progress loaded (ready) or the start-up error screen shown (error).',
    privacy: 'performance',
    props: { total_ms: 'int', catalog_ms: 'int', categories_ms: 'int', result: ['ready', 'error'], error_kind: 'id', signed_in: 'bool', onboarded: 'bool', content_source: ['cache', 'network', 'bundled'], session_verified: 'bool' },
  },

  // ── Learning loop (src/insights, docs/LEARNING_LOOP_PLAN.md) ──────────────────────────────────────────────────────
  turning_point_shown: {
    trigger: 'A result screen shows an insight card. `kind`: missed (a turning point) or used (an insight proven); `first`: the player met this insight for the first time.',
    privacy: 'behaviour',
    props: { insight_id: 'id', game_id: 'id', kind: ['missed', 'used'], first: 'bool' },
  },
  insight_state_changed: {
    trigger: 'A match or a puzzle logs an insight as missed or used (src/features/insights/store.ts).',
    privacy: 'behaviour',
    props: { insight_id: 'id', game_id: 'id', kind: ['missed', 'used'], source: ['match', 'puzzle'] },
  },
  replay_from_moment: { trigger: '"Replay from move N" is tapped in Game Review (practice only; nothing is recorded).', privacy: 'behaviour', props: { game_id: 'id', move: 'int' } },
  daily_five_started: { trigger: 'The first Daily Five puzzle of the day is shown.', privacy: 'behaviour', props: { rating: 'int', review: 'bool' } },
  puzzle_answered: {
    trigger: 'A Daily Five puzzle is answered. Ratings are the puzzle rating before and after.',
    privacy: 'behaviour',
    props: { kind: 'id', correct: 'bool', rating_before: 'int', rating_after: 'int', step: 'int' },
  },
  daily_five_finished: { trigger: 'The last Daily Five puzzle of the day is answered.', privacy: 'behaviour', props: { correct: 'int', total: 'int', rating_change: 'int' } },
  weekly_report_viewed: { trigger: 'The weekly report is opened (once per week).', privacy: 'behaviour', props: {} },

  // ── Billing (src/monetization, docs/MONETIZATION.md). Behaviour around the paywall only: revenue, trials,
  // renewals, cancellations and refunds come from RevenueCat, which is the source of truth for money. ──────────────
  paywall_viewed: {
    trigger: 'The Pro screen opens. `placement`: where it was opened from; `trigger`: why (a locked feature, the lesson 5 win, Settings, the badge).',
    privacy: 'behaviour',
    props: { placement: 'id', trigger: 'id', trial_eligible: 'bool', founder: 'bool' },
  },
  paywall_dismissed: {
    trigger: 'The Pro screen closes without a purchase. `seconds`: how long it was open.',
    privacy: 'behaviour',
    props: { placement: 'id', seconds: 'int', selected: PERIOD },
  },
  plan_selected: { trigger: 'A plan card is tapped on the Pro screen.', privacy: 'behaviour', props: { product_id: 'id', period: PERIOD } },
  checkout_started: { trigger: 'The buy button hands over to Google Play.', privacy: 'behaviour', props: { product_id: 'id', period: PERIOD, trial: 'bool', placement: 'id' } },
  checkout_result: {
    trigger: 'The store’s answer as the app saw it — never the source of truth for revenue. `pending`: a UPI or bank payment not confirmed yet.',
    privacy: 'behaviour',
    props: { product_id: 'id', period: PERIOD, result: ['success', 'cancelled', 'pending', 'failed'], reason: 'id', trial: 'bool', placement: 'id' },
  },
  purchase_restored: { trigger: 'Restore purchases finishes. `found`: an active Pro was found for this Google account.', privacy: 'behaviour', props: { found: 'bool' } },
  pro_gate_hit: {
    trigger: 'A free player reaches something locked to Pro (opening it, or tapping its lock). Once per screen visit.',
    privacy: 'behaviour',
    props: { feature: ['lesson', 'game', 'tournament_stage', 'story', 'report', 'dossier', 'game_review'], item_id: 'id', source: 'id' },
  },
  subscription_state_changed: {
    trigger: 'On launch or a store update, the plan differs from the last one this device saw (trial started, trial cancelled, renewed, lapsed…).',
    privacy: 'behaviour',
    props: { from: PLAN_STATE, to: PLAN_STATE, trial_day: 'int' },
  },
} as const satisfies Record<string, EventSpec>;

export type EventName = keyof typeof EVENTS;

type ValueOf<S> = S extends 'id' ? string : S extends 'int' ? number : S extends 'bool' ? boolean : S extends readonly (infer U)[] ? U : never;

/** The properties an event accepts, all optional: a value that isn't known is simply left out. */
export type EventProps<E extends EventName> = { [K in keyof (typeof EVENTS)[E]['props']]?: ValueOf<(typeof EVENTS)[E]['props'][K]> };

/** Events the app may send today (an event marked `reserved` is defined for review but refused until its feature exists). */
export function isSendable(name: string): name is EventName {
  return Object.prototype.hasOwnProperty.call(EVENTS, name) && (EVENTS[name as EventName].privacy as PrivacyClass) !== 'reserved';
}

/** Normalized screen names: the only values a `$screen` event or a `source` property can carry. */
export const SCREENS = [
  'home',
  'learn',
  'tournament_stage',
  'tournament_match',
  'tournament_check',
  'tournament_cards',
  'mind_check',
  'gauntlet',
  'daily_rush',
  'daily_five',
  'daily_crowd',
  'party',
  'party_play',
  'games',
  'stories',
  'profile',
  'onboarding',
  'lesson',
  'scenario',
  'practice_challenges',
  'checkpoint',
  'daily',
  'daily_play',
  'daily_leaderboard',
  'daily_history',
  'game_setup',
  'match',
  'ranked_match',
  'guided_match',
  'friend_challenge',
  'leaderboard',
  'competitions',
  'competition',
  'story',
  'settings',
  'about',
  'licenses',
  'profile_report',
  'profile_area',
  'profile_history',
  'nickname',
  'sign_in',
  'paywall',
] as const;

export type ScreenName = (typeof SCREENS)[number];
