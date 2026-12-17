import { BLUFF_FINE, CALL_COST, CATCH_BONUS, MAX_TOKENS, type BluffAction, playerClaims, tokenValue } from '../arena/bluff.ts';
import { MAJORITY, PRIZE, type CoalitionAction, coalitionPrompt, partyName } from '../arena/coalition.ts';
import { TARGETS, type CodeAction, codePrompt } from '../arena/codebreaker.ts';
import { MAX_TAKE } from '../arena/commons.ts';
import { COOP_PAYOFFS } from '../arena/cooperation.ts';
import type { ArenaGameId } from '../arena/core.ts';
import { type DefusalAction, WIRE_COLORS, defusalPrompt } from '../arena/defusal.ts';
import { DASH_P, STRIKE_P } from '../arena/gambit.ts';
import { INSPECT_COST, PAYOFFS } from '../arena/inspector.ts';
import { type DiceAction, bidText, liveBids } from '../arena/liars-dice.ts';
import { type MoleAction, molePrompt, suspectName } from '../arena/mole.ts';
import { type PowerAction, WIN_COINS, powerPrompt } from '../arena/power-play.ts';
import { type SaboteurAction, saboteurPrompt } from '../arena/saboteur.ts';
import { GAIN, LOSS, PITCH_REFUND, STAKE, TEST_COST, type SignalAction, signalPrompt } from '../arena/signal.ts';
import { CLAIM_MAX, CLAIM_MIN, bonusOf } from '../arena/travelers.ts';
import { ultPrompt } from '../arena/ultimatum-game.ts';
import { DISTRICTS } from '../arena/last-stand.ts';
import type { GameId } from '../games/core.ts';
import { RPS_POINTS, RPS_ROUNDS } from '../games/rps.ts';
import { SPLIT_PAYOFFS, SPLIT_ROUNDS } from '../games/split-steal.ts';
import { STAG_PAYOFFS, STAG_ROUNDS } from '../games/stag-hunt.ts';
import { TT_ROUNDS, roundStats } from '../games/two-thirds.ts';
import { ULT_PIE, ULT_ROUNDS } from '../games/ultimatum.ts';
import type { FocusGroup, GuideEngine, GuideScript } from './core.ts';
import { GUIDE_IDS, type GuideId, isGuideId } from './ids.ts';
import { type ArenaGuideSetup, arenaGuideEngine, classicGuideEngine } from './engines.ts';

/**
 * The 23 guided first matches. House style, so every game teaches the same way:
 * - Step 1 says what the player is looking at. Then each tool gets an action step whose `task` names the control
 *   exactly as the board labels it. An info step explains what the board just showed.
 * - Mechanics only: what a move does, what is hidden, what is revealed, how points are scored. Never which move is
 *   good, when to bluff, what to expect from the opponent or how to win — finding that is the game.
 * - Action steps accept every value of the move they teach (any bid, either choice). Forcing a specific value would
 *   be advice.
 * - Numbers come from the engines' own constants, so the copy can't drift from the rules.
 */

const any = () => true;
const pct = (x: number) => `${Math.round(x * 100)}%`;
const isNum = (a: unknown) => typeof a === 'number';
const kindIs =
  (...kinds: string[]) =>
  (a: unknown) =>
    typeof a === 'object' && a !== null && kinds.includes((a as { kind?: string }).kind ?? '');

export type GuideDef = { kind: 'arena'; setup: ArenaGuideSetup; script: GuideScript<any, any> } | { kind: 'classic'; bot: string; seed: number; script: GuideScript<any, any> };

// ── Classic games ───────────────────────────────────────────────────────────────────────────────────────────────

const rps: GuideScript<any, unknown> = {
  id: 'rps',
  goal: 'Score more points than the bot. A win is worth 3, a tie 1, a loss 0.',
  tools: ['Rock', 'Paper', 'Scissors'],
  steps: [
    { title: 'Three throws', body: 'Rock beats scissors, scissors beats paper, paper beats rock. The same throw is a tie.' },
    { title: 'Make your first throw', body: 'You both throw at the same time. The bot picks before it sees your throw.', task: 'Tap Rock, Paper or Scissors.', expect: any },
    { title: 'Read the round', body: 'Both throws are shown, then the points: 3 for a win, 1 for a tie, 0 for a loss — for each of you. The score line above the board keeps the total.' },
    { title: 'Throw again', body: 'The bot only knows the rounds already played, just like you.', task: 'Make your next throw.', expect: any },
  ],
  cap: 4,
  wrap: `A real match is ${RPS_ROUNDS} rounds; more points wins. Every opponent has its own habits — what they are is yours to find out.`,
};

const S = SPLIT_PAYOFFS;
const splitSteal: GuideScript<any, unknown> = {
  id: 'split-steal',
  goal: `Finish ${SPLIT_ROUNDS} rounds with more coins than your opponent.`,
  tools: ['Split', 'Steal'],
  steps: [
    { title: 'One secret choice', body: `Both split: ${S.bothSplit} coins each. One steals while the other splits: ${S.temptation} for the stealer, ${S.sucker} for the splitter. Both steal: ${S.bothSteal} each.` },
    { title: 'Choose in secret', body: 'Your opponent is choosing at the same time and can’t see your choice.', task: 'Tap Split or Steal.', expect: any },
    { title: 'The reveal', body: 'Both choices are shown together and the coins are paid. Your opponent remembers this round for the rest of the match.' },
    { title: 'Next round', body: 'Same opponent, same choice, a new round.', task: 'Choose again.', expect: any },
  ],
  cap: 4,
  wrap: `A real match is ${SPLIT_ROUNDS} rounds against one opponent, and you both know when it ends. Most coins wins.`,
};

