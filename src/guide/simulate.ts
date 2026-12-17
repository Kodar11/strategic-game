import { type GuideEngine, type GuideRun, type GuideScript, acknowledge, isAction, move, phaseOf, startRun } from './core.ts';

/**
 * Plays a guided match the way a cooperative new player would: "Got it" on every info step, the first legal move
 * each action step accepts, a passive move while a step waits, the first legal move in free play. Used by tests and
 * to choose each script's seed. Returns which steps were shown, the "What happened" lines the taught moves produced
 * (script.recap), and how the run ended.
 */
export function simulate<S, A>(engine: GuideEngine<S, A>, script: GuideScript<S, A>, pick: (moves: A[], k: number) => A = (m) => m[0], limit = 400) {
  let run: GuideRun<S> = startRun(engine);
  const shown = new Set<number>();
  const recaps: (string | null)[] = [];
  let k = 0;
  for (; k < limit; k++) {
    const p = phaseOf(engine, script, run);
    if (p.kind === 'done') return { shown, recaps, done: true, steps: k, run };
    if (p.kind === 'step') {
      shown.add(p.index);
      const step = script.steps[p.index];
      if (!isAction(step)) {
        run = acknowledge(engine, script, run);
        continue;
      }
      const moves = engine.moves(run.state);
      const fit = moves.filter((m) => (p.waiting ? script.passive?.(m) : step.expect!(m, run.state)));
      const a = fit.length ? pick(fit, k) : undefined;
      if (a === undefined) throw new Error(`${script.id}: step ${p.index} has no move`);
      const r = move(engine, script, run, a);
      if (r.outcome !== 'applied') throw new Error(`${script.id}: step ${p.index} move ${JSON.stringify(a)} ${r.outcome} ${r.why ?? ''}`);
      if (r.run.done.length > run.done.length) recaps.push(script.recap?.(run.state, r.run.state) ?? null);
      run = r.run;
      continue;
    }
    const moves = engine.moves(run.state);
    if (!moves.length) throw new Error(`${script.id}: free play with no moves`);
    const r = move(engine, script, run, pick(moves, k));
    if (r.outcome !== 'applied') throw new Error(`${script.id}: free move ${r.outcome} ${r.why ?? ''}`);
    run = r.run;
  }
  return { shown, recaps, done: false, steps: k, run };
}
