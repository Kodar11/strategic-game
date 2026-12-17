# Checkpoints (end-of-module quizzes)

[Index](README.md)

## Checkpoint 1 · Foundations

*Four short situations on incentives, dominance and equilibrium. Choose the strongest reasoning; you’ll see why after you submit.* · pass mark 60%

### Q1 · from The Cooperation Trap

Two airlines set fares on one route at the same time. Profits (A, B): both high 6, 6; A high, B low 1, 8; A low, B high 8, 1; both low 3, 3.

**What happens, and why?**
- ✅ **Both go low — low pays more whatever the other does** — Low beats high against high (8 > 6) and against low (3 > 1). Both go low and get 3 — worse than 6 each.
- ❌ **Both go high — it’s best for both** — Best together, but each gains by switching to low alone.
- ❌ **It depends on what each expects the other to do** — Not here: low is better against either choice, so beliefs don’t matter.

**Explanation:** A dominant strategy makes prediction easy — and here it traps both airlines in the worse outcome.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from Strategy Detective



| You ↓ / Them → | Left | Right |
|---|---|---|
| Up | 2, 1 | 4, 0 |
| Middle | 1, 2 | 3, 3 |
| Down | 0, 1 | 5, 2 |

**Which of your rows can be deleted as strictly dominated? (Your payoff is first.)**
- ✅ **Middle** — Up beats Middle in both columns (2 > 1, 4 > 3).
- ❌ **Down — it has the worst payoff (0)** — Down also has the best payoff (5 against Right). No row beats it in both columns.
- ❌ **None** — Compare Up with Middle column by column.

**Explanation:** Dominance compares two actions against each opponent choice separately — not by their best or worst cell.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Finding the Best Move



| Row ↓ / Column → | L | R |
|---|---|---|
| T | 2, 1 | 0, 0 |
| B | 0, 0 | 1, 2 |

**Which cells are pure-strategy Nash equilibria?**
- ✅ **(T, L) and (B, R)** — In each, neither player gains by switching alone.
- ❌ **Only (T, L) — it’s best for the row player** — (B, R) is also stable: from it, each player would lose by switching alone.
- ❌ **None — the players disagree** — Disagreeing about which equilibrium is better doesn’t stop both being equilibria.

**Explanation:** Check every cell for mutual best replies. A game can have several equilibria.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from Finding the Best Move

Two partners end up at an outcome where each earns 2, although an outcome where each earns 5 exists. Neither can earn more than 2 by changing only their own choice.

**Which statement is correct?**
- ✅ **It’s an equilibrium, even though it isn’t efficient** — Equilibrium means no profitable one-person change. It says nothing about being the best joint outcome.
- ❌ **It can’t be an equilibrium, since 5 each was possible** — Reaching 5 each would need both to change at once. Equilibrium only rules out one-person improvements.
- ❌ **The partners must be irrational** — Each is choosing a best reply. The problem is in the incentives, not the reasoning.

**Explanation:** Stable, efficient and fair are three separate questions.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

## Checkpoint 2 · Coordination, competition, unpredictability

*Four situations on coordination, mixed strategies, market competition and evolution.* · pass mark 60%

### Q1 · from The Coordination Problem

Two phone makers each pick a charging-port standard. Each prefers its own design, but if they choose different standards, both lose heavily.

**What kind of strategic problem is this?**
- ✅ **Coordination with conflicting preferences over which match** — Two equilibria (both pick A, both pick B), ranked oppositely by the two firms.
- ❌ **A Prisoner’s Dilemma** — In a PD there’s a dominant strategy. Here each firm’s best choice is to match the other.
- ❌ **Matching Pennies — they should randomise** — Both want to match; nobody gains from being unpredictable.

**Explanation:** Multiple equilibria plus disagreement about which one: a Battle of the Sexes.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from The Predictability Trap

A ticket costs 2. A passenger caught without one pays a fine of 10. Inspectors check a train at random.