const H = STAG_PAYOFFS;
const stagHunt: GuideScript<any, unknown> = {
  id: 'stag-hunt',
  goal: `Finish ${STAG_ROUNDS} rounds with more points than your partner.`,
  tools: ['Stag', 'Hare'],
  steps: [
    { title: 'Two hunts', body: `Both hunt the stag: ${H.together} each. A hare is a sure ${H.hare}, whatever the other does. Hunt the stag alone: ${H.alone} — it needs two hunters.` },
    { title: 'Choose your hunt', body: 'Your partner chooses at the same time. Neither of you sees the other’s choice until the reveal.', task: 'Tap Stag or Hare.', expect: any },
    { title: 'The reveal', body: 'Both hunts are shown and the points are added. Your partner remembers what you did.' },
    { title: 'Next round', body: 'A new hunt with the same partner.', task: 'Choose again.', expect: any },
  ],
  cap: 4,
  wrap: `A real match is ${STAG_ROUNDS} rounds. Most points wins.`,
};

const twoThirds: GuideScript<any, unknown> = {
  id: 'two-thirds',
  goal: 'Get as close as you can to ⅔ of the group’s average, round after round.',
  tools: ['Pick a number', 'Lock in'],
  steps: [
    { title: 'The target', body: 'You and a group each pick a whole number from 0 to 100. The target is ⅔ of the average of every pick, yours included.' },
    { title: 'Pick your number', body: 'Everyone picks at the same time. Closest to the target wins the round.', task: 'Set a number, then tap Lock in.', expect: isNum },
    { title: 'Read the round', body: 'Every pick is shown with the target. Points: 10 for a sole win (5 if shared), plus up to 10 for how close you were.' },
    { title: 'Round two', body: 'The group has seen last round’s picks too.', task: 'Pick again and lock in.', expect: isNum },
  ],
  cap: 2,
  wrap: `A real match is ${TT_ROUNDS} rounds; the most points wins.`,
};

const ultimatum: GuideScript<any, unknown> = {
  id: 'ultimatum',
  goal: 'Finish with more coins than the bot.',
  tools: ['Offer', 'Accept', 'Reject'],
  steps: [
    { title: `Splitting ${ULT_PIE} coins`, body: `Each round one side proposes how to split ${ULT_PIE} coins and the other accepts or rejects. Rejected: nobody gets anything that round.` },
    { title: 'You propose first', body: 'You choose how many coins to offer the bot. You keep the rest if it accepts.', task: 'Set your offer, then tap Offer.', expect: isNum },
    { title: 'Roles swap', body: 'Now the bot proposes and you decide.' },
    { title: 'Accept or reject', body: 'Accept and the split happens. Reject and both of you get nothing this round.', task: 'Tap Accept or Reject.', expect: (a) => a === 'accept' || a === 'reject' },
  ],
  cap: 2,
  wrap: `A real match is ${ULT_ROUNDS} rounds; you propose in rounds 1, 3 and 5. Most coins wins.`,
};

// ── Strategy Arena ──────────────────────────────────────────────────────────────────────────────────────────────

const C = COOP_PAYOFFS.classic;
const cooperation: GuideScript<any, any> = {
  id: 'cooperation',
  goal: 'Finish with a higher total score than your opponent.',
  tools: ['Cooperate', 'Defect'],
  steps: [
    { title: 'Two choices, made in secret', body: `Both cooperate: ${C.R} each. Defect on a cooperator: ${C.T} for the defector, ${C.S} for the cooperator. Both defect: ${C.P} each.` },
    { title: 'Lock in your choice', body: 'Your opponent has already chosen and can’t see yours.', task: 'Tap Cooperate or Defect.', expect: any },
    { title: 'The reveal', body: 'Both choices appear together with the points. Tap Next Round when you’re ready.' },
    { title: 'It remembers', body: 'Your opponent knows what you did in every earlier round.', task: 'Make your next choice.', expect: any },
  ],
  wrap: 'A real match runs a fixed number of rounds, shown from the start. The higher total wins.',
};

const ultimatumGame: GuideScript<any, any> = {
  id: 'ultimatum-game',
  goal: 'Finish with the most tokens.',
  tools: ['Offer', 'Accept', 'Reject'],
  steps: [
    {
      title: 'Take it or leave it',
      body: (s) => `This round’s pool is ${ultPrompt(s)?.terms.pool ?? 'a number of'} tokens. The proposer offers the responder some of them and keeps the rest. Accept: the split happens. Reject: each side gets its walk-away value instead.`,
    },
    { title: 'Make your offer', body: 'You propose this round. Both sides’ shares update as you move the slider.', task: 'Set the tokens you give, then tap Offer.', expect: isNum },
    { title: 'Roles switch', body: 'Next round the opponent proposes and you decide. The pool and walk-aways change each round and are shown before anyone moves.' },
    { title: 'Accept or reject', body: 'Accepting takes the offer. Rejecting gives both sides their walk-away values.', task: 'Tap Accept or Reject.', expect: (a) => a === 'accept' || a === 'reject' },
  ],
  wrap: 'You propose in odd rounds and respond in even ones. Most tokens at the end wins.',
};

const auction: GuideScript<any, any> = {
  id: 'auction',
  goal: 'Make the most profit across the lots.',
  tools: ['Bid', 'Pass'],
  steps: [
    { title: 'What’s on the block', body: 'Each lot shows a public value range. Your private estimate is near the true value, within the ± margin shown. Three rivals have estimates of their own.' },
    { title: 'Sealed bids', body: 'Everyone bids once, in secret. The highest bid wins the lot and pays its bid. Profit = true value − what you paid, and it can be negative.' },
    { title: 'Place your bid', body: 'Your budget only limits how much you can bid.', task: 'Set your bid and tap Bid — or tap Pass to sit this lot out.', expect: isNum },
    { title: 'The reveal', body: 'You see every bid, who won and the lot’s true value. Tap Next lot when you’re ready.' },
    { title: 'The next lot', body: 'A new lot, a new range and a new estimate. What you spent is gone from your budget.', task: 'Bid on this lot, or tap Pass.', expect: isNum },
  ],
  wrap: 'Most profit after the last lot wins.',
};

