import type { GuideId } from './ids.ts';

/**
 * The guided first match: a short, scripted match of a game against its easiest opponent that teaches how the game
 * is played — the goal, the controls, the order of play — and never how to win it (docs/DECISIONS.md, Accepted).
 *
 * The match runs on the game's real engine and the real board. A script adds:
 * - a fixed setup (opponent, seed, the shortest length), so every new player gets the same lesson;
 * - 3–5 steps. An info step pauses the board until the player taps "Got it". An action step lets only one *kind* of
 *   move through (bid, call, accept…) — never one specific value, because which value to pick is strategy;
 * - free play after the last step, to the end of the match or the script's `cap`.
 *
 * Everything here is pure (no React), so tests can drive every script from start to finish.
 */

export type { GuideId };

/** The minimal engine the guide needs. Arena engines and classic games are both adapted to it (engines.ts). */
export interface GuideEngine<S, A> {
  create(): S;
  /** Why `a` is illegal now, or null. */
  validate(s: S, a: A): string | null;
  apply(s: S, a: A): S;
  isOver(s: S): boolean;
  /** Rounds (or turns) completed. */
  played(s: S): number;
  /** A sample of the player's legal moves now, covering every kind of move that is legal. */
  moves(s: S): A[];
}

export interface GuideStep<S, A> {
  /** Short heading: what this moment is about. */
  title: string;
  /** One or two sentences on how the game works at this moment. Mechanics only, never advice. */
  body: string | ((s: S) => string);
  /** Action steps: the exact thing to do, naming the control as the board labels it. */
  task?: string;
  /** Action steps: the moves this step teaches. Checked against the state before the move. */
  expect?: (a: A, s: S) => boolean;
  /**
   * A step for a later moment (the final accusation, the round you judge). It stays pending until `when` holds, then
   * appears; steps after it that fit sooner are shown in the meantime, and free play fills any gap.
   */
  when?: (s: S) => boolean;
}

export interface GuideScript<S, A> {
  id: GuideId;
  /** How the game is won, in one sentence. */
  goal: string;
  /** The two to four controls the player will use, as short labels ("Bid", "Call Liar!"). */
  tools: string[];
  steps: GuideStep<S, A>[];
  /** Moves that only move the board along ("Continue", "See the vote"). Always allowed, never a step's answer. */
  passive?: (a: A) => boolean;
  /** End the guided match after this many rounds, if the match lasts longer. */
  cap?: number;
  /** Shown when the guided match ends: what a real match adds. Never strategy. */
  wrap: string;
}

/** Where the guided match is. `waiting`: the step's move isn't possible until a passive move ("Continue") is made. */
export type GuidePhase = { kind: 'step'; index: number; waiting: boolean } | { kind: 'free' } | { kind: 'done' };

export const isAction = <S, A>(step: GuideStep<S, A>) => step.expect !== undefined;

export const bodyOf = <S, A>(step: GuideStep<S, A>, s: S) => (typeof step.body === 'function' ? step.body(s) : step.body);

/** Whether an action step can be taught in this state: now, after a passive move, or not at all (skip it). */
export function availability<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, s: S, step: GuideStep<S, A>): 'now' | 'wait' | 'never' {
  if (!step.expect) return 'now';
  const moves = engine.moves(s);
  if (moves.some((m) => step.expect!(m, s))) return 'now';
  if (moves.length && script.passive && moves.every((m) => script.passive!(m))) return 'wait';
  return 'never';
}

export function finished<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, s: S): boolean {
  return engine.isOver(s) || (script.cap !== undefined && engine.played(s) >= script.cap);
}

/**
 * The step to show now, given the steps already `done`: the first one not done that fits this state. A step with
 * `when` stays pending until its moment, without holding back the steps after it. An action step whose move can't be
 * made now is passed over (the match went another way), so the guide never stalls; once a later step is completed it
 * is dropped for good (`complete`).
 */
export function settle<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, s: S, done: readonly number[]): GuidePhase {
  if (finished(engine, script, s)) return { kind: 'done' };
  for (let i = 0; i < script.steps.length; i++) {
    if (done.includes(i)) continue;
    const step = script.steps[i];
    if (step.when && !step.when(s)) continue;
    const a = availability(engine, script, s, step);
    if (a !== 'never') return { kind: 'step', index: i, waiting: a === 'wait' };
  }
  return { kind: 'free' };
}

/** What happens to a move the board sends. `advance`: it is this step's move — apply it and complete the step. */
export type Gate = 'allow' | 'advance' | 'block';

export function gate<S, A>(script: GuideScript<S, A>, phase: GuidePhase, s: S, a: A): Gate {
  if (phase.kind === 'done') return 'block';
  if (phase.kind === 'free') return 'allow';
  const step = script.steps[phase.index];
  if (step.expect && step.expect(a, s)) return 'advance';
  if (script.passive?.(a)) return 'allow';
  return 'block';
}

/** The pure guided-match state machine the screen runs: one match state, and which steps are behind the player. */
export interface GuideRun<S> {
  state: S;
  /** Steps completed — or passed over: every step before a completed one that has no `when`. */
  done: readonly number[];
}

export function startRun<S, A>(engine: GuideEngine<S, A>): GuideRun<S> {
  return { state: engine.create(), done: [] };
}

/** Marks step `k` done, and drops the earlier steps that weren't waiting for a moment of their own. */
export function complete<S, A>(script: GuideScript<S, A>, done: readonly number[], k: number): number[] {
  const out = new Set(done);
  out.add(k);
  for (let i = 0; i < k; i++) if (!script.steps[i].when) out.add(i);
  return [...out].sort((a, b) => a - b);
}

export function phaseOf<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, run: GuideRun<S>): GuidePhase {
  return settle(engine, script, run.state, run.done);
}

/** "Got it" on an info step. */
export function acknowledge<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, run: GuideRun<S>): GuideRun<S> {
  const p = phaseOf(engine, script, run);
  if (p.kind !== 'step' || isAction(script.steps[p.index])) return run;
  return { ...run, done: complete(script, run.done, p.index) };
}

export type MoveResult<S> = { run: GuideRun<S>; outcome: 'applied' | 'blocked' | 'illegal'; why?: string };

/** A move from the board, through the gate and the engine. */
export function move<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, run: GuideRun<S>, a: A): MoveResult<S> {
  const p = phaseOf(engine, script, run);
  const g = gate(script, p, run.state, a);
  if (g === 'block') return { run, outcome: 'blocked' };
  const why = engine.validate(run.state, a);
  if (why) return { run, outcome: 'illegal', why };
  const state = engine.apply(run.state, a);
  const done = g === 'advance' && p.kind === 'step' ? complete(script, run.done, p.index) : run.done;
  return { run: { state, done }, outcome: 'applied' };
}