**At what inspection probability is a passenger exactly indifferent between buying and dodging?**
- ✅ **20%** — Expected fine = 10 × p. It equals the ticket price of 2 at p = 20%.
- ❌ **50%** — Indifference depends on the fare and fine, not on ½.
- ❌ **10%** — At 10% the expected fine is 1 — dodging is cheaper.

**Explanation:** Mixed strategies come from indifference conditions computed from the payoffs.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Competing for Advantage

Price = 20 − total quantity. Your cost is 2 per unit. Your rival produces 6.

**What quantity maximises your profit?**
- ✅ **6** — Best response (a − c − q_rival)/2 = (20 − 2 − 6)/2 = 6.
- ❌ **9** — 9 would be best if the rival produced nothing.
- ❌ **12** — That pushes the price to 2 — your cost.

**Explanation:** In Cournot competition each firm’s best quantity falls as its rival produces more.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from Rules of Evolution

In a population, strategy A earns 3 against A and 1 against B; B earns 2 against either. 90% currently play A.

**What happens over many generations?**
- ✅ **A takes over the whole population** — At 90% A, A earns 2.8 vs B’s 2. A grows, and its advantage increases.
- ❌ **It settles at 50/50** — 50% is where A and B earn the same — but it’s unstable: from 90% the population moves away from it.
- ❌ **B takes over** — B only takes over from below 50% A.

**Explanation:** Population shares move towards whichever strategy earns more against the current mix.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

## Checkpoint 3 · Timing, commitment, incentives

*Four situations on backward induction, credibility and hidden actions.* · pass mark 60%

### Q1 · from Move First, Win More

You choose In or Out. Out: you 0, they 4. If In, they then choose Share (you 3, they 2) or Fight (you −1, they 1).

**What does backward induction predict?**
- ✅ **You go In, and they Share** — After In, they compare 2 (share) with 1 (fight). Knowing they’ll share, In pays you 3 > 0.
- ❌ **You stay Out to avoid a fight** — Fighting would cost them 1. Solve their choice first.
- ❌ **You go In, and they Fight** — Fighting gives them 1 instead of 2.

**Explanation:** Solve the last decision first, then work backwards.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from Threats and Credibility

A landlord threatens to evict a tenant who pays late once more. Eviction would cost the landlord about 5,000 in fees and lost rent; tolerating a late payment costs about 100.

**Is the threat credible in a one-off situation?**
- ✅ **No — carrying it out costs the landlord far more** — When the moment comes, tolerating (−100) beats evicting (−5,000).
- ❌ **Yes — landlords have the legal right** — Having the right doesn’t make using it worthwhile.
- 🔵 **Only if other tenants are watching** — Reputation across many tenants could change the game — but that’s not the one-off situation described.

**Explanation:** A threat is credible only if carrying it out is in the threatener’s interest at that point.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Threats and Credibility



**Which of these makes a threat genuinely more credible?**
- ✅ **Signing a contract that pays a large penalty to a third party if you don’t follow through** — It changes your future payoffs, so following through becomes your best choice.
- ❌ **Repeating the threat loudly and often** — Words don’t change what you’ll prefer when the time comes.
- ❌ **Spending heavily on an unrelated, irreversible project** — Irreversibility helps only if it changes the incentives of the action being threatened.

**Explanation:** Credible commitments work by changing future incentives or removing options.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from Incentives and Hidden Actions

An agent’s hidden effort costs them 6 and raises expected sales by 30. They’re paid a commission on sales.

**What is the smallest commission rate that makes effort pay?**
- ✅ **20%** — 20% of the extra 30 is 6 — exactly the cost of effort.
- ❌ **6%** — 6% of 30 is 1.8, less than the cost of 6.
- 🟡 **50%** — It works, but pays far more than needed.

**Explanation:** With hidden effort, pay for an observable outcome, enough that the extra expected pay covers the effort’s cost.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

## Checkpoint 4 · Bargaining, waiting, repetition

*Four situations on bargaining power, sunk costs, repeated games and hold-up.* · pass mark 60%

### Q1 · from Bargaining and Fairness

You propose a split of 100 now. If the other side rejects, it proposes a split of 40 next round, which is the last round (rejecting that leaves both with 0). Indifferent responders accept.