const market: GuideScript<any, any> = {
  id: 'market',
  goal: 'Earn the most profit and reach the benchmark shown on the board.',
  tools: ['Your price', 'Set price'],
  steps: [
    { title: 'Read the market', body: 'Each round shows the customers, your unit cost and the shoppers’ mood. The mood changes from round to round.' },
    { title: 'One price a round', body: 'Lower prices win more customers, gradually. Profit = units sold × (price − unit cost). The projection assumes rivals repeat last round’s prices.' },
    { title: 'Set your price', body: 'Two rival firms set their prices at the same time as you.', task: 'Move Your price, then tap Set price.', expect: isNum },
    { title: 'See the round', body: 'Every firm’s price, sales and profit are shown.' },
    { title: 'Next round', body: 'Rivals have seen what you charged.', task: 'Set your next price.', expect: isNum },
  ],
  wrap: 'A real season runs more rounds. Earn the most profit, and at least the benchmark shown on the board, to win.',
};

const signal: GuideScript<any, SignalAction> = {
  id: 'signal',
  goal: 'Reach the benchmark shown on the board, as investor and as sender.',
  tools: ['Test it', 'Invest', 'Pass', 'Send a signal'],
  passive: (a) => a === 'investigate',
  steps: [
    { title: 'You’re the investor', body: 'A venture is secretly Strong or Weak. The prior shows how likely Strong is. The sender knows the truth and sent you a signal.' },
    { title: 'Your tools', body: `Test it for ${TEST_COST}: a check that is usually right, not always. Invest: +${GAIN} if Strong, −${LOSS} if Weak. Pass: nothing changes.` },
    { title: 'Decide', body: 'The truth is revealed after you decide.', task: 'Tap Invest or Pass. You can Test it first.', expect: (a) => a === 'invest' || a === 'pass' },
    { title: 'Now you send', body: `This round you see the truth and choose the signal. If the investor invests in a Weak venture, a Pitch refunds ${PITCH_REFUND} and a Stake pays ${STAKE}.`, when: (s) => signalPrompt(s)?.role === 'send' },
    { title: 'Send a signal', body: 'The investor sees only your signal and your record.', task: 'Tap Warn, Pitch or Stake.', expect: (a) => a === 'warn' || a === 'pitch' || a === 'stake' },
  ],
  wrap: 'You invest in odd rounds and send in even rounds. Reach the benchmark on the board to win.',
};

const mole: GuideScript<any, MoleAction> = {
  id: 'mole',
  goal: 'Name the Mole after the last round.',
  tools: ['Interrogate', 'Accuse'],
  steps: [
    { title: 'Find the insider', body: 'One of Ash, Birch, Cedar and Dune is the Mole. Each round the vault camera catches two figures — usually, but not always, including the Mole.' },
    { title: 'Interrogate', body: 'You question one suspect a round. The Mole usually comes across nervous; innocents sometimes do too. Only you see the answer.', task: 'Tap a suspect to interrogate them.', expect: kindIs('interrogate') },
    { title: 'Everyone accuses', body: 'Then every suspect accuses someone. Innocents follow their evidence; the Mole hides its own way. The case file keeps every clue.' },
    { title: 'Next round', body: 'A new camera pair, a new interrogation.', task: 'Interrogate a suspect.', expect: kindIs('interrogate') },
    { title: 'Name the Mole', body: 'After the last round you accuse one suspect. You can also guess how the Mole was hiding.', task: 'Choose a suspect and accuse them.', expect: kindIs('accuse'), when: (s) => molePrompt(s)?.phase === 'accuse' },
  ],
  wrap: 'Every clue is weak alone. In a real match you weigh them all before you accuse.',
};

const commons: GuideScript<any, number> = {
  id: 'commons',
  goal: 'Keep the lake alive, land at least 3 fish a round and don’t finish last.',
  tools: ['Fish to request'],
  steps: [
    { title: 'One lake, four boats', body: `Each round every boat asks for 0–${MAX_TAKE} fish in secret. If the requests are more than the lake holds, everyone is rationed proportionally.` },
    { title: 'The lake regrows', body: 'It regrows fastest at half full, and not at all when full or empty. Fewer than 10 fish left after a catch and it collapses for good.' },
    { title: 'Request your catch', body: 'The other boats request at the same time.', task: 'Set Fish to request, then tap the Fish button.', expect: isNum },
    { title: 'Read the lake', body: 'You see every boat’s catch and the new lake level. If the lake survives the season, the fish left are shared equally.' },
    { title: 'Next round', body: 'The lake has regrown from what was left.', task: 'Request your next catch.', expect: isNum },
  ],
  wrap: 'A collapse is a loss for every boat. If the lake survives, you win by landing at least 3 fish a round without finishing last.',
};

const coalition: GuideScript<any, CoalitionAction> = {
  id: 'coalition',
  goal: 'Collect the most points by getting your share of passed bills.',
  tools: ['Propose a coalition', 'Accept', 'Reject'],
  passive: (a) => a.kind === 'watch',
  steps: [
    { title: 'Four parties, one prize', body: `The parties hold 34, 28, 22 and 16 seats. Each round a coalition of at least ${MAJORITY} seats can claim a ${PRIZE}-point prize.` },
    { title: 'Propose, then vote', body: 'One party proposes a coalition and a split of the prize. Every member must accept or nobody gets anything. Parties left out have no vote.' },
    {
      title: 'Your vote',
      body: 'You’re in this proposal. Accept and you get your share — if every other member accepts too.',
      task: 'Tap Accept or Reject.',
      expect: kindIs('respond'),
      when: (s) => coalitionPrompt(s)?.phase === 'respond',
    },
    {
      title: 'Your proposal',
      body: 'The proposer rotates. Now it’s you: choose partners and split the prize between them.',
      task: 'Tap parties to invite them, set each share, then tap Table the bill.',
      expect: kindIs('propose'),
      when: (s) => coalitionPrompt(s)?.phase === 'propose',
    },
  ],
  wrap: 'Proposers rotate every round. Most points at the end wins.',
};

