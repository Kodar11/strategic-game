# Lesson 13 · Cooperation Over Time

**Module 4: Bargaining, Waiting, and Repeated Interaction** · **Concept:** Repeated games · **~9 min** · id `repeated-cooperation`

> The shadow of the future can make cooperation pay — under the right conditions.

← [Lesson 12: The Cost of Waiting](12-war-of-attrition.md) · [Index](../README.md) · [Lesson 14: Reasoning from Beliefs](14-strategy-detective.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Change the game → Completion.*

### Screen 1 · Intro — "The shadow of the future"
*Button: **Start***

**Kicker:** Lesson 13 **Title:** The shadow of the future
**Body:** In Lesson 1, cooperation collapsed because there was no tomorrow. Most real relationships have one.

> **Arjun:** If you cut corners on me this month, you lose my business next month.
>
> **Aarav:** So today’s gain has to be weighed against all the months after.

**Panel — The strategic question:** When can the future make cooperation pay?

**In this lesson you will:**
- See how future rounds change today’s incentive to defect.
- Use the grim-trigger threshold δ ≥ (T − R)/(T − P).
- See how detection delays and costly punishment weaken cooperation.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "The monthly order"
*Purpose (internal): The Prisoner’s Dilemma again — but now the relationship might continue.*

**Setup:** You supply a café every month. Each month you each choose: deliver good quality / pay on time (cooperate), or cut corners (defect). After each month there’s an 80% chance the relationship continues.

**The rules:**
- Both cooperate: 3 each. Both defect: 1 each.
- You defect while they cooperate: you 5, they 0 (and the reverse).
- After each round, another round follows with probability 80% (at most 20 shown).

**Predict first:** Against a partner who copies your last move, which plan earns more on average?
- ✅ **Keep cooperating** — Cooperating forever: 3 per round, expected 3 ÷ 0.2 = 15. Defecting forever: 5 once, then 1 per round — expected 5 + 0.8 × 1 ÷ 0.2 = 9.
- ❌ **Defect — 5 beats 3** — 5 beats 3 once. After that the partner defects too, and you’re stuck at 1 per round while the relationship lasts.
- 🟡 **Cooperate, then defect in the last round** — That would pay if you knew which round was last. Here nobody does: there’s always an 80% chance of another.
*Model answer (shown after play):* Keep cooperating: expected 15 vs 9 for always defecting.

**What you decide in the game:**
1. Round 1. (After each round, there’s a 80% chance of another.) — options: **Cooperate** / **Cut corners**
2. Round 2. (After each round, there’s a 80% chance of another.) — options: **Cooperate** / **Cut corners**
3. Round 3. (After each round, there’s a 80% chance of another.) — options: **Cooperate** / **Cut corners**
4. Round 4. (After each round, there’s a 80% chance of another.) — options: **Cooperate** / **Cut corners**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The relationship lasted 4 rounds. You earned 12, The café 12.*
- Stats: You: 12 · The café: 12 · If both always cooperated: 12
- You couldn’t know in advance how many rounds there would be: each one continued with probability 80%.

**The reasoning (shown after play):**
- In a one-shot Prisoner’s Dilemma defection dominates. Repetition changes that only through the future: defecting today costs you the cooperation you would have had tomorrow.
- Repetition alone doesn’t guarantee cooperation. It needs a partner whose future behaviour responds to yours, and a future that is likely enough to matter.
- Real case: an economist took the same car to 40 garages. Where he said he was moving away, the inspection cost $59.75 on average; where he said he would be back, $37.70. The shadow of the future, measured.

**Takeaway:** Ongoing relationships can make cooperation pay — when today’s choices change tomorrow’s, and tomorrow is likely enough.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the café owner.
- **Actions:** Each round: cooperate or defect.
- **Timing:** Repeated simultaneous moves; continuation probability δ = 0.8.
- **Information:** Both see all previous rounds. The number of rounds is not known in advance.
- **Payoffs:** Stage payoffs T = 5, R = 3, P = 1, S = 0, summed over rounds.
- **Simulated players (revealed after play):** The café owner plays tit-for-tat: cooperates first, then copies your last move (revealed afterwards).
- **Chance:** Continuation is drawn after each round.
- **Solution concept (revealed after play):** Against tit-for-tat at δ = 0.8, always cooperating is worth 15 in expectation; always defecting 9.
- **Source:** canonical — Repeated Prisoner’s Dilemma with Axelrod’s (1984) payoffs and tit-for-tat.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Repeated games and conditional cooperation"
*Must try the lab to continue.*

> **Sen:** If defecting today costs you cooperation tomorrow, and tomorrow is likely enough, cooperating can be in your own interest. That’s conditional cooperation — not trust, but incentives.

**Interactive lab (param):** Change how likely the relationship is to continue, and how late cheating is noticed.

- Slider **Chance of another round**: 10–95, starts at 60
- Slider **Rounds before cheating is noticed**: 0–3, starts at 0
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — The threshold:** Against grim trigger, cooperation holds if the chance of another round is at least (5 − 3) ÷ (5 − 1) = 50%.

**Panel (caution) — Repetition isn’t enough:** Slow detection, a likely end, or a punishment both sides would rather renegotiate away can all break cooperation.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "One strike and you’re out"
*Purpose (internal): A harsher partner and a less certain future: does the deal still hold?*

**Setup:** A new business partner follows a strict rule: they cooperate until the first time you defect, then defect forever. After each round there’s a 60% chance of another.

**The rules:**
- Same payoffs: 3–3, 1–1, 5–0, 0–5.
- Your partner cooperates until you defect once; then always defects.
- After each round, another follows with probability 60%.

**Predict first:** With a 60% chance of another round, does defecting pay against this partner?
- ✅ **No — the future punishment outweighs the gain** — Cooperating: 3 ÷ (1 − 0.6) = 7.5. Defecting: 5 now, then 1 per round: 5 + 0.6 × 1 ÷ 0.4 = 6.5. The threshold is 50%; 60% clears it.
- ❌ **Yes — 5 now is worth more** — The gain is 2 once. The loss is 2 per round for as long as the relationship continues — 1.5 rounds on average after this one.
- 🟡 **It depends on how many rounds there will be** — The number of rounds isn’t known, but its expected effect is: with δ = 0.6, the future is worth enough.
*Model answer (shown after play):* No: cooperating forever is worth 7.5; defecting now, 6.5.

**What you decide in the game:**
1. Round 1. (After each round, there’s a 60% chance of another.) — options: **Cooperate** / **Defect**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The relationship lasted 1 round. You earned 3, Your partner 3.*
- Stats: You: 3 · Your partner: 3 · If both always cooperated: 3
- You couldn’t know in advance how many rounds there would be: each one continued with probability 60%.

**The reasoning (shown after play):**
- Grim trigger sustains cooperation if the continuation probability is at least (T − R) ÷ (T − P) = 0.5. Below that, the future is too uncertain to outweigh one round of temptation.
- Grim trigger is costly for the punisher too: after a defection your partner earns 1 per round instead of 3. Both would gain by forgiving — but if a punishment can be renegotiated away, it stops deterring.

**Takeaway:** A threat of future punishment works if the future is likely enough — and if the punisher will actually carry it out.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and your partner.
- **Actions:** Cooperate or defect each round.
- **Timing:** Repeated; continuation probability δ = 0.6.
- **Information:** Your partner sees each defection immediately.
- **Payoffs:** T = 5, R = 3, P = 1, S = 0.
- **Simulated players (revealed after play):** Grim trigger: cooperate until you defect once, then defect forever.
- **Chance:** Continuation drawn after each round.
- **Solution concept (revealed after play):** Cooperation is sustainable iff δ ≥ (T − R)/(T − P) = 0.5. At 0.6: cooperate 7.5 vs defect 6.5.
- **Source:** canonical — Grim trigger and the folk-theorem threshold (Friedman, 1971).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The slow audit"
*Purpose (internal): Same deal, different context — but cheating is only discovered two rounds late.*

**Setup:** Two airlines on one route have an informal understanding not to undercut fares. Each quarter, each can keep fares (cooperate) or undercut (defect). Your rival punishes undercutting forever — but only discovers it two quarters after it happens. After each quarter, there’s a 70% chance of another.

**The rules:**
- Same payoffs: 3–3, 1–1, 5–0, 0–5.
- Your rival cooperates until it discovers a defection; it discovers each one 2 rounds late.
- Another round follows with probability 70%.

**Predict first:** With a two-round detection delay, does undercutting pay?
- ✅ **Yes — I get three rounds of 5 before they react** — 5 × (1 + 0.7 + 0.49) + 0.7³ × 1 ÷ 0.3 ≈ 12.1, against 3 ÷ 0.3 = 10 for cooperating. With immediate detection, undercutting would be worth only about 7.3.
- ❌ **No — they punish forever** — Forever, yes — but the punishment starts late, and the delay hands you extra rounds of temptation payoffs.
- ❌ **The delay doesn’t matter** — It’s decisive: with no delay, cooperating (10) beats undercutting (≈7.3); with a 2-round delay, undercutting wins.
*Model answer (shown after play):* Yes: about 12.1 from undercutting vs 10 from cooperating.

**What you decide in the game:**
1. Round 1. (After each round, there’s a 70% chance of another.) — options: **Keep fares** / **Undercut**
2. Round 2. (After each round, there’s a 70% chance of another.) — options: **Keep fares** / **Undercut**
3. Round 3. (After each round, there’s a 70% chance of another.) — options: **Keep fares** / **Undercut**
4. Round 4. (After each round, there’s a 70% chance of another.) — options: **Keep fares** / **Undercut**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The relationship lasted 4 rounds. You earned 12, The rival 12.*
- Stats: You: 12 · The rival: 12 · If both always cooperated: 12
- You couldn’t know in advance how many rounds there would be: each one continued with probability 70%.

**The reasoning (shown after play):**
- Punishment deters only as fast as it arrives. A detection lag hands the cheater several rounds of gains before retaliation, which can tip the comparison.
- That’s why agreements that rely on future punishment invest in monitoring — and why they break down when cheating is hard to see.

**Takeaway:** Cooperation sustained by the future depends on how quickly cheating is seen. Slow detection weakens even harsh punishments.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the rival airline.
- **Actions:** Keep fares or undercut, each quarter.
- **Timing:** Repeated; δ = 0.7.
- **Information:** Imperfect monitoring with delay: defections are observed 2 rounds after they happen.
- **Payoffs:** T = 5, R = 3, P = 1, S = 0.
- **Simulated players (revealed after play):** Delayed grim trigger: defects forever once it has discovered a defection.
- **Chance:** Continuation drawn after each round.
- **Solution concept (revealed after play):** Cooperating: 10. Undercutting from now on: 5 for 3 undetected rounds, then 1 — about 12.1. Cheating pays.
- **Source:** adapted — Collusion with detection lags (cf. Stigler, 1964; Green & Porter, 1984); numbers are this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A tourist-area restaurant serves mostly one-time visitors. A neighbourhood café serves the same regulars every day. Which is more likely to keep quality high without inspections?
- ✅ **The café — its customers come back and can punish a bad meal** — Regulars make the future matter: one bad meal costs many future visits.
- 🟡 **The tourist restaurant — it needs good reviews** — Reviews do create a kind of future — reputation across customers — but each visitor’s own future visits don’t.
- ❌ **Both equally** — The difference in repeat business changes the incentive to cut corners.

**Where the comparison holds:** Repeat customers are a partner who responds to your last move.
**Where it differs:** Reviews spread information to new customers, a form of reputation the two-player model leaves out.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Change the game — "You run the comparison site"
**Body:** Two airlines list their fares on your price-comparison site. In the slow-audit scenario, undercutting paid because the rival noticed it two rounds late. Now you decide how fast each airline sees the other’s price changes.

**Question:** To give your users the lowest fares, how fast should rivals see each other’s price changes?
- ✅ **Once a day, at midnight** — With a one-round delay, undercutting is worth about 10.1 against 10 for keeping fares: the quiet truce breaks and fares fall. Slowing the rivals’ view helps customers.
- ❌ **Instantly: more transparency is always better for customers** — Instant updates let an airline punish any cut at once: undercutting is worth only 7.3 against 10. Here transparency protects the truce, not the customers.
- 🟡 **Hide all prices from rival airlines** — Hidden prices would break the truce too, but customers need to see prices, and a rival can always check as a customer. A delay is the practical version.

**In the real world:** In 1989 two US airlines used a shared fare-publishing system to signal and match each other’s fare changes on the Dallas–Chicago route, raising return fares by as much as $138. The US Department of Justice later settled with the airlines and the system’s owner.
**What could go wrong:** A delay also slows honest sellers who want to react to real cost changes, and big firms can still punish a rival in other markets where they meet.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Completion

**Takeaway:** Cooperation can pay when today’s choice changes tomorrow’s treatment — if tomorrow is likely enough and cheating is seen in time.

**Remember:**
- Defection gains once; punishment costs every round after.
- Grim trigger needs δ ≥ (T − R)/(T − P).
- Detection delays make cheating more tempting.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Which of your own relationships stays cooperative mainly because you’ll meet again?

**Up next:** Next module: information. First, reasoning about how others reason.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