**What is the smallest offer the other side accepts now?**
- ✅ **40** — In the last round they can keep all 40. So rejecting now is worth 40 to them.
- ❌ **50** — They’d accept 50, but 40 is already as good as rejecting.
- ❌ **Anything above 0** — They have a credible alternative worth 40.

**Explanation:** What each side gets by waiting determines what it accepts today.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from The Cost of Waiting

You’ve spent 8 in a patent race. Continuing one more round costs 2 and gives a 30% chance to win a patent worth 10. Quitting gives 0 from now on.

**What should you do, and why?**
- ✅ **Continue — 30% × 10 = 3 is more than the 2 it costs** — Only future costs and chances matter.
- ❌ **Quit — you’ve already lost 8** — The 8 is sunk whether you quit or continue.
- 🟡 **Continue — otherwise the 8 was wasted** — Right action, wrong reason: the 8 is gone either way. Continue because 3 > 2.

**Explanation:** Compare the next round’s cost with its expected gain; ignore sunk costs.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Cooperation Over Time

A repeated Prisoner’s Dilemma with payoffs 5 (temptation), 3 (both cooperate), 1 (both defect), 0 (sucker). After each round there’s a 40% chance of another. Your partner plays grim trigger.

**Can grim trigger sustain cooperation here?**
- ✅ **No — the future is too uncertain (40% < 50%)** — Cooperation needs δ ≥ (5 − 3)/(5 − 1) = 0.5. At 0.4, defecting pays.
- ❌ **Yes — repetition always sustains cooperation** — Repetition helps only if the future is likely enough to matter.
- ❌ **Only with tit-for-tat instead** — A gentler punishment deters less, not more.

**Explanation:** The shadow of the future must be long enough to outweigh one round of temptation.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from Bargaining and Fairness

A firm hesitates to build a factory next to its only customer, even though the factory would make both much better off.

**What is the most likely strategic reason?**
- ✅ **Once built, the customer could bargain the price down, since the factory has no other buyer** — That’s the hold-up problem: a specific investment weakens your bargaining position afterwards.
- ❌ **The factory is simply too expensive** — The situation says it makes both better off — the issue is who captures the value.
- ❌ **They don’t like each other** — Even with goodwill, the incentive to renegotiate after the investment remains.

**Explanation:** Agree terms before making investments that only pay off with one partner.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

## Checkpoint 5 · Information and beliefs

*Five situations on beliefs, Bayesian updating, signals and auctions.* · pass mark 60%

### Q1 · from Reasoning from Beliefs

In a guess-two-thirds-of-the-average game with many players, you believe the others will average about 40.

**Ignoring your own small effect on the average, what should you guess?**
- ✅ **About 27** — ⅔ × 40 ≈ 27.
- 🟡 **0 — the equilibrium** — 0 is where full rationality leads, but you believe the others average 40.
- ❌ **40** — The target is two-thirds of the average, not the average.

**Explanation:** Best-reply to your belief about others, not to the theoretical limit.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from Decisions Under Uncertainty

1% of transactions are fraudulent. A detector flags 90% of frauds and 5% of legitimate transactions. A transaction is flagged.

**Roughly how likely is it to be fraud?**
- ✅ **About 15%** — Out of 1,000: 9 frauds flagged, about 50 legitimate flagged. 9 ÷ 59 ≈ 15%.
- ❌ **About 90%** — 90% is P(flag | fraud), not P(fraud | flag). Most flags come from the many legitimate transactions.
- ❌ **About 1%** — The flag is real evidence; it should raise your belief well above 1%.

**Explanation:** Combine the base rate with the strength of the evidence.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Signals and Secrets

A seller can offer a 3-year warranty. Good products rarely break, so the warranty costs good sellers 2; it costs bad sellers 12. Buyers pay 10 more for a product with the warranty.

**Who offers the warranty?**
- ✅ **Only good sellers** — Good sellers gain 10 − 2 = 8; bad sellers would lose 2 (10 − 12). The warranty separates them.
- ❌ **All sellers — it raises the price** — For bad sellers the cost exceeds the price gain.
- ❌ **Nobody — warranties are costly** — For good sellers the gain outweighs the cost.