const P = PAYOFFS.standard;
const inspector: GuideScript<any, string> = {
  id: 'inspector',
  goal: 'Finish with more points than your opponent.',
  tools: ['Comply', 'Cut corners', 'Inspect', 'Trust'],
  steps: [
    { title: 'Two roles', body: 'You swap roles every round: operator, then inspector. Both of you choose in secret.' },
    { title: 'You’re the operator', body: `Comply for ${P.comply}. Cut corners for ${P.cheatUnseen} — or ${P.fine} if you’re inspected.`, task: 'Tap Comply or Cut corners.', expect: (a) => a === 'comply' || a === 'cut' },
    { title: 'Now you inspect', body: `An inspection costs ${INSPECT_COST}; catching a violation earns ${P.bounty}. A violation nobody checks costs you ${-P.damage}.` },
    { title: 'Inspect or trust', body: 'The operator has already chosen.', task: 'Tap Inspect or Trust.', expect: (a) => a === 'inspect' || a === 'trust' },
  ],
  wrap: 'Roles keep alternating. Most points after the last round wins.',
};

const travelers: GuideScript<any, number> = {
  id: 'travelers',
  goal: 'Finish with the higher total — and at least 60% of the maximum.',
  tools: ['Your claim'],
  steps: [
    { title: 'Two claims, one rule', body: `You both claim ${CLAIM_MIN}–${CLAIM_MAX} in secret. Equal claims: each is paid that claim. Different: both are paid the lower claim, +${bonusOf('standard')} to the lower claimant and −${bonusOf('standard')} to the higher.` },
    { title: 'An example', body: `You claim 20 and they claim 17: you get ${17 - bonusOf('standard')}, they get ${17 + bonusOf('standard')}.` },
    { title: 'Make your claim', body: 'The other traveller claims at the same time.', task: 'Set Your claim and tap Claim.', expect: isNum },
    { title: 'The payout', body: 'Both claims are shown with what each of you was paid.' },
    { title: 'Next round', body: 'Same traveller, new luggage.', task: 'Make your next claim.', expect: isNum },
  ],
  wrap: 'To win you need the higher total and at least 60% of the maximum.',
};

const saboteur: GuideScript<any, SaboteurAction> = {
  id: 'saboteur',
  goal: 'Make missions succeed, then name the saboteur.',
  tools: ['Bench', 'Play card', 'Accuse'],
  steps: [
    { title: 'A crew with a traitor', body: 'You and three bot crew run missions. One bot is secretly the saboteur. Each mission needs the team’s energy to reach a target of 5–8.' },
    {
      title: 'Lead the mission',
      body: 'Leaders rotate. The leader benches one bot; the team is you plus the other two. Everyone plays 0–3 energy in secret from a limited budget; the saboteur may jam (−1) instead.',
      task: 'Choose who to bench, pick your energy card and tap Play card.',
      expect: kindIs('mission'),
      when: (s) => saboteurPrompt(s)?.phase === 'mission' && (saboteurPrompt(s) as { leader: number }).leader === 0,
    },
    { title: 'Only the total', body: 'Only the total is revealed, never the cards. Success: +2 to you. Failure: +2 to the saboteur.' },
    { title: 'A bot leads', body: 'Now a bot leads and picks the team.', task: 'Pick your energy card and tap Play card.', expect: kindIs('mission') },
    { title: 'Accuse', body: 'After the last mission you accuse one bot: right is +3 to you, wrong is +3 to the saboteur.', task: 'Choose a crew member and accuse them.', expect: kindIs('accuse'), when: (s) => saboteurPrompt(s)?.phase === 'accuse' },
  ],
  wrap: 'A real match runs the same way: missions, then one accusation. Most points wins.',
};

const bluff: GuideScript<any, BluffAction> = {
  id: 'bluff',
  goal: 'Finish with more points than your opponent.',
  tools: ['Press', 'Claim', 'Believe', 'Call it'],
  passive: (a) => a === 'press' || a === 'continue',
  steps: [
    { title: 'Your hidden tokens', body: 'You’ve drawn 2 tokens: Gold is worth 3, Silver 1, Stone 0. Only you can see them.' },
    { title: 'Press your luck', body: `Press draws another token, up to ${MAX_TOKENS}. A pressed token can be a Crack: the round busts and nobody scores.` },
    { title: 'Make your claim', body: 'Your opponent sees how many tokens you hold and your claim — not the tokens.', task: 'Pick a value and tap Claim. You can Press first.', expect: (a) => typeof a === 'object' && 'claim' in a },
    { title: 'Now you judge', body: 'This round the opponent draws and claims. You see how many tokens it holds and what it claims.', when: (s) => !playerClaims(s.rounds.length) },
    {
      title: 'Believe or call',
      body: `Believe: its claim scores. Call: if the tokens are worth at least the claim, it scores and you lose ${CALL_COST}; if not, it loses ${BLUFF_FINE} and you gain ${CATCH_BONUS}.`,
      task: 'Tap Believe or Call it.',
      expect: (a) => a === 'believe' || a === 'call',
    },
  ],
  wrap: 'You claim in odd rounds and judge in even rounds. The tokens are shown after every round. Most points wins.',
};

const defusal: GuideScript<any, DefusalAction> = {
  id: 'defusal',
  goal: 'Cut every safe wire before the fuse runs out. You win or lose together.',
  tools: ['Cut wire', 'Share a clue'],
  steps: [
    { title: 'Two live wires', body: 'Two of the wires are live. You and your teammate each hold private clues about which. Cut a live wire and the bomb goes off.' },
    { title: 'Your teammate shares first', body: 'On your turn your teammate shares one of its clues, then you cut. Your clues and the shared ones are on the board.' },
    { title: 'Cut a wire', body: 'You can only cut on your turn.', task: 'Tap a wire, then tap Cut wire.', expect: kindIs('cut') },
    {
      title: 'Share a clue',
      body: 'On your teammate’s turn you share one of your clues, then it cuts — or holds if it isn’t sure.',
      task: 'Tap one of your clues to share it.',
      expect: kindIs('share'),
      when: (s) => defusalPrompt(s)?.phase === 'share',
    },
  ],
  wrap: 'The fuse allows the safe wires plus 3 turns. Cut every safe wire in time to defuse it.',
};

