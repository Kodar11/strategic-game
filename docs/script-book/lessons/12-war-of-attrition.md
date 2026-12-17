# Lesson 12 · The Cost of Waiting

**Module 4: Bargaining, Waiting, and Repeated Interaction** · **Concept:** War of attrition · **~8 min** · id `war-of-attrition`

> Both sides pay while they wait for the other to quit.

← [Lesson 11: Bargaining and Fairness](11-bargaining.md) · [Index](../README.md) · [Lesson 13: Cooperation Over Time](13-repeated-cooperation.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "Who blinks first?"
*Button: **Start***

**Kicker:** Lesson 12 **Title:** Who blinks first?
**Body:** Strikes, queues, lawsuits, price wars: sometimes nobody concedes, and both sides pay while they wait for the other to give up.

> **Rohan:** I’ve been in this queue for four days. I’m not leaving now.
>
> **Meera:** Those four days are gone either way. The question is tomorrow.

**Panel — The strategic question:** When is it worth persisting while the costs pile up?

**In this lesson you will:**
- Ignore sunk costs and compare the next round’s cost with its expected gain.
- Tell a war of attrition apart from an all-pay contest.
- Account for future pressure when persisting looks bad today.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "The endurance contest"
*Purpose (internal): Costs pile up while you wait. Does what you’ve already paid matter?*

**Setup:** You and Rohan both want the last market stall in a festival (worth 6 to you). Every day you both stay in the queue costs you 1. Each day, Rohan gives up with a 25% chance. After 10 days the organisers split the stall (worth 3).

**The rules:**
- Each day you stay costs 1.
- Each day, Rohan quits with probability 25%. If he quits, you win 6.
- If nobody quits within 10 days, you get 3.
- You can quit at the start of any day.

**Predict first:** Is staying in worth it each day, whatever you’ve already paid?
- ✅ **Yes, every day — 25% × 6 beats 1** — Each day looks the same going forward: a 25% chance at 6 (1.5) for a cost of 1. What you’ve already paid can’t be recovered either way.
- ❌ **Only once I’ve paid a lot — don’t waste it** — Past costs are sunk: they’re gone whether you stay or quit. Only future costs and chances should matter.
- ❌ **No — costs keep growing** — Total cost grows, but each new day still offers 1.5 in expected winnings for 1 in cost.
*Model answer (shown after play):* Yes, every day: 25% × 6 = 1.5 expected gain beats the cost of 1.

**What you decide in the game:**
1. Day 1 of 10. You’ve paid 0 so far. — options: **Stay in the queue** (Costs 1 this day) / **Give up**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Rohan gave up in day 1. You win 6.*
- Stats: Won: 6 · Paid: 1 · Net: 5
- Value of staying in, looking forward from each day (sunk costs excluded): 2.06, 2.08, 2.1, 2.13, 2.18, 2.24, 2.32, 2.42, 2.56, 2.75.
- Staying in was worth it at every point, whatever you had already paid.

**The reasoning (shown after play):**
- In a war of attrition both sides pay while waiting and each hopes the other quits first. The right question each day is forward-looking: is the chance of winning worth the next day’s cost?
- If Rohan were strategic too, the symmetric equilibrium would have each quit at a rate that leaves the other indifferent — here about 1 in 6 per day. Because he quits more often than that, staying pays.

**Takeaway:** In a contest of endurance, ignore what you’ve already spent; compare the next round’s cost with your chance of winning.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and Rohan.
- **Actions:** Each day: stay or quit.
- **Timing:** Up to 10 rounds; costs accrue each round both stay.
- **Information:** You know Rohan’s quit chance (stated). Past costs are visible but sunk.
- **Payoffs:** 6 if Rohan quits, 3 at the deadline, 0 if you quit; minus 1 per day stayed.
- **Simulated players (revealed after play):** Rohan quits each day with probability 0.25, independently.
- **Chance:** Rohan’s daily quit is drawn at random.
- **Solution concept (revealed after play):** Optimal stopping by backward induction: staying is worth it every day (expected gain 1.5 > cost 1).
- **Source:** adapted — A discrete war of attrition (Maynard Smith, 1974) against a stated, memoryless opponent.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Wars of attrition and all-pay contests"
*Must try the lab to continue.*

> **Sen:** In a war of attrition both pay while waiting, and each hopes the other quits first. Decide by looking forward: is the chance of winning in the next round worth that round’s cost?

**Interactive lab (param):** Set the prize, the cost per round and how often the other side quits. When is staying in worth it?

- Slider **Prize**: 1–20, starts at 6
- Slider **Cost per round**: 1–5, starts at 1
- Slider **Chance they quit each round**: 5–60, starts at 25
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Sunk costs are sunk:** What you’ve already paid is the same whether you quit or stay. Only future costs and chances should move you.

**Panel (info) — Two different contests:** In a war of attrition you can drop out as you learn. In an all-pay contest you commit once and pay whatever happens.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Everyone pays"
*Purpose (internal): One sealed effort instead of waiting: you pay what you bid whether you win or lose.*

**Setup:** Two firms compete for a contract worth 10 by preparing proposals. The better-funded proposal wins, but each firm pays its own preparation costs regardless. You choose how much to spend (0–10).

**The rules:**
- Highest spending wins 10; a tie splits it (5 each).
- Both pay what they spent, win or lose.
- The rival’s spending is a whole number 0–10, each equally likely.

**Predict first:** What is the expected payoff of spending 8?
- ✅ **About −0.3** — You win outright 8 times in 11 and tie once: 10 × (8.5 ÷ 11) ≈ 7.7 in expected winnings, minus 8 spent ≈ −0.27.
- ❌ **+2 (10 − 8)** — That’s your payoff only if you win. You lose about 1 time in 5 and still pay 8.
- 🟡 **Exactly 0** — Close: in the continuous version every bid averages 0. With whole-number bids, 8 is slightly negative.
*Model answer (shown after play):* About −0.27: you usually win, but you always pay 8.

**What you decide in the game:**
1. How much do you spend on the proposal? — slider 0–10 (step 1, starts at 5)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You lost: the rival spent 6.*
- Stats: Your payoff: -5 · Rival’s payoff: 4 · Expected for your bid: -0
- Expected payoffs: spend 0 → 0.45, 5 → -0, 10 → -0.45.
- Total spent by both: 11 for a prize of 10.

**The reasoning (shown after play):**
- In an all-pay contest, losers pay too. Competition for the prize burns up most of its value: on average, the two firms together spend about as much as the prize is worth.
- Unlike the endurance contest, there is no waiting and no information revealed along the way: you commit once. And unlike an ordinary auction, losing isn’t free.

**Takeaway:** When everyone pays to compete, the prize gets eaten by the competition. Ask whether the contest is worth entering at all.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and a rival firm.
- **Actions:** Spending 0–10 (whole numbers).
- **Timing:** Simultaneous, one shot (a sealed all-pay auction).
- **Information:** You know the rival’s spending is uniform on 0–10.
- **Payoffs:** Prize (if you win) − your spending.
- **Simulated players (revealed after play):** The rival’s spending is drawn uniformly from 0–10.
- **Chance:** The rival’s spending is random.
- **Ties:** Equal spending splits the prize.
- **Solution concept (revealed after play):** Expected payoff (5 − b)/11 for a bid b: the prize is almost fully dissipated at every bid.
- **Source:** adapted — All-pay auction (Baye, Kovenock & de Vries, 1996) against a stated random rival; with continuous bids the symmetric equilibrium is uniform spending and zero expected profit.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The strike"
*Purpose (internal): A standoff where the other side’s pressure grows over time — this week alone looks like a loss.*

**Setup:** You lead a union in a strike for a raise worth 10. Each week of striking costs your members 2. Management is under growing pressure: it concedes in week 1 with chance 10%, week 2 with 20%, and so on. After 8 weeks an arbitrator awards a compromise worth 4.

**The rules:**
- Each week you hold out costs 2.
- Management concedes in week t with probability 10% × t.
- If no concession by week 8, arbitration gives you 4.
- You can settle (end the strike, gaining nothing) at the start of any week.

**Predict first:** In week 1, holding out costs 2 for a 10% chance at 10. Should you hold out?
- ✅ **Yes — their pressure rises every week** — Week 1 on its own is a loss (−1), but staying in buys access to later weeks when concession is likely. Counting those, holding out is worth about 2.7.
- 🟡 **No — this week is a losing bet** — True for week 1 alone. But the value of persisting includes the weeks after, when the chances of a concession are much higher.
- ❌ **Only if we’ve already struck for a while** — Weeks already struck are sunk. What matters is the pattern of future costs and concession chances.
*Model answer (shown after play):* Yes: their chance of conceding rises each week, so holding out from the start is worth about 2.7.

**What you decide in the game:**
1. Week 1 of 8. You’ve paid 0 so far. — options: **Hold out** (Costs 2 this week) / **Settle now**
2. Week 2 of 8. You’ve paid 2 so far. — options: **Hold out** (Costs 2 this week) / **Settle now**
3. Week 3 of 8. You’ve paid 4 so far. — options: **Hold out** (Costs 2 this week) / **Settle now**
- …and 3 more decisions like these

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Management gave up in week 6. You win 10.*
- Stats: Won: 10 · Paid: 12 · Net: -2
- Value of staying in, looking forward from each week (sunk costs excluded): 2.67, 4.07, 5.09, 5.84, 6.41, 6.82, 7.04, 6.8.
- Staying in was worth it at every point, whatever you had already paid.

**The reasoning (shown after play):**
- A myopic look at week 1 says “settle”. A forward-looking one compares the whole remaining path: costs of 2 a week against concession chances that rise to 80%.
- Unlike the endurance contest, each week here is different. And unlike brinkmanship (Lesson 21), nobody deliberately raises the risk: you are simply waiting out the other side.

**Takeaway:** The value of persistence includes the future. When the other side’s pressure is rising, an early loss can be worth taking.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Your union and management.
- **Actions:** Each week: hold out or settle.
- **Timing:** Up to 8 rounds.
- **Information:** You know management’s weekly concession chances (stated).
- **Payoffs:** 10 if management concedes, 4 at arbitration, 0 if you settle; minus 2 per week held.
- **Simulated players (revealed after play):** Management concedes in week t with probability 0.1t.
- **Chance:** Concessions are drawn at random each week.
- **Solution concept (revealed after play):** Backward induction: holding out is worth it from week 1 (value 2.67), although week 1 alone has an expected loss of 1.
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A firm has spent 2 million on a product that is behind schedule. Finishing will cost 1 million more and has a 30% chance of producing something worth 5 million. What should it consider?
- ✅ **Only the 1 million to come against the 30% chance of 5 million (1.5 million expected)** — Finishing is worth 1.5 million in expectation for 1 million: continue. The 2 million already spent shouldn’t enter the decision.
- ❌ **The 2 million already spent — we can’t waste it** — The 2 million is spent either way. Letting it drive the decision is the sunk-cost fallacy.
- 🟡 **Whether 3 million total is less than 5 million** — Close, but it mixes in the sunk 2 million and ignores the 70% chance of failure.

**Where the comparison holds:** Each further stage is a new decision: cost now against the chance of winning.
**Where it differs:** Real projects learn as they go, so later chances may change — like the rising pressure in the strike.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Persist only while the next round’s chance of winning is worth its cost. What you’ve already paid doesn’t count.

**Remember:**
- Sunk costs shouldn’t change your decision.
- All-pay contests burn up most of the prize in effort.
- If the other side’s pressure is rising, early losses can be worth taking.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Is there something you’re persisting with mainly because of what you’ve already put in?

**Up next:** Next: what happens when you’ll meet the same people again and again.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