**Explanation:** A signal is credible when it is too costly for the wrong type to copy.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from Winning the Auction

A painting is worth exactly 80 to you, regardless of what others think it’s worth. It’s sold in a sealed second-price auction.

**What should you bid?**
- ✅ **80** — With private values in a second-price auction, bidding your value is weakly dominant.
- ❌ **Less than 80, to keep some profit** — Your bid doesn’t set your price; shading only loses auctions you’d want to win.
- ❌ **More than 80, to be sure to win** — The extra wins are those where you’d pay more than 80.

**Explanation:** Rules change strategy: here the price is set by the other bid.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q5 · from Signals, Imitation and Market Quality

Used laptops vary in quality. Sellers know quality; buyers don’t. Buyers offer a price based on average quality.

**What tends to happen to the laptops offered for sale?**
- ✅ **Owners of the best laptops withdraw, so the average quality offered falls** — At an average-quality price, good laptops are under-priced. Their owners keep them — adverse selection.
- ❌ **Nothing — the price reflects the average** — The average changes as owners decide whether to sell at that price.
- ❌ **Quality improves as sellers compete** — Without a way to show quality, competition happens on price, not quality.

**Explanation:** Hidden information changes who participates in a market.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

## Checkpoint 6 · Groups, conflict and transfer

*Four situations on coalitions, voting and escalation.* · pass mark 60%

### Q1 · from Coalitions and Power

Three partners: any two together can earn 30; all three together earn 36; alone, nobody earns anything.

**Is splitting the 36 equally (12 each) stable?**
- ✅ **No — any two get 24 but could earn 30 on their own** — Every pair is short by 6, so a pair can break away. In fact no split of 36 satisfies all three pairs (that would need 45).
- ❌ **Yes — it’s equal** — Equality isn’t stability: ask what each group could get on its own.
- ❌ **Yes, if everyone agrees to it** — Agreement today doesn’t stop a pair finding a better deal.

**Explanation:** An allocation is in the core only if no group can do better on its own.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from The Politics of Voting

Plurality vote. Polls: A 45%, B 40%, C 15%. You prefer C, then B; A is your least favourite. Your vote could be decisive.

**How should you vote to get the best achievable outcome?**
- ✅ **B** — C can’t realistically win. A vote for B is the one that can stop A.
- ❌ **C — always vote for your favourite** — A sincere vote for C may help A win.
- ❌ **Abstain** — That gives up your chance to stop A.

**Explanation:** Under plurality rule, the sincere vote and the best vote can differ.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Brinkmanship and Escalation



**Which of these is brinkmanship, rather than a war of attrition or an ordinary threat?**
- ✅ **Deliberately taking a step that raises the chance of a disaster for both, hoping the other side backs down** — Brinkmanship works through shared risk that neither side fully controls.
- ❌ **Both sides paying every day until one gives up** — That’s a war of attrition: costs accumulate, but nobody raises the risk.
- ❌ **Promising to punish later if the other side misbehaves** — That’s a conditional threat; its credibility depends on your later incentives.

**Explanation:** Brinkmanship creates risk; attrition accumulates cost; threats promise a later choice.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from The Politics of Voting

Three committee members rank three options in a cycle: A > B > C, B > C > A, C > A > B. They vote sincerely in pairwise votes.

**Who effectively decides the outcome?**
- ✅ **Whoever sets the order of the votes** — With cyclic majorities, each agenda produces a different winner.
- ❌ **The majority — the best option always wins** — Every option loses to some other option by majority.
- ❌ **Nobody — the vote is random** — The outcome is fully determined by the agenda.

**Explanation:** When majorities cycle, procedure determines outcomes.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

## Final assessment · The water-saving decision

*One unfamiliar situation, seven questions, then a short written recommendation. Nothing tells you which lesson applies. Some questions accept more than one answer.* · pass mark 70%

### Q1 · from Strategic Thinking in Practice



