# Lesson 8 · Move First, Win More

**Module 3: Timing, Commitment, and Incentives** · **Concept:** Backward induction · **~8 min** · id `sequential-moves`

> When the other side sees your move, think from the end.

← [Lesson 7: Rules of Evolution](07-evolution.md) · [Index](../README.md) · [Lesson 9: Threats and Credibility](09-credibility.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Change the game → Completion.*

### Screen 1 · Intro — "Think from the end"
*Button: **Start***

**Kicker:** Lesson 8 **Title:** Think from the end
**Body:** When moves happen in order and each player sees what came before, the right way to plan is backwards.

> **Meera:** Draw the moves as a tree. Start at the last decision and ask what that player will do.
>
> **Aarav:** Then the one before knows that, and so on back to me.

**Panel — The strategic question:** How do you choose an early move when others will respond to it?

**In this lesson you will:**
- Represent a sequential game as a tree.
- Solve it by backward induction (subgame-perfect equilibrium).
- Separate the formal prediction from how people often behave.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Commit first"
*Purpose (internal): The quantity game from Lesson 6 — but now you move first and Rohan sees your choice.*

**Setup:** Same market as before: price = 12 − total units, free production. This time you commit to your output first, publicly. Rohan sees it and then picks his.

**The rules:**
- You choose 2, 4, 6 or 8 units.
- Rohan sees your choice, then chooses 2, 3, 4 or 5 units.
- Profit = units × (12 − total).

*Profits (you, Rohan) for each pair of outputs*

| You ↓ · Rohan → | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| 2 | 16, 16 | 14, 21 | 12, 24 | 10, 25 |
| 4 | 24, 12 | 20, 15 | 16, 16 | 12, 15 |
| 6 | 24, 8 | 18, 9 | 12, 8 | 6, 5 |
| 8 | 16, 4 | 8, 3 | 0, 0 | 0, 0 |

**Predict first:** Knowing Rohan will see your output and reply, how many units should you commit to?
- ✅ **6 units** — Work backwards: after 2 he makes 5, after 4 → 4, after 6 → 3, after 8 → 2. Your profits: 10, 16, 18, 16. Committing to 6 is best.
- 🟡 **4 units — the Cournot amount** — 4 was best when you moved at the same time. Moving first lets you take more, because Rohan will shrink his output in response.
- ❌ **8 units — grab the market** — Rohan cuts to 2, but the price falls to 2: you earn 16, less than 18 at 6.
- ❌ **2 units — keep the price up** — Rohan expands to 5 and you earn only 10.
*Model answer (shown after play):* 6 units: Rohan replies 3, and you earn 18.

**What you decide in the game:**
1. How many units do you commit to? — options: **Make 2 units** / **Make 4 units** / **Make 6 units** / **Make 8 units**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Make 2 units → Rohan makes 5*
- Stats: You: 10 · Rohan: 25
- Rohan’s rule: the best reply to the output he sees.
- Backward induction predicts Make 6 units → Rohan makes 3, which pays you 18.
- With simultaneous moves (Lesson 6) you each made 4 and earned 16. Moving first is worth 2 more here — because your commitment changes Rohan’s best reply.

**The reasoning (shown after play):**
- Backward induction: first work out what the follower will do after each of your choices, then pick the choice whose consequence is best for you.
- Rohan’s best reply falls as your output rises. By committing to more than the Cournot amount, you push him to produce less. This only works because your output is visible and can’t be undone before he moves.

**Takeaway:** When others see your move before theirs, choose by asking how they will respond — then pick the response you like best.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (leader) and Rohan (follower).
- **Actions:** You: 2, 4, 6 or 8 units. Rohan: 2–5 units.
- **Timing:** Sequential: you move first; Rohan observes, then moves.
- **Information:** Perfect information: Rohan sees your quantity.
- **Payoffs:** q × (12 − Q) each.
- **Simulated players (revealed after play):** Rohan picks his profit-maximising reply to whatever you chose.
- **Solution concept (revealed after play):** Backward induction (Stackelberg): commit to 6; Rohan replies 3.
- **Source:** canonical — Stackelberg (1934) leadership, on a discrete grid.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Backward induction and subgame perfection"
*Must try the lab to continue.*

> **Sen:** Solve the last decisions first, replace them by their outcomes, and work back to the start. The plan you get — what each player does at every point, even ones never reached — is a subgame-perfect equilibrium.

**Interactive lab (tree):** Solve the growing-pot game from the last move backwards, one step at a time.

- **You** decides: Take the larger pile now, or pass?
  - *Take* → payoffs (You, Maya): 4, 1
  - *Pass*
    - **Maya** decides
      - *Maya takes* → payoffs (You, Maya): 2, 8
      - *Maya passes*
        - **You** decides: The pot has grown. Take or pass?
          - *Take* → payoffs (You, Maya): 16, 4
          - *Pass*
            - **Maya** decides
              - *Maya takes* → payoffs (You, Maya): 8, 32
              - *Maya passes* → payoffs (You, Maya): 64, 16

*Button: "Solve the last decision" → "Solve the next step back".*

**Panel (insight) — Moving first can be an advantage:** A visible commitment changes the follower’s best reply. The Stackelberg leader earns 18 where simultaneous play gave 16.

**Panel (caution) — Theory vs behaviour:** In the growing-pot game, backward induction says take at once. In experiments most people pass at least once. A prediction about perfectly rational players is not a prediction about everyone.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "The growing pot"
*Purpose (internal): Longer sequences: backward induction makes a sharp prediction that people often don’t follow.*

**Setup:** A pot of coins grows each time someone passes. At each turn the mover can take the larger pile (ending the game) or pass. You move first; Maya moves second; you alternate for up to four turns.

> **Maya:** I have my own plan for this. You’ll see it at the end.

**The rules:**
- Turn 1 (you): take → you 4, Maya 1.
- Turn 2 (Maya): take → you 2, Maya 8.
- Turn 3 (you): take → you 16, Maya 4.
- Turn 4 (Maya): take → you 8, Maya 32; pass → you 64, Maya 16.

- **You** decides: Take the larger pile now, or pass?
  - *Take* → payoffs (You, Maya): 4, 1
  - *Pass*
    - **Maya** decides
      - *Maya takes* → payoffs (You, Maya): 2, 8
      - *Maya passes*
        - **You** decides: The pot has grown. Take or pass?
          - *Take* → payoffs (You, Maya): 16, 4
          - *Pass*
            - **Maya** decides
              - *Maya takes* → payoffs (You, Maya): 8, 32
              - *Maya passes* → payoffs (You, Maya): 64, 16

**Predict first:** What does backward induction predict you do at turn 1?
- ✅ **Take immediately** — At turn 4 Maya takes (32 > 16). So at turn 3 you take (16 > 8). So at turn 2 Maya takes (8 > 4). So at turn 1 you take (4 > 2).
- 🟡 **Pass — the pot grows** — It grows, but each mover’s best reply at the end is to take. Backward induction unravels the whole chain — though many real players pass anyway.
*Model answer (shown after play):* Take immediately (4 coins).

**What you decide in the game:**
1. Take the larger pile now, or pass? — options: **Take** / **Pass**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Take*
- Stats: You: 4 · Maya: 1
- Maya’s rule (now revealed): pass at her first turn, take at her last. She doesn’t follow backward induction.
- You followed the backward-induction path (Take).
- Against Maya’s actual rule, the best plan was to pass at turn 1 and take at turn 3 (16 coins).

**The reasoning (shown after play):**
- Backward induction predicts the game ends at the first move, with tiny payoffs. In laboratory versions, most people pass at least once — a well-documented gap between the formal prediction and behaviour.
- The prediction depends on everyone being rational and believing everyone else is too, at every step. If you think Maya might pass, passing can be your best reply — and this Maya was scripted to pass at her first turn.

**Takeaway:** Backward induction tells you what perfectly rational players do. Real opponents may not be — and your best plan depends on what they actually do.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and Maya.
- **Actions:** Take or pass at each turn.
- **Timing:** Sequential, alternating, four turns.
- **Information:** Perfect information.
- **Payoffs:** Coins, as listed.
- **Simulated players (revealed after play):** Scripted: Maya passes at her first turn and takes at her last (revealed afterwards).
- **Solution concept (revealed after play):** Backward induction / subgame-perfect equilibrium: take at the first turn.
- **Source:** adapted — Centipede game (Rosenthal, 1981). Payoffs mirror the doubling structure of McKelvey & Palfrey’s (1992) four-move version, scaled to whole coins.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "Splitting the bonus"
*Purpose (internal): A first offer at work: anticipate what the other person can do if they say no.*

**Setup:** You and a colleague share a 10-point project bonus. You propose a split. Your colleague can accept, or escalate to the manager, who will split it evenly but charge each of you 2 points for the hassle.

**The rules:**
- You offer your colleague 0–10 points; you keep the rest.
- If they accept, that’s the split.
- If they escalate, you each get 5 − 2 = 3.
- A colleague who is exactly indifferent accepts.

**Predict first:** What is the smallest offer your colleague will accept?
- ✅ **3 points** — Escalating gives them 3. Any offer of at least 3 is as good as escalating, so they accept; anything less, they escalate.
- 🟡 **5 points — an even split** — They’d accept 5, but they would also accept 3. What they can get by saying no sets the floor, not fairness.
- ❌ **Any positive amount** — They have an alternative worth 3. Offering less makes saying no the better choice for them.
*Model answer (shown after play):* 3 — what escalating would get them.

**What you decide in the game:**
1. How many points do you offer your colleague? — slider 0–10 points (step 1, starts at 5)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Your colleague accepts: 5 for you, 5 for them.*
- Stats: You: 5 · Colleague: 5
- Their rule: accept any offer worth at least what escalating gets them (3).
- The backward-induction offer was 3, which leaves you 7.

**The reasoning (shown after play):**
- Start from the last move: your colleague compares your offer with 3. Knowing that, your best offer is the smallest one they accept — exactly 3.
- The power in this exchange comes from the timing (you propose) and from your colleague’s alternative (escalation). Change the alternative and the offer changes with it.

**Takeaway:** Before you make a first offer, work out what the other side can get by refusing. That sets what you need to offer.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and your colleague.
- **Actions:** You: an offer 0–10. Colleague: accept or escalate.
- **Timing:** Sequential: offer, then response.
- **Information:** Perfect information.
- **Payoffs:** Accepted: (10 − x, x). Escalated: (3, 3).
- **Simulated players (revealed after play):** Your colleague accepts any offer worth at least as much as escalating (3).
- **Ties:** Indifferent colleague accepts.
- **Solution concept (revealed after play):** Backward induction: offer exactly 3, keep 7.
- **Source:** original — A take-it-or-leave-it offer with an outside option, designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** You’re selling a car and will name a price; the buyer can accept, or walk away and buy a similar car elsewhere for 9,000. What should guide your price?
- ✅ **What the buyer can get elsewhere: up to 9,000 if the cars are equal** — Working back from the buyer’s choice: they accept if your price is no worse than their alternative.
- ❌ **What I paid for the car** — Your past cost doesn’t change what the buyer will accept.
- 🟡 **As high as possible — they can negotiate down** — With bargaining that might work, but here the buyer only accepts or walks away.

**Where the comparison holds:** You move first and should anticipate the response, as in the bonus split.
**Where it differs:** Real buyers may counteroffer, and you may not know their alternative.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Change the game — "When moving second wins"
**Body:** Moving first wins when your move commits you and the other side must react to it. But sometimes the side that waits gets to see what works.

**Question:** Which situation gives the advantage to whoever moves second?
- ❌ **Building a big factory that the rival sees before it decides** — That is the commitment from Scenario A: a visible move that can’t be undone pushes the rival to produce less. Here moving first wins.
- ❌ **None: moving first is always an advantage** — Moving first helps when it commits you and the follower must react. When the follower can learn from your move, going first can be a handicap.
- ✅ **A new kind of product, where the first maker’s mistakes are visible to everyone** — The second mover sees what customers liked and disliked, and builds a better version. Moving first wins only when the move commits you and the other side can’t improve on it.

**In the real world:** The first home computer for hobbyists, the Altair, came as a kit with switches and lights. Apple arrived later with a ready-made computer and a screen, and won the market. Kodak, Xerox and Procter & Gamble also won markets they didn’t open.
**What could go wrong:** Waiting has its own risk: if the first mover locks customers in, for example with a standard everyone adopts, the second mover may never catch up.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Completion

**Takeaway:** When others respond to your move, solve their response first — then choose the move whose response you like best.

**Remember:**
- Game trees show who moves when and what they know.
- Backward induction gives the subgame-perfect equilibrium.
- Real players don’t always follow it — check who you face.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Think of a decision where your first move shaped someone else’s options. Did you plan it backwards?

**Up next:** Next: threats. Backward induction will tell you which ones to believe.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