const powerPlay: GuideScript<any, PowerAction> = {
  id: 'power-play',
  goal: `Take both of your opponent’s cards, or reach ${WIN_COINS} coins.`,
  tools: ['Income', 'Claim a role', 'Allow', 'Challenge'],
  steps: [
    { title: 'Roles and coins', body: 'The deck has three each of Treasurer, Thief, Guard and Oracle. You each hold two face-down cards and start with 2 coins.' },
    { title: 'Claim any role', body: 'On your turn take Income (+1), or claim a role and use it: Treasurer +3, Thief steals 2, Oracle sees one of their cards. You can claim a role you don’t hold.' },
    { title: 'Take your turn', body: 'Any claim can be challenged.', task: 'Tap an action.', expect: kindIs('act') },
    {
      title: 'Answer their claim',
      body: 'When the opponent claims a role you can allow it or challenge. True claim: the challenger loses a card. False: the claimant loses a card and the action fails.',
      task: 'Tap Allow or Challenge.',
      expect: kindIs('respond', 'block-answer'),
      when: (s) => {
        const p = powerPrompt(s);
        return p?.phase === 'respond' || p?.phase === 'block';
      },
    },
  ],
  cap: 6,
  wrap: `At the turn limit, more cards wins, then more coins. Take both their cards or reach ${WIN_COINS} coins to win outright.`,
};

const lastStand: GuideScript<any, any> = {
  id: 'last-stand',
  goal: 'Hold the valley until the end. You win or lose together.',
  tools: ['Douse', 'Firebreak', 'Refill'],
  steps: [
    { title: 'Six districts', body: 'Each district has a fire level from 0 to 3. At 4 it burns out for good. Two burned-out districts and the valley is lost.' },
    { title: 'Your teammate goes first', body: 'Each round your teammate announces its action. Then you choose yours.' },
    { title: 'Choose your action', body: 'Douse: −2 fire for 1 water. Firebreak: blocks spread into a district this round. Refill: more water.', task: 'Tap a district, then Douse or Firebreak — or tap Refill.', expect: any },
    { title: 'The fire moves', body: 'After both actions, every fire at 2 or more grows and spreads to its neighbours. Then new fires start.' },
    { title: 'Next round', body: 'Your teammate has announced again.', task: 'Choose your next action.', expect: any },
  ],
  wrap: 'A real match lasts more rounds. Hold out to the end to succeed.',
};

const liarsDice: GuideScript<any, DiceAction> = {
  id: 'liars-dice',
  goal: 'Make your opponent lose all of their dice.',
  tools: ['Bid', 'Raise', 'Liar!'],
  steps: [
    { title: 'Your cup', body: 'You and your opponent each rolled dice in secret. You see your own dice; theirs stay hidden.' },
    { title: 'What a bid means', body: 'A bid says “at least Q dice show face F” — counting both cups together, yours and theirs.' },
    { title: 'Make a bid', body: 'Each bid must raise the last one: more dice, or the same number of a higher face.', task: 'Pick how many dice and a face, then tap Bid.', expect: kindIs('bid') },
    {
      title: 'A call ends the round',
      body: 'When someone calls “Liar!”, all dice are shown. If the bid holds, the caller loses a die; if not, the bidder does. The loser opens the next round.',
      when: (s) => s.rounds?.length > 0,
    },
    {
      title: 'Raise or call',
      body: 'Your opponent has bid. You can raise it, or call “Liar!” if you doubt it.',
      task: 'Raise the bid — or tap Liar!',
      expect: kindIs('bid', 'liar'),
      when: (s) => liveBids(s).length > 0,
    },
  ],
  wrap: 'That’s the whole game. A real match goes on until one side runs out of dice.',
};

const codebreaker: GuideScript<any, CodeAction> = {
  id: 'codebreaker',
  goal: 'Find more than one target a round on average, together.',
  tools: ['Guess', 'Stop', 'Give a clue'],
  steps: [
    { title: 'One clue, one board', body: `Each round has ${TARGETS} targets, a trap and neutral words. The clue-giver sees which is which; the guesser sees only the clue: a theme and a number.` },
    {
      title: 'Guess',
      body: 'Your teammate gave this clue. Guess up to the number + 1. A target scores and you may go on; a neutral word ends the turn; the trap costs 3.',
      task: 'Tap a word you think fits the clue.',
      expect: kindIs('guess'),
      when: (s) => codePrompt(s)?.phase === 'guess',
    },
    { title: 'Stop or go on', body: 'After a target you can guess again or tap Stop. A miss ends the turn.' },
    {
      title: 'Give a clue',
      body: 'Now you see the key. Choose a theme and how many targets it fits. Your teammate guesses from that alone.',
      task: 'Pick a theme and a number, then send the clue.',
      expect: kindIs('clue'),
      when: (s) => codePrompt(s)?.phase === 'clue',
    },
  ],
  wrap: 'Clue-givers alternate every round. You succeed together by averaging more than one target a round.',
};

const gambit: GuideScript<any, any> = {
  id: 'gambit',
  goal: 'Bring 2 pieces home first.',
  tools: ['Step', 'Dash', 'Strike'],
  steps: [
    { title: 'Race home', body: 'Your pieces start on the bottom row and move up; your opponent’s move down. A piece that reaches the far row is home.' },
    { title: 'Three kinds of move', body: `Step: one square forward or sideways, always works. Dash: two straight ahead, works ${pct(DASH_P)} of the time. Strike: an enemy diagonally ahead, works ${pct(STRIKE_P)} — or you’re knocked back.` },
    { title: 'Move a piece', body: 'Every move shows its odds before you commit.', task: 'Tap one of your pieces, then tap the square to move it to.', expect: any },
    { title: 'Your opponent moves', body: 'It moves by the same rules, right after you.' },
    { title: 'Your turn again', body: 'Any piece, any of its moves.', task: 'Make your next move.', expect: any },
  ],
  cap: 6,
  wrap: 'At the turn limit: more pieces home wins, then more pieces in play, then more progress.',
};