**Who are the strategic players, and what do they want? (Choose all that apply.)**
- ✅ **Riverbend, maximising its own net benefit** — Yes — your client.
- ✅ **Hilltop, maximising its own net benefit** — Yes — it chooses after seeing Riverbend.
- ❌ **Both cooperatives, maximising the region’s total** — Nothing says either cares about the other’s benefit.
- 🟡 **Nature, which picks Hilltop’s cost** — A useful modelling device (a chance move), though not a player with goals.

**Explanation:** Two strategic players with their own objectives, plus a chance move for Hilltop’s type.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q2 · from Move First, Win More



**How are the moves timed?**
- ✅ **Sequentially — Hilltop observes Riverbend’s choice before choosing** — That’s stated explicitly, and it’s decisive for the analysis.
- ❌ **Simultaneously** — Hilltop sees Riverbend’s public decision first.
- ❌ **As a repeated game** — The case describes a single decision each.

**Explanation:** Who sees what before moving determines whether backward induction applies.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q3 · from Decisions Under Uncertainty



**What does each side know?**
- ✅ **Hilltop knows its own cost; Riverbend knows only that it’s 4 or 7, equally likely** — A hidden type with a known prior.
- ❌ **Riverbend can’t see whether Hilltop installs** — Installation choices aren’t hidden here; Hilltop’s cost is. Hidden type, not hidden action.
- ❌ **Everyone knows everything** — Hilltop’s cost is private.

**Explanation:** Distinguish uncertainty about who someone is (type) from uncertainty about what they did (action).

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q4 · from The Cooperation Trap



**Where is the conflict of incentives?**
- ✅ **Installing helps both, but each pays its own cost — so each is tempted to let the other install** — The non-installer still gets 7, more than the installer’s 5 (before costs).
- ❌ **Whatever one gains, the other loses** — Both can gain together: both installing gives 12 each.
- ❌ **There’s no conflict — both want water** — Both want water, but each would rather the other pay for it.

**Explanation:** Shared benefits with private costs create free-riding temptations.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q5 · from Strategic Thinking in Practice



**Which solution method fits? (Choose all that apply.)**
- ✅ **Backward induction: work out Hilltop’s reply to each Riverbend choice first** — Hilltop moves second with full knowledge of Riverbend’s move.
- ✅ **Expected payoffs over Hilltop’s two possible costs** — Riverbend must average over the type it can’t see.
- ❌ **Look for a dominant strategy in a simultaneous matrix** — Treating it as simultaneous ignores the timing.
- ❌ **Find a mixed-strategy equilibrium** — Nobody benefits from being unpredictable here.

**Explanation:** A sequential game with a hidden type: backward induction plus expected values.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q6 · from Strategic Thinking in Practice



**What should Riverbend do?**
- ✅ **Install: expected 4.5, versus 3 if it doesn’t** — If Riverbend installs, a cost-4 Hilltop also installs (8 > 7): Riverbend nets 8. A cost-7 Hilltop doesn’t (5 < 7): Riverbend nets 1. Average 4.5. Without installing, neither type installs: 3.
- 🟡 **Don’t install — Hilltop might free-ride** — Half the time it will, but installing still pays on average (4.5 > 3).
- ❌ **Install — Hilltop will always follow** — A cost-7 Hilltop won’t: 12 − 7 = 5 < 7.

**Explanation:** Backward induction for each Hilltop type, then the probability-weighted comparison.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Q7 · from Strategic Thinking in Practice



**Which changes could change your recommendation or prediction? (Choose all that apply.)**
- ✅ **If older land (cost 7) were much more common** — Installing is worth 8 − 7q for a share q of cost-7 Hilltops; above about 71%, not installing is better.
- ✅ **A subsidy of 3 for every installer** — Then a cost-7 Hilltop would install after Riverbend (12 − 7 + 3 = 8 > 7).
- ✅ **If Hilltop had to decide without seeing Riverbend’s choice** — The game becomes simultaneous, and Hilltop’s reply depends on its beliefs, not on what it sees.
- ❌ **Measuring benefits in a different currency** — Rescaling all payoffs changes nothing strategic.

**Explanation:** Good recommendations name the assumptions they rely on.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---
