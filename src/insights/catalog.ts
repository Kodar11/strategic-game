import type { Insight, InsightCheck, InsightGame, InsightSignals } from './types.ts';
import type { LessonId } from '../content/lessons.ts';

/**
 * Every insight, three per game (docs/LEARNING_LOOP_PLAN.md). Written to be read in a second: a title of a few words,
 * one sentence, a short "why". Signals name the game's reflection rules (src/reflections); tests check every name.
 * A check's options list the right answer and one or two tempting wrong ones.
 */

const ins = (id: string, game: InsightGame, title: string, line: string, why: string, signals: InsightSignals, check: InsightCheck, lesson?: LessonId): Insight => ({ id, game, title, line, why, signals, check, ...(lesson ? { lesson } : {}) });
const q = (prompt: string, options: string[], answer: number, why: string, level: 1 | 2 | 3 = 2): InsightCheck => ({ prompt, options, answer, why, level });

export const INSIGHTS: readonly Insight[] = [
  // ── Split or Steal ──────────────────────────────────────────────────────────
  ins('ss.future', 'split-steal', 'Trust needs a future', 'Splitting pays while both of you expect more rounds together.', 'Each split is an investment in the next round. Once both sides only steal, everyone gets crumbs.',
    { missed: ['steal-lock'], used: ['split-run'] },
    q('Ten rounds of Split or Steal with a stranger who split in round 1. What usually earns you the most?', ['Steal now, while they trust you', 'Split, and answer a steal with a steal', 'Always split, whatever they do'], 1, 'One grab usually ends the splitting, and never answering invites more steals. Matching their last move keeps trust paying.', 1), 'repeated-cooperation'),
  ins('ss.first', 'split-steal', 'Don’t steal first', 'The first steal starts a cycle that usually costs more than it wins.', 'Most players answer a steal with a steal. The one-round gain is paid back in the rounds after it.',
    { missed: ['stole-first'], missedOnlyIfLost: true },
    q('Five rounds in, you’ve both split every time. A steal now wins this round big. What usually follows?', ['They keep splitting: one steal is forgiven', 'They steal back, and the splitting ends', 'Nothing changes'], 1, 'People who get stolen from usually steal back. You win one round and lose the run of splits.', 1)),
  ins('ss.end', 'split-steal', 'The last round is different', 'With no round after it, trust has nothing left to protect, and they know it too.', 'Earlier splits were partly an investment in later rounds. In the final round that reason is gone for both of you.',
    { used: ['last-round-steal'] },
    q('Final round of Split or Steal. You’ve both split all game. What’s the risk if you split?', ['None: they’ve split all game', 'They may steal now, because nothing comes after', 'The scores reset'], 1, 'Their splits protected future rounds. With none left, stealing is safe for them, and they know it.', 2)),

  // ── Rock, Paper, Scissors ───────────────────────────────────────────────────
  ins('rps.habit', 'rps', 'Habits get read', 'A fixed reaction to winning or losing is a pattern someone can find.', 'Once an opponent knows what you do after a loss, your next throw is known before you make it.',
    { missed: ['win-stay', 'lose-shift'], missedOnlyIfLost: true },
    q('After every loss you switch to whatever would have beaten your last throw. What can an opponent do?', ['Nothing: switching is random enough', 'Predict your next throw and beat it', 'Only guess, like with any throw'], 1, 'A rule like that is a pattern. Spot it once and every later throw is predictable.', 1), 'predictability-trap'),
  ins('rps.random', 'rps', 'Random is a strategy', 'When you can’t read them, mixing evenly leaves nothing of yours to read.', 'A favourite throw can be exploited. An even, unpredictable mix can’t be beaten on average.',
    { missed: ['favourite-throw'], missedOnlyIfLost: true },
    q('Your opponent is good at spotting patterns, and you can’t find one in their play. Safest plan?', ['Throw Rock most: it’s solid', 'Mix all three evenly and unpredictably', 'Copy their last throw'], 1, 'Anything regular can be read. An even, random mix gives them nothing to aim at.', 1), 'predictability-trap'),
  ins('rps.read', 'rps', 'Find their pattern first', 'Bots have habits too: watch what they do after a win and after a loss.', 'A pattern you find is worth more than a clever plan of your own.',
    {},
    q('The bot threw Rock, Paper, Scissors, Rock, Paper. What should you throw next?', ['Paper', 'Rock', 'Scissors'], 1, 'It cycles Rock → Paper → Scissors, so Scissors comes next. Rock beats Scissors.', 1)),

  // ── Two-Thirds Guess ────────────────────────────────────────────────────────
  ins('tt.deeper', 'two-thirds', 'One step deeper than the room', 'Aim one step beyond what the crowd will guess, not ten.', 'The winner is closest to two-thirds of the average. Guess where people land, then go one step lower.',
    { missed: ['highest-pick'], used: ['won-round'] },
    q('Nearly everyone in a big crowd picks 30. The winner is closest to two-thirds of the average. Your best guess?', ['30', '20', '0'], 1, 'With the average near 30, two-thirds of it is 20.', 1), 'strategy-detective'),
  ins('tt.trend', 'two-thirds', 'The target keeps falling', 'Players learn each round, so last round’s target is already too high.', 'Everyone saw the last target, and many will go below it. Aim under it, not at it.',
    { missed: ['chased-last-target'] },
    q('Last round’s target was 24, and everyone saw it. A sensible guess now?', ['24, the last target', 'About 16, two-thirds of it', '50, to be safe'], 1, 'If people aim near 24, the new average is near 24, and two-thirds of that is about 16.', 2), 'strategy-detective'),
  ins('tt.people', 'two-thirds', 'Model real people', 'Zero is the “perfect” answer, but real players stop thinking early.', 'Theory says everyone reasons down to 0. Real groups stop after a step or two, so the winner sits above 0.',
    {},
    q('Round one with newcomers. Theory says guess 0. What usually wins?', ['0', 'Around 20 to 30', '50'], 1, 'Newcomers average around 30 to 40, so two-thirds of that is about 20 to 25. Zero wins only when everyone reasons all the way.', 2), 'strategy-detective'),

  // ── Quick Ultimatum ─────────────────────────────────────────────────────────
  ins('ul.something', 'ultimatum', 'Something beats nothing', 'Refusing a small offer costs you as much as it costs them.', 'A refusal punishes them, but it also throws away your share. Do it only when it buys you something later.',
    { missed: ['you-rejected'], used: ['accepted-little'] },
    q('You’re offered 2 of 10 coins. Refuse, and you both get nothing. There’s only one round. What earns you more?', ['Refuse: it’s unfair', 'Accept the 2', 'It makes no difference'], 1, 'Refusing costs you the 2, and with no next round it buys you nothing.', 1), 'bargaining'),
  ins('ul.survive', 'ultimatum', 'Offers must survive a “no”', 'An offer is only good if it’s accepted, and people refuse what feels unfair.', 'The smallest possible offer is often refused, even though refusing costs them. Leave enough to make yes easy.',
    { missed: ['offer-rejected'], used: ['lean-offer-accepted'] },
    q('You split 10 coins. If they refuse, you both get nothing. Which offer usually earns you the most?', ['Offer 1: anything beats nothing for them', 'Offer 3 or 4', 'Offer 9'], 1, 'Offers of 1 or 2 are often refused. Offers of 3 or 4 are usually accepted and still leave you most of the pot.', 1), 'bargaining'),
  ins('ul.test', 'ultimatum', 'Don’t give more than needed', 'An even split is safe, but a slightly smaller offer is often accepted too.', 'If 5–5 always works, you don’t know where their line is. A small test can raise your share.',
    { missed: ['even-splitter'] },
    q('Your 5–5 offers have been accepted every time. What could you try?', ['Nothing: 5–5 is the only safe offer', 'A slightly smaller offer, like 4', 'Offer 1 to see what happens'], 1, 'A small step down tests their line at little risk. A big jump to 1 is likely refused.', 2), 'bargaining'),

  // ── Stag Hunt ───────────────────────────────────────────────────────────────
  ins('sh.expect', 'stag-hunt', 'Expectations decide', 'The stag needs both of you, so go when you expect them to go.', 'Hunting alone gets nothing. What your partner is likely to do matters more than the size of the prize.',
    { missed: ['stag-alone'], used: ['stag-run'] },
    q('Your partner took the hare the last three rounds. The stag pays 5 each only if both go. Best move now?', ['The stag: hope they switch', 'The hare, until they show they’ll hunt', 'It makes no difference'], 1, 'Alone, the stag pays nothing. Wait for a sign they’ll join you.', 1), 'coordination-problem'),
  ins('sh.lead', 'stag-hunt', 'Someone has to move first', 'Two careful players can stay stuck on the hare forever.', 'Each safe choice makes sense alone, but together they lock in the worse outcome. One brave move can unlock the better one.',
    { missed: ['hare-lock'], used: ['stag-run'] },
    q('You’ve both taken the hare for five rounds. A stag attempt alone gets 0. What could break the deadlock?', ['Keep taking the hare', 'Try the stag once, to show you’re willing', 'Wait for them to move'], 1, 'A single attempt costs little and tells them you’re ready to hunt together.', 2), 'coordination-problem'),
  ins('sh.join', 'stag-hunt', 'Answer trust with trust', 'When your partner goes for the stag, joining them pays more than playing safe.', 'Their stag attempt is a signal. Matching it gets you both the best outcome.',
    { missed: ['hare-while-they-stag'], used: ['stag-run'] },
    q('Your partner hunted the stag alone last round. What does that tell you?', ['They’re careless: take the hare', 'They want to hunt together: join them', 'Nothing at all'], 1, 'Going for the stag alone is costly. It shows they’re willing, and joining them pays you both.', 1), 'coordination-problem'),

  // ── The Cooperation Game ────────────────────────────────────────────────────
  ins('co.answer', 'cooperation', 'Answer, then forgive', 'Reply to a defection once, then go back to cooperating.', 'Answering shows defection doesn’t pay; forgiving stops an endless feud. Firm but not endless wins most matches.',
    { missed: ['mutual-defection-run'], used: ['answered', 'mutual-coop-run'], usedOnlyIfWon: true },
    q('Your opponent defected once after four rounds of cooperating. What usually works best?', ['Defect for the rest of the match', 'Defect once, then cooperate again', 'Ignore it and keep cooperating'], 1, 'One answer shows defection costs them; going back to cooperating keeps the good rounds coming.', 1), 'repeated-cooperation'),
  ins('co.end', 'cooperation', 'The end changes the game', 'As the last round nears, the reason to cooperate fades for both of you.', 'Cooperation is protected by the rounds still to come. In the final round, nothing protects it.',
    { used: ['final-defection'] },
    q('Final round. Your opponent has cooperated all game. What’s different now?', ['Nothing', 'Neither of you has a future round to protect', 'Defecting is now punished harder'], 1, 'Earlier, defecting risked their answer next round. In the last round there’s no next round.', 2), 'repeated-cooperation'),
  ins('co.slip', 'cooperation', 'Not every defection is a betrayal', 'When moves can slip, a little forgiveness keeps cooperation alive.', 'If every accident is punished, one slip can start a long feud. Forgiving the odd defection costs less.',
    { used: ['coop-after-defection'], usedOnlyIfWon: true },
    q('In this match, moves sometimes come out wrong by accident. Your opponent defected once, out of nowhere. Best response?', ['Punish it hard', 'Forgive once and watch', 'Defect for good'], 1, 'It may have been a slip. Forgiving once costs little; a feud costs a lot.', 2), 'repeated-cooperation'),

  // ── The Ultimatum Game ──────────────────────────────────────────────────────
  ins('ug.walk', 'ultimatum-game', 'Know your walk-away', 'Never refuse an offer worth more than your walk-away.', 'Refusing gives you your walk-away. If the offer beats it, refusing just costs you the difference.',
    { missed: ['refused-gain'], used: ['walked-away'] },
    q('Your walk-away is 3. You’re offered 5 from a 10-token pool. What does refusing cost you?', ['Nothing', '2 tokens', '5 tokens'], 1, 'Refuse and you get your walk-away of 3 instead of 5.', 1), 'bargaining'),
  ins('ug.survive', 'ultimatum-game', 'Leave enough for a yes', 'An offer that feels unfair gets refused, even when refusing costs them.', 'Their walk-away and their sense of fairness both set a line. Offer just above it.',
    { missed: ['offer-refused'], used: ['lean-accepted'] },
    q('Pool of 20. Their walk-away is 4. Which offer is most likely to pass and still pay you well?', ['4: exactly their walk-away', '7', '12'], 1, 'At 4 they gain nothing by accepting and may refuse. 7 is clearly better for them and keeps most of the pool for you.', 2), 'bargaining'),
  ins('ug.generous', 'ultimatum-game', 'Fair can be too generous', 'Giving half or more every time leaves points on the table.', 'If every generous offer passes, a smaller one probably would too. Test the line.',
    { missed: ['generous'] },
    q('Every offer you’ve made gave away at least half the pool, and all passed. What could you try?', ['Keep giving half: it’s safest', 'Offer a bit less next time', 'Offer the minimum'], 1, 'A small step down tests where their line is; the minimum is likely refused.', 2), 'bargaining'),

  // ── The Auction House ───────────────────────────────────────────────────────
  ins('au.curse', 'auction', 'The winner’s curse', 'If you win, you probably outbid everyone’s estimate, so bid below yours.', 'Winning means your estimate was the most optimistic in the room. Shade your bid to allow for that.',
    { missed: ['won-at-a-loss'], used: ['won-with-profit'] },
    q('Five bidders each get a rough estimate of a lot’s value. You win by bidding your estimate exactly. What’s likely?', ['You got a bargain', 'You probably overpaid', 'You paid exactly its value'], 1, 'The highest estimate tends to be too high. Winning at your estimate often means paying too much.', 2), 'auctions'),
  ins('au.ceiling', 'auction', 'Your estimate is your ceiling', 'Don’t let the room push you above your own estimate.', 'Other bidders’ excitement doesn’t change what the lot is worth to you.',
    { missed: ['above-estimate'], used: ['won-with-profit'] },
    q('Your estimate for a lot is 40. Other bidders seem keen. Your highest sensible bid?', ['About 50, to match the room', 'Below 40', 'Exactly 40'], 1, 'Above 40 you expect to lose money. Bidding a little below leaves room for your estimate being high.', 1), 'auctions'),
  ins('au.profit', 'auction', 'Profit, not wins', 'Winning lots isn’t the goal; paying less than they’re worth is.', 'One cheap lot beats three expensive ones. Count the margin, not the trophies.',
    { used: ['won-with-profit'], usedOnlyIfWon: true },
    q('Which auction went better? A: you won 3 lots and lost 10 in total. B: you won 1 lot and gained 6.', ['A: more lots', 'B: a real gain', 'Equally good'], 1, 'The score counts what you gained, not how many lots you carried home.', 1), 'auctions'),

  // ── Market Rivals ───────────────────────────────────────────────────────────
  ins('mk.cost', 'market', 'Never price below cost', 'Below cost, every extra sale loses money.', 'Winning customers at a loss only makes the loss bigger.',
    { missed: ['below-cost'] },
    q('Your cost per unit is 8. A rival prices at 7. Should you match them at 7?', ['Yes: customers matter most', 'No: every sale would lose money', 'Only for one round'], 1, 'At 7 you lose 1 on every unit. More customers means more loss.', 1), 'market-competition'),
  ins('mk.war', 'market', 'Price cuts get answered', 'Cut your price and rivals usually follow, and the gain disappears.', 'A cut wins customers for a round, then rivals match it. Everyone ends up on thinner margins.',
    { missed: ['cut-then-rivals'], missedOnlyIfLost: true },
    q('You cut your price and won customers. What usually happens next round?', ['Rivals keep their prices', 'Rivals cut too, and your gain disappears', 'Customers stop buying'], 1, 'Rivals lose customers to your cut, so they answer it. The advantage rarely lasts.', 2), 'market-competition'),
  ins('mk.margin', 'market', 'Margin times customers', 'The cheapest price rarely earns the most.', 'Profit is margin times sales. A slightly higher price can earn more on fewer customers.',
    { missed: ['cheapest'], missedOnlyIfLost: true },
    q('Your cost is 6. Price 10 sells 30 units; price 14 sells 20. Which earns more?', ['Price 10', 'Price 14', 'The same'], 1, 'At 10: 4 × 30 = 120. At 14: 8 × 20 = 160.', 2), 'market-competition'),

  // ── The Hidden Signal ───────────────────────────────────────────────────────
  ins('sg.cheap', 'signal', 'Cheap talk is cheap', 'A claim that costs nothing to make proves nothing.', 'Honest and dishonest senders can both send a free message, so it can’t tell them apart.',
    { missed: ['trusted-free-pitch'] },
    q('A seller says “this car has never had an accident”. Saying it costs nothing, true or not. How much should it change your mind?', ['A lot: they said it clearly', 'Very little', 'You should assume the opposite'], 1, 'Both honest and dishonest sellers say it, so it barely separates them.', 1), 'signaling'),
  ins('sg.test', 'signal', 'Trust your own evidence', 'When your test and their word disagree, lean on the test.', 'The sender gains when you invest. Your own evidence has no reason to flatter you.',
    { missed: ['test-vs-signal'], missedOnlyIfLost: true },
    q('The sender says the venture is strong; your own test says weak. They earn a fee whenever you invest. Which do you lean on?', ['The sender', 'Your test', 'Neither: flip a coin'], 1, 'The sender is paid to say “strong”. Your test isn’t.', 1), 'signaling'),
  ins('sg.costly', 'signal', 'Costly signals convince', 'A signal means something when faking it would cost too much.', 'If only a strong venture can afford the signal, seeing it tells you the venture is strong.',
    { missed: ['passed-strong'], missedOnlyIfLost: true },
    q('One seller offers a two-year warranty. Fixing a bad car under warranty would cost them more than they earn. What does it tell you?', ['Nothing: warranties are just sales talk', 'The car is probably good', 'The seller is desperate'], 1, 'Only a seller with a good car can afford that warranty, so offering it reveals the car is good.', 2), 'signaling'),

  // ── The Mole ────────────────────────────────────────────────────────────────
  ins('mo.room', 'mole', 'The crowd isn’t evidence', 'Many people repeating one suspicion is still one suspicion.', 'Votes copy each other. Weigh independent clues, not how loud the agreement is.',
    { missed: ['followed-the-room'], missedOnlyIfLost: true },
    q('Everyone accuses the same suspect, but each is repeating the last accusation they heard. How much should that count?', ['A lot: everyone agrees', 'Little: it’s one opinion repeated', 'Accuse someone else'], 1, 'Copies of one opinion add no new information.', 1), 'bayesian-uncertainty'),
  ins('mo.tell', 'mole', 'One answer isn’t proof', 'A single nervous reply is weak evidence on its own.', 'Honest people get nervous too. One tell should shift your view, not decide it.',
    { missed: ['nervous-tell'], missedOnlyIfLost: true },
    q('One suspect seemed nervous in a single interview. The camera evidence points elsewhere. What do you do?', ['Accuse the nervous one', 'Weigh the camera evidence more', 'Ignore both'], 1, 'Nerves show up in honest people too. Recorded evidence is stronger.', 2), 'bayesian-uncertainty'),
  ins('mo.camera', 'mole', 'Hard evidence first', 'What was recorded beats how someone came across.', 'Impressions are easy to misread. Camera pairs rule people in or out.',
    { missed: ['off-camera'], missedOnlyIfLost: true },
    q('A suspect never appeared in any camera pair, but you have a bad feeling about them. Accuse them?', ['Yes: trust your gut', 'No: the cameras point elsewhere', 'Only if the room agrees'], 1, 'Feelings are cheap evidence. Let the record decide.', 1), 'bayesian-uncertainty'),

  // ── The Commons ─────────────────────────────────────────────────────────────
  ins('cm.collapse', 'commons', 'Overfishing sinks everyone', 'If the boats take too much, the lake collapses and nobody catches anything.', 'Each extra fish helps you now but drains what the lake can regrow.',
    { missed: ['collapse'] },
    q('The lake regrows only if enough fish are left. Every boat asks for a bit more this round. What happens?', ['Everyone gains a little', 'The lake may collapse, and all catches stop', 'Nothing changes'], 1, 'Small extra takes add up. Past the limit, the stock collapses for everyone.', 1), 'cooperation-trap'),
  ins('cm.share', 'commons', 'More now means less later', 'Taking more than others helps you today and costs everyone tomorrow.', 'Your restraint keeps the stock alive; your grab is paid for later by all the boats, you included.',
    { missed: ['took-more'], used: ['held-back'], missedOnlyIfLost: true, usedOnlyIfWon: true },
    q('You could take 8 fish while others take 4. The lake is near its limit. What’s the long-run effect?', ['You end up richest', 'The lake shrinks and future catches fall for everyone', 'Nothing'], 1, 'Near the limit, a big take shrinks what regrows, so later rounds pay less for everyone.', 2), 'cooperation-trap'),
  ins('cm.left', 'commons', 'Watch what’s left', 'When requests are rationed, the lake is telling you it’s running low.', 'Rationing means demand passed supply. Ease off before it collapses.',
    { missed: ['rationed'], missedOnlyIfLost: true },
    q('This round you got 6 of the 9 fish you asked for. What does that say?', ['Bad luck', 'Demand is above what the lake can give', 'Ask for more next time'], 1, 'Rationing means everyone asked for more than was there. It’s a warning.', 2), 'cooperation-trap'),

  // ── The Coalition ───────────────────────────────────────────────────────────
  ins('cl.reason', 'coalition', 'Every partner needs a reason', 'A deal passes only if each partner gets more than they’d expect elsewhere.', 'Keeping too much for yourself gives partners a reason to vote no.',
    { missed: ['proposal-failed'], used: ['deal-passed'] },
    q('Your proposal keeps 70 of 100 points and gives two partners 15 each. It was voted down. Why, most likely?', ['Bad luck', 'Your partners could expect more in another deal', 'Proposals always fail first'], 1, 'Partners compare your offer with what they could get elsewhere. 15 wasn’t enough.', 1), 'coalitions'),
  ins('cl.holdout', 'coalition', 'Holding out can leave you out', 'Turning down a fair share can end with a deal that gives you nothing.', 'Others can build a majority without you. A decent offer now beats zero later.',
    { missed: ['you-vetoed'], missedOnlyIfLost: true },
    q('You’re offered 25 of 100 points. You want more, but others could pass a deal without you. Best move?', ['Veto and wait for more', 'Take the 25', 'Abstain'], 1, 'If they can form a majority without you, holding out risks getting nothing.', 2), 'coalitions'),
  ins('cl.cheap', 'coalition', 'Cheap partners get picked', 'Coalitions form from the partners who are cheapest to satisfy.', 'A proposer needs just enough votes, so they pick partners who ask for least.',
    { missed: ['left-out'], missedOnlyIfLost: true },
    q('A deal passed without you, though your seats didn’t change. Why, most likely?', ['They dislike you', 'Others were cheaper to include', 'It was random'], 1, 'A majority only needs enough seats. Partners who ask for less get chosen.', 2), 'coalitions'),

  // ── The Inspector ───────────────────────────────────────────────────────────
  ins('in.watch', 'inspector', 'People respond to being watched', 'Cutting corners rises when nobody checks.', 'If inspections are predictable, operators learn when it’s safe to cut. Check unpredictably.',
    { missed: ['trusted-cut'], used: ['caught'] },
    q('You inspect every third round, like clockwork. What does a smart operator do?', ['Comply every round', 'Cut corners in the rounds you skip', 'Stop playing'], 1, 'A predictable schedule tells them exactly when cutting is safe.', 1), 'incentive-shift'),
  ins('in.gamble', 'inspector', 'Cutting is a bet on attention', 'Each cut corner is a gamble that this round isn’t checked.', 'The fine when caught often outweighs the saving. Count both before you cut.',
    { missed: ['fined'], used: ['cut-unseen'], missedOnlyIfLost: true, usedOnlyIfWon: true },
    q('Cutting saves 3. Getting caught costs 10. They inspect about half the time. Worth it on average?', ['Yes: you save 3', 'No: you expect to lose 2', 'It’s even'], 1, 'Half the time you save 3, half the time you lose 10 − 3 = 7 net. On average that’s −2.', 3), 'incentive-shift'),
  ins('in.cost', 'inspector', 'Checks cost too', 'An inspection that finds nothing still costs you.', 'Inspect enough to keep cutting unattractive, not every round.',
    { missed: ['inspected-clean'], missedOnlyIfLost: true },
    q('Each inspection costs you 2. The operator has been honest every round. Inspect every round?', ['Yes: always be sure', 'No: inspect sometimes, unpredictably', 'Never inspect again'], 1, 'Constant checks waste points; never checking invites cutting. Occasional, unpredictable checks do the job.', 2), 'incentive-shift'),

  // ── The Traveler’s Dilemma ──────────────────────────────────────────────────
  ins('tr.spiral', 'travelers', 'Undercutting spirals down', 'Each undercut invites one back, until both claims are tiny.', 'Undercutting wins one round, but a race to the bottom leaves both of you worse off.',
    { missed: ['spiral'], used: ['matched-high'], missedOnlyIfLost: true },
    q('You both claimed 20 last round. Undercutting to 19 wins a small bonus now. What usually follows?', ['They keep claiming 20', 'They undercut you back, and claims keep falling', 'The game ends'], 1, 'They answer your undercut, then you answer theirs. The claims slide down for both.', 2), 'iterated-dominance'),
  ins('tr.high', 'travelers', 'High claims pay when trust holds', 'Two high claims beat two clever low ones.', 'The theory points to the bottom, but players who keep claiming high together both earn more.',
    { used: ['matched-high'], usedOnlyIfWon: true },
    q('Theory says claim 2. Two players both claim 20 instead. Who does better?', ['The theory: 2 is safe', 'The high claimers, by a lot', 'Nobody'], 1, 'Both claiming 20 pays about 20 each; both claiming 2 pays 2 each.', 1), 'iterated-dominance'),
  ins('tr.once', 'travelers', 'One undercut isn’t a war', 'Answer an undercut once, then offer high again.', 'Matching their low claim forever locks you both low. A return to high claims can restart the good rounds.',
    { missed: ['undercut-you'], missedOnlyIfLost: true },
    q('They undercut you once after several high rounds. What usually works?', ['Claim the minimum from now on', 'Match them once, then go high again', 'Ignore it'], 1, 'A short answer shows undercutting costs them; returning high keeps both scores up.', 2), 'iterated-dominance'),

  // ── The Saboteur ────────────────────────────────────────────────────────────
  ins('sb.who', 'saboteur', 'Failure says what, not who', 'A failed mission tells you someone held back, not who.', 'Look for who was in the failed missions and not in the successful ones.',
    { missed: ['failed-mission'], missedOnlyIfLost: true },
    q('A mission with Ana, Ben and Cal failed. One with Ben, Cal and Dee succeeded. Who looks most suspicious?', ['Ben', 'Ana', 'Dee'], 1, 'Ben and Cal were on the success too. Ana was only on the failure.', 2), 'bayesian-uncertainty'),
  ins('sb.bench', 'saboteur', 'Change the team to learn', 'Benching one player and watching the result narrows the suspects.', 'Each new combination is an experiment. A success without someone points away from the rest.',
    { used: ['you-benched'], usedOnlyIfWon: true },
    q('You lead the next mission and suspect one of four players. What helps you learn most?', ['Keep the same team', 'Bench one suspect and see if it succeeds', 'Bench yourself'], 1, 'If the mission succeeds without them, they look guilty; if it fails, look elsewhere.', 2), 'bayesian-uncertainty'),
  ins('sb.self', 'saboteur', 'Your moves are evidence too', 'Others read your plays the way you read theirs.', 'Playing no energy on a mission that fails makes you look like the saboteur.',
    { missed: ['your-zero'], missedOnlyIfLost: true },
    q('You played 0 energy and the mission fell short. How does that look to the crew?', ['Fine: nobody knows', 'Suspicious: you look like the saboteur', 'Helpful'], 1, 'From outside, a zero on a failed mission looks like sabotage.', 1), 'bayesian-uncertainty'),

  // ── Bluff ───────────────────────────────────────────────────────────────────
  ins('bl.bold', 'bluff', 'A bold bluff invites a call', 'The bigger the claim, the more likely someone checks it.', 'Unlikely claims are worth challenging. Bluff where the claim still sounds plausible.',
    { missed: ['bluff-called'], used: ['bluff-believed'] },
    q('You hold a low token. Which claim is least likely to be called?', ['The highest possible value', 'A modest value just above yours', 'Exactly your value'], 1, 'A modest claim is believable; the top value draws a challenge.', 2), 'signaling'),
  ins('bl.call', 'bluff', 'Confidence isn’t evidence', 'Call claims the odds say are unlikely, however calmly they’re made.', 'Bluffers sound as sure as honest players. Judge the claim, not the tone.',
    { used: ['your-call'], usedOnlyIfWon: true },
    q('Your opponent claims a value that only 1 token in 10 could have, and says it calmly. Call?', ['No: they sound sure', 'Yes: the odds say it’s probably a bluff', 'Only if they hesitate'], 1, 'A calm voice costs nothing. A 1-in-10 claim is usually false.', 2), 'signaling'),
  ins('bl.stop', 'bluff', 'Know when to stop pressing', 'Each extra draw risks the whole round.', 'Pressing raises your score but also the chance of a crack that wipes it out.',
    { missed: ['cracked'] },
    q('You’ve drawn 4 tokens safely. One more could crack and wipe the round. When should you stop?', ['Never: push your luck', 'When the risk outweighs what one more token adds', 'After exactly 5'], 1, 'Each draw adds a little and risks everything. Stop when the risk gets too big.', 2), 'signaling'),

  // ── The Defusal ─────────────────────────────────────────────────────────────
  ins('df.count', 'defusal', 'Count what’s still possible', 'Before cutting, count the wire pairs your clues still allow.', 'A cut is safe only when every possibility left says so.',
    { missed: ['live-cut'], used: ['defused'], usedOnlyIfWon: true },
    q('Your clues still allow three possible pairs of live wires. Is a cut safe now?', ['Yes: one of them must be safe', 'Only a wire that’s dead in all three', 'Any wire'], 1, 'If even one remaining possibility makes a wire live, cutting it is a gamble.', 2), 'bayesian-uncertainty'),
  ins('df.share', 'defusal', 'Share the clue they need', 'Give your teammate the clue that rules out the most.', 'A clue that confirms what they know helps little; one that removes options helps most.',
    { missed: ['teammate-live-cut'], used: ['first-share'], missedOnlyIfLost: true, usedOnlyIfWon: true },
    q('Your teammate already knows the blue wires are safe. Which clue helps most?', ['“Blue wires are safe”', 'A clue about the red wires', 'No clue: let them guess'], 1, 'Repeating what they know wastes a turn. New information narrows their options.', 1), 'coordination-problem'),
  ins('df.sure', 'defusal', 'Sure beats fast', 'A safe cut you’re certain of beats a quick guess.', 'Time matters, but a wrong cut ends everything.',
    {},
    q('Three turns left on the fuse. One cut is certain but slow to confirm; another is a quick guess. Which?', ['The quick guess', 'The certain one', 'Wait'], 1, 'With turns left, certainty is worth more than speed.', 1), 'bayesian-uncertainty'),

  // ── The Power Play ──────────────────────────────────────────────────────────
  ins('pp.challenge', 'power-play', 'Challenge what would pay to fake', 'Doubt a claim when lying would help them most.', 'Claims that bring a big reward are the ones worth faking, and the ones worth checking.',
    { missed: ['challenge-lost'], used: ['challenge-won'] },
    q('Your opponent claims the role that steals 3 coins, when they badly need coins. Most worth challenging?', ['No: they wouldn’t dare lie', 'Yes: that’s exactly the claim worth faking', 'Only if you’re ahead'], 1, 'When a lie would pay them most, the claim deserves a challenge.', 2), 'credibility'),
  ins('pp.bluff', 'power-play', 'Bluff where it’s believable', 'Claim roles your earlier play makes plausible.', 'A claim that fits what you’ve shown is rarely challenged.',
    { missed: ['your-bluff-caught'] },
    q('You haven’t claimed the Guard all game, and now you suddenly need it. Is bluffing Guard safe?', ['Yes: any claim works', 'Risky: it doesn’t fit your play', 'Totally safe'], 1, 'A sudden, convenient claim looks like a bluff. Consistent claims are believed.', 2), 'credibility'),
  ins('pp.slow', 'power-play', 'Safe income is slow income', 'Never claiming anything is safe, but rarely enough to win.', 'Plain income can’t be challenged, but rivals who claim roles grow faster.',
    { missed: ['quiet-income'], missedOnlyIfLost: true },
    q('You took plain Income every turn and never got challenged. You still lost. Why, most likely?', ['Bad luck', 'Claiming roles grows faster than safe income', 'Income is broken'], 1, 'Safety cost you speed. Well-chosen claims pay more.', 1), 'credibility'),

  // ── The Last Stand ──────────────────────────────────────────────────────────
  ins('ls.next', 'last-stand', 'Fight the fire about to spread', 'Put out the district closest to burning out first.', 'A fire that’s about to spread is tomorrow’s bigger problem.',
    { missed: ['burned-out'], used: ['held'], usedOnlyIfWon: true },
    q('One district is one round from burning out; another just caught fire. Which do you douse?', ['The new fire', 'The one about to burn out', 'Neither: refill'], 1, 'The nearly burnt district is lost next round if you don’t act. The new one can wait a turn.', 1), 'coordination-problem'),
  ins('ls.split', 'last-stand', 'Don’t double up', 'Two of you on one fire wastes water another fire needs.', 'Coordinate so each bucket goes where it counts.',
    { missed: ['double-douse'] },
    q('Your teammate is dousing the north district. Two fires are burning. Where do you go?', ['North too, to be sure', 'The other fire', 'Refill the water'], 1, 'Doubling up wastes a bucket while the other fire grows.', 1), 'coordination-problem'),
  ins('ls.supply', 'last-stand', 'Refill before you run dry', 'Refill while you can afford a round off, not when the water is gone.', 'An empty supply in a bad round loses districts.',
    { used: ['refills'], usedOnlyIfWon: true },
    q('Water is low and only one small fire is burning. Best time to refill?', ['Now, while it’s quiet', 'When the water hits zero', 'Never'], 0, 'A quiet round is the cheapest time to refill.', 1), 'coordination-problem'),

  // ── Liar’s Dice ─────────────────────────────────────────────────────────────
  ins('ld.count', 'liars-dice', 'Count the dice you can’t see', 'Judge a bid by what the hidden dice can plausibly hold.', 'Your own dice are certain; the rest follow the odds. A bid that needs luck from every hidden die is probably false.',
    { missed: ['called-and-lost'], used: ['called-and-won'] },
    q('There are 10 dice in all; you see 5, and two of yours are fives. The bid is “six fives”. How likely is it?', ['Very likely', 'Unlikely: it needs four fives in 5 hidden dice', 'Certain'], 1, 'About one hidden die in six shows a five. Needing four out of five is a long shot.', 3), 'bayesian-uncertainty'),
  ins('ld.push', 'liars-dice', 'Don’t push past the odds', 'Raising feels safer than calling, until the bid stops being plausible.', 'Each raise needs more from the hidden dice. Past a point, calling is the safer move.',
    { missed: ['your-bid-called'], used: ['your-bid-held'] },
    q('The bid already needs most of the hidden dice to match. Raise or call?', ['Raise: raising is always safer', 'Call: the bid is past what the dice can hold', 'Raise by one more'], 1, 'Raising an already unlikely bid makes it even less likely.', 2), 'bayesian-uncertainty'),
  ins('ld.bid', 'liars-dice', 'Bids carry information', 'What someone bids hints at what they hold.', 'A player who keeps raising one face probably has some of it.',
    {},
    q('Your opponent has raised “fours” three times in a row. What does that suggest?', ['Nothing', 'They probably hold some fours', 'They hold no fours'], 1, 'People usually bid on what they can see. Repeated raises on one face hint they hold it.', 2), 'bayesian-uncertainty'),

  // ── Codebreaker ─────────────────────────────────────────────────────────────
  ins('cb.listener', 'codebreaker', 'Clue for the listener’s mind', 'A clue must make sense to your teammate, not just to you.', 'Links that feel obvious to you may lead them to a trap.',
    { missed: ['your-clue-trap'], used: ['clue-landed'] },
    q('Your clue “cold” fits “ice” and “winter”, but “snowman” is a trap on the board. Good clue?', ['Yes: it fits both words', 'Risky: it also points at the trap', 'Perfect'], 1, 'If the clue fits the trap too, your teammate may pick it.', 1), 'coordination-problem'),
  ins('cb.stop', 'codebreaker', 'Stop when unsure', 'Ending your guesses early beats hitting a trap.', 'Each extra guess risks the trap. Take the sure words and stop.',
    { missed: ['you-hit-trap'], used: ['stopped-short'], usedOnlyIfWon: true },
    q('You’ve found two sure words for the clue. The third feels like a coin flip, and a trap is on the board. Guess again?', ['Yes: use every guess', 'No: stop with the sure ones', 'Guess the trap'], 1, 'Two safe words beat risking the trap.', 1), 'coordination-problem'),
  ins('cb.safe', 'codebreaker', 'Steer clear of traps', 'A smaller clue that avoids the trap beats a big one near it.', 'Clue for fewer words when a bigger clue brushes a trap.',
    {},
    q('A clue for 3 words also brushes against a trap. A clue for 2 words is clean. Which do you give?', ['The clue for 3', 'The clean clue for 2', 'No clue'], 1, 'A trap ends the round. Two safe words win more than three risky ones.', 2), 'coordination-problem'),

  // ── Gambit ──────────────────────────────────────────────────────────────────
  ins('gb.cost', 'gambit', 'Count the cost of failing', 'A risky move is worth it only if its failure doesn’t cost too much.', 'Weigh what you lose on a miss, not just what you gain on a hit.',
    { missed: ['failed-risk'], missedOnlyIfLost: true, used: ['strike-landed'], usedOnlyIfWon: true },
    q('A Strike succeeds half the time: hit, and you take a piece; miss, and you lose two moves. Worth it?', ['Always: it could take a piece', 'Only if a piece is worth more than two moves', 'Never'], 1, 'Compare the gain on a hit with the loss on a miss.', 2), 'bayesian-uncertainty'),
  ins('gb.guard', 'gambit', 'Guard exposed pieces', 'Before moving, check which of your pieces a Strike could reach.', 'Losing a piece to an easy Strike is the most common way to fall behind.',
    { missed: ['lost-a-piece'] },
    q('One of your pieces sits next to two enemy pieces. What first?', ['Ignore it and attack', 'Move or protect it', 'Leave it as bait'], 1, 'An exposed piece is an easy target. Fix it before you attack.', 1), 'bayesian-uncertainty'),
  ins('gb.safety', 'gambit', 'Safety has a cost too', 'Only safe Steps never fail, and rarely win.', 'An opponent who takes good risks will outpace a player who never does.',
    { missed: ['only-steps'], missedOnlyIfLost: true },
    q('You used only safe Steps all game and lost slowly. What was missing?', ['Nothing: safe is right', 'Well-chosen risks', 'Faster tapping'], 1, 'Never risking anything leaves you behind an opponent who takes good chances.', 1), 'bayesian-uncertainty'),
];

export const INSIGHT_BY_ID: ReadonlyMap<string, Insight> = new Map(INSIGHTS.map((i) => [i.id, i]));

export const insightsFor = (game: InsightGame): Insight[] => INSIGHTS.filter((i) => i.game === game);

export const getInsight = (id: string): Insight | undefined => INSIGHT_BY_ID.get(id);