const ARENA_GUIDES: Record<ArenaGameId, GuideDef> = {
  cooperation: { kind: 'arena', setup: { persona: 'collaborator', variant: 'classic', seed: 1 }, script: cooperation },
  'ultimatum-game': { kind: 'arena', setup: { persona: 'dealmaker', variant: 'standard', seed: 1 }, script: ultimatumGame },
  auction: { kind: 'arena', setup: { persona: 'investor', variant: 'standard', seed: 1 }, script: auction },
  market: { kind: 'arena', setup: { persona: 'dealmaker', variant: 'standard', seed: 1 }, script: market },
  signal: { kind: 'arena', setup: { persona: 'banker', variant: 'standard', seed: 1 }, script: signal },
  mole: { kind: 'arena', setup: { persona: 'investigator', variant: 'standard', seed: 1 }, script: mole },
  commons: { kind: 'arena', setup: { persona: 'conservator', variant: 'standard', seed: 1 }, script: commons },
  coalition: { kind: 'arena', setup: { persona: 'fair', variant: 'standard', seed: 2 }, script: coalition },
  inspector: { kind: 'arena', setup: { persona: 'rule-follower', variant: 'standard', seed: 1 }, script: inspector },
  travelers: { kind: 'arena', setup: { persona: 'cooperative', variant: 'standard', seed: 1 }, script: travelers },
  saboteur: { kind: 'arena', setup: { persona: 'planner', variant: 'standard', seed: 1 }, script: saboteur },
  bluff: { kind: 'arena', setup: { persona: 'cautious', variant: 'standard', seed: 1 }, script: bluff },
  defusal: { kind: 'arena', setup: { persona: 'methodical', variant: 'standard', seed: 1 }, script: defusal },
  'power-play': { kind: 'arena', setup: { persona: 'honest', variant: 'standard', seed: 1 }, script: powerPlay },
  'last-stand': { kind: 'arena', setup: { persona: 'coordinator', variant: 'standard', seed: 1 }, script: lastStand },
  'liars-dice': { kind: 'arena', setup: { persona: 'conservative', variant: 'standard', seed: 1 }, script: liarsDice },
  codebreaker: { kind: 'arena', setup: { persona: 'literal', variant: 'standard', seed: 1 }, script: codebreaker },
  gambit: { kind: 'arena', setup: { persona: 'safe', variant: 'standard', seed: 1 }, script: gambit },
};

const CLASSIC_GUIDES: Record<GameId, GuideDef> = {
  rps: { kind: 'classic', bot: 'repeater', seed: 1, script: rps },
  'split-steal': { kind: 'classic', bot: 'cooperator', seed: 1, script: splitSteal },
  'stag-hunt': { kind: 'classic', bot: 'conditional', seed: 1, script: stagHunt },
  'two-thirds': { kind: 'classic', bot: 'shallow', seed: 1, script: twoThirds },
  ultimatum: { kind: 'classic', bot: 'fair', seed: 1, script: ultimatum },
};

export const GUIDES: Record<GuideId, GuideDef> = { ...ARENA_GUIDES, ...CLASSIC_GUIDES };

// ── Board wiring: what glows, and what each taught move did ────────────────────────────────────────────────────
//
// FOCUS: per action step (by title), the controls that glow, as focus groups (src/guide/core.ts): the button that
// makes the move first, then what has to be picked before it. Labels are the boards' accessibility labels.
// RECAP: one line after a taught move — what was revealed and what it scored. Facts only, never a verdict.

const ACTIVE_WIRE = /^Wire \d+, [A-Za-z]+(?!.*cut by)/;

const FOCUS: Partial<Record<GuideId, Record<string, readonly FocusGroup[]>>> = {
  rps: { 'Make your first throw': [['Rock', 'Paper', 'Scissors']], 'Throw again': [['Rock', 'Paper', 'Scissors']] },
  'split-steal': { 'Choose in secret': [['Split', 'Steal']], 'Next round': [['Split', 'Steal']] },
  'stag-hunt': { 'Choose your hunt': [['Stag', 'Hare']], 'Next round': [['Stag', 'Hare']] },
  'two-thirds': { 'Pick your number': ['Lock in'], 'Round two': ['Lock in'] },
  ultimatum: { 'You propose first': ['Offer'], 'Accept or reject': [['Accept', 'Reject']] },
  cooperation: { 'Lock in your choice': [['Cooperate', 'Defect']], 'It remembers': [['Cooperate', 'Defect']] },
  'ultimatum-game': { 'Make your offer': ['Offer'], 'Accept or reject': [['Accept', 'Reject']] },
  auction: { 'Place your bid': [['Bid', 'Pass']], 'The next lot': [['Bid', 'Pass']] },
  market: { 'Set your price': ['Set price'], 'Next round': ['Set price'] },
  signal: { Decide: [['Invest', 'Pass']], 'Send a signal': [['Warn', 'Pitch', 'Stake']] },
  mole: { Interrogate: ['Question', /caught on camera/], 'Next round': ['Question', /caught on camera/], 'Name the Mole': ['Accuse', /caught on camera/] },
  commons: { 'Request your catch': ['Fish for'], 'Next round': ['Fish for'] },
  coalition: { 'Your vote': [['Accept', 'Reject']], 'Your proposal': ['Table the bill', /, \d+ seats$/] },
  inspector: { 'You’re the operator': [['Comply', 'Cut corners']], 'Inspect or trust': [['Inspect', 'Trust']] },
  travelers: { 'Make your claim': ['Claim'], 'Next round': ['Claim'] },
  saboteur: { 'Lead the mission': ['Play card', 'Bench'], 'A bot leads': ['Play card'], Accuse: ['Accuse', /missions, \d+ failed/] },
  bluff: { 'Make your claim': ['Claim'], 'Believe or call': [['Believe', 'Call it']] },
  defusal: { 'Cut a wire': ['Cut wire', ACTIVE_WIRE], 'Share a clue': ['Share and let it cut', /^Yours:/] },
  'power-play': { 'Take your turn': [['Income', 'Treasury', 'Steal', 'Foresight']], 'Answer their claim': [['Allow', 'Challenge', 'Accept', 'Block with Guard']] },
  'last-stand': { 'Choose your action': [[/: Douse /, /: Firebreak$/], /fire level/], 'Next round': [[/: Douse /, /: Firebreak$/], /fire level/] },
  'liars-dice': { 'Make a bid': ['Bid'], 'Raise or call': [['Bid', 'Liar!']] },
  codebreaker: { Guess: [/^Guess /], 'Give a clue': [/^[A-Z]+ · \d+$/, /^[A-Z]+$/] },
  gambit: { 'Move a piece': [/ (Step|Dash|Strike) here/, /, your piece(,|$)/], 'Your turn again': [/ (Step|Dash|Strike) here/, /, your piece(,|$)/] },
};

const signed = (x: number) => (x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0');
const pts = (x: number) => `${signed(x)} ${Math.abs(x) === 1 ? 'point' : 'points'}`;
/** The entry `key` gained by the move, if it gained one. */
function added<T>(before: { [k: string]: any }, after: { [k: string]: any }, key: string): T | null {
  const b = before[key] as T[];
  const a = after[key] as T[];
  return a.length > b.length ? a[a.length - 1] : null;
}
const COOP_WORD = { C: 'cooperated', D: 'defected' } as const;
const POWER_WORD = { income: 'took Income', treasury: 'claimed Treasurer', steal: 'claimed Thief to steal', foresight: 'claimed Oracle' } as const;

const RECAP: Record<GuideId, (b: any, a: any) => string | null> = {
  rps: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    const P = RPS_POINTS;
    const [you, bot] = r.r === 1 ? [P.win, P.loss] : r.r === 0 ? [P.tie, P.tie] : [P.loss, P.win];
    return `You threw ${r.p}, the bot threw ${r.b}: ${r.r === 1 ? 'your round' : r.r === 0 ? 'a tie' : 'the bot’s round'}. ${signed(you)} for you, ${signed(bot)} for the bot.`;
  },
  'split-steal': (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `You ${r.p === 'split' ? 'split' : 'stole'}, your opponent ${r.b === 'split' ? 'split' : 'stole'}: ${signed(r.ps)} for you, ${signed(r.bs)} for them.` : null;
  },
  'stag-hunt': (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `You hunted the ${r.p}, your partner the ${r.b}: ${signed(r.ps)} for you, ${signed(r.bs)} for your partner.` : null;
  },
  'two-thirds': (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    const st = roundStats(r);
    return `The average pick was ${st.average.toFixed(1)}, so the target was ${st.target.toFixed(1)}. You picked ${r.p}: ${pts(r.ps)}.`;
  },
  ultimatum: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    return r.proposer === 'player'
      ? `You offered ${r.offer} of ${ULT_PIE}; the bot ${r.accepted ? 'accepted' : 'rejected'}: ${signed(r.ps)} for you, ${signed(r.bs)} for the bot.`
      : `The bot offered you ${r.offer}; you ${r.accepted ? 'accepted' : 'rejected'}: ${signed(r.ps)} for you, ${signed(r.bs)} for the bot.`;
  },
  cooperation: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `You ${COOP_WORD[r.p as 'C' | 'D']}, your opponent ${COOP_WORD[r.b as 'C' | 'D']}: ${signed(r.ps)} for you, ${signed(r.bs)} for them.` : null;
  },
  'ultimatum-game': (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    return r.proposer === 'player'
      ? `You offered ${r.offer} of ${r.pool}; it ${r.accepted ? 'accepted' : 'rejected'}: ${r.ps} for you, ${r.bs} for it.`
      : `It offered you ${r.offer} of ${r.pool}; you ${r.accepted ? 'accepted' : 'rejected'}: ${r.ps} for you, ${r.bs} for it.`;
  },
  auction: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    if (r.winner === 0) return `You won the lot for ${r.price}. Its true value was ${r.value}: profit ${signed(r.value - r.price)}.`;
    return `${r.winner === null ? 'Nobody won the lot' : `A rival won the lot for ${r.price}`}. Its true value was ${r.value}.`;
  },
  market: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `You charged ${r.prices[0]} and sold ${r.units[0]}: profit ${signed(r.profits[0])}. Rivals charged ${r.prices.slice(1).join(' and ')}.` : null;
  },
  signal: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    const truth = r.strong ? 'Strong' : 'Weak';
    return r.sender === 'bot'
      ? `The venture was ${truth}. You ${r.invested ? 'invested' : 'passed'}: ${signed(r.ps)}.`
      : `The investor ${r.invested ? 'invested' : 'passed'} after your ${r.signal.charAt(0).toUpperCase()}${r.signal.slice(1)}. The venture was ${truth}: ${signed(r.ps)} for you.`;
  },
  mole: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `${suspectName(r.interrogated)} came across ${r.nervous ? 'nervous' : 'calm'}. Then every suspect accused someone.` : null;
  },
  commons: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `You landed ${r.catches[0]} of the ${r.requests[0]} you asked for. The lake went from ${r.lakeBefore} to ${r.lakeAfter} fish.` : null;
  },
  coalition: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    if (!r.passed) {
      const no = r.responses.findIndex((x: boolean | null) => x === false);
      return `${no >= 0 ? `${partyName(no)} ${no === 0 ? 'rejected' : 'rejected it'}` : 'It was rejected'}, so the bill failed: nobody scored.`;
    }
    return `The bill passed: ${r.proposal.shares[0] > 0 ? `you got ${r.proposal.shares[0]} points` : 'you weren’t in it'}.`;
  },
  inspector: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    const op = r.op === 'comply' ? 'complied' : 'cut corners';
    return r.operator === 'player'
      ? `You ${op} and it ${r.ins === 'inspect' ? 'inspected' : 'trusted you'}: ${signed(r.points[0])} for you, ${signed(r.points[1])} for it.`
      : `It ${op} and you ${r.ins === 'inspect' ? 'inspected' : 'trusted it'}: ${signed(r.points[0])} for you, ${signed(r.points[1])} for it.`;
  },
  travelers: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    return r ? `You claimed ${r.claims[0]}, the other traveller ${r.claims[1]}: you were paid ${r.pay[0]}, they were paid ${r.pay[1]}.` : null;
  },
  saboteur: (b, a) => {
    const m = added<any>(b, a, 'history');
    return m ? `The team played ${m.total} energy against a target of ${m.target}: the mission ${m.success ? 'succeeded' : 'failed'}.` : null;
  },
  bluff: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    const mine = r.claimant === 'player';
    if (r.bust) return `${mine ? 'You' : 'It'} drew a Crack: the round busted and nobody scored.`;
    const worth = tokenValue(r.tokens);
    return mine
      ? `You claimed ${r.claim}; it ${r.call ? 'called' : 'believed you'}. Your tokens were worth ${worth}: ${signed(r.points[0])} for you, ${signed(r.points[1])} for it.`
      : `It claimed ${r.claim}; you ${r.call ? 'called' : 'believed it'}. Its tokens were worth ${worth}: ${signed(r.points[0])} for you, ${signed(r.points[1])} for it.`;
  },
  defusal: (b, a) => {
    const t = added<any>(b, a, 'turns');
    if (!t) return null;
    const wire = (i: number) => `wire ${i + 1} (${WIRE_COLORS[i]})`;
    if (t.cutter === 'player') return t.cut === null ? null : `You cut ${wire(t.cut)}: ${t.live ? 'it was live and the bomb went off' : 'it was safe'}.`;
    return t.cut === null ? 'Your teammate held: it didn’t cut a wire this turn.' : `Your teammate cut ${wire(t.cut)}: ${t.live ? 'it was live and the bomb went off' : 'it was safe'}.`;
  },
  'power-play': (b, a) => {
    const turns = (a.turns as any[]).slice(b.turns.length);
    if (!turns.length) return null;
    return turns
      .slice(0, 2)
      .map((t) => {
        const who = t.actor === 'player' ? 'You' : 'It';
        const other = t.actor === 'player' ? 'it' : 'you';
        let s = `${who} ${POWER_WORD[t.move as keyof typeof POWER_WORD]}`;
        if (t.challenged) s += ` — ${other} challenged, and the claim was ${t.truthful ? 'true' : 'false'}`;
        else if (t.blocked) s += ` — ${other} blocked it`;
        s += t.succeeded ? '.' : ', so it failed.';
        const lost = [t.lost.player.length ? 'You lost a card.' : '', t.lost.bot.length ? 'It lost a card.' : ''].filter(Boolean).join(' ');
        return lost ? `${s} ${lost}` : s;
      })
      .join(' ');
  },
  'last-stand': (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (!r) return null;
    const you = r.you.kind === 'refill' ? 'You refilled your water' : `You ${r.you.kind === 'douse' ? 'doused' : 'cut a firebreak in'} ${DISTRICTS[r.you.d]}`;
    const fresh = r.ignited.length ? ` ${r.ignited.length === 1 ? 'A new fire' : `${r.ignited.length} new fires`} started.` : '';
    const lost = r.newlyBurned.length ? ` ${r.newlyBurned.map((d: number) => DISTRICTS[d]).join(' and ')} burned out.` : '';
    return `${you}. Then the fire spread.${fresh}${lost}`;
  },
  'liars-dice': (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (r) {
      const bid = r.bids[r.bids.length - 1];
      return `${r.caller === 'player' ? 'You' : 'They'} called “Liar!” on ${bidText(bid)}. There ${r.count === 1 ? 'was' : 'were'} ${r.count}: ${r.loser === 'player' ? 'you lose' : 'they lose'} a die.`;
    }
    const last = liveBids(a).at(-1);
    return last?.by === 'bot' ? `They raised to ${bidText(last)}.` : null;
  },
  codebreaker: (b, a) => {
    const r = added<any>(b, a, 'rounds');
    if (r) {
      const found = r.guesses.filter((g: number) => r.board.key[g] === 'target').length;
      const who = r.giver === 'player' ? 'Your teammate' : 'You';
      const trap = r.guesses.some((g: number) => r.board.key[g] === 'trap') ? ' and hit the trap' : '';
      return `${who} found ${found} ${found === 1 ? 'target' : 'targets'}${trap}: the team scored ${pts(r.points)} this round.`;
    }
    const g = (a.guessing as number[]).at(-1);
    const board = codePrompt(b)?.board;
    return g !== undefined && board ? `“${board.words[g]}” was a target.` : null;
  },
  gambit: (b, a) => {
    const turns = (a.turns as any[]).slice(b.turns.length);
    const mine = turns.find((t) => t.side === 'player');
    if (!mine) return null;
    const kind = mine.move.kind as 'step' | 'dash' | 'strike';
    let s = `Your ${kind} ${mine.success ? 'worked' : kind === 'strike' ? 'missed and you were knocked back' : 'missed: the piece stayed'}`;
    if (mine.home) s += ' — that piece is home';
    else if (mine.captured) s += ' and took a piece';
    const theirs = turns.find((t) => t.side === 'bot');
    return `${s}.${theirs ? ` Then your opponent moved${theirs.captured ? ' and took one of yours' : ''}.` : ''}`;
  },
};

/**
 * The buttons a board shows to move past a reveal ("Next round", "Next lot", "Continue"). Every action step lights
 * them last: they glow when the taught control isn't on screen yet, so the way forward is always lit.
 */
export const MOVE_ON: FocusGroup = ['Next round', 'Next Round', 'Next lot', 'Final Round', 'Continue'];

for (const id of GUIDE_IDS) {
  const script = (id in ARENA_GUIDES ? ARENA_GUIDES[id as ArenaGameId] : CLASSIC_GUIDES[id as GameId]).script;
  script.recap = RECAP[id];
  const focus = FOCUS[id] ?? {};
  for (const step of script.steps) if (focus[step.title]) step.focus = [...focus[step.title], MOVE_ON];
}

/** For tests: focus entries naming a step that doesn't exist. */
export const unknownFocusSteps = (): string[] =>
  Object.entries(FOCUS).flatMap(([id, byTitle]) => Object.keys(byTitle ?? {}).filter((t) => !GUIDES[id as GuideId].script.steps.some((s) => s.title === t)).map((t) => `${id}: ${t}`));

export { GUIDE_IDS, isGuideId };

/** The engine for a guide, built fresh (it holds no state of its own). */
export function guideEngine(id: GuideId): GuideEngine<any, any> {
  const g = GUIDES[id];
  return g.kind === 'arena' ? arenaGuideEngine(id as ArenaGameId, g.setup) : classicGuideEngine(id as GameId, g.bot, g.seed);
}
