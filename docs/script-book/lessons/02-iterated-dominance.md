# Lesson 2 · Strategy Detective

**Module 1: Foundations: How to Think Strategically** · **Concept:** Dominance · **~8 min** · id `iterated-dominance`

> Read a payoff table and rule out the moves nobody should make.

← [Lesson 1: The Cooperation Trap](01-cooperation-trap.md) · [Index](../README.md) · [Lesson 3: Finding the Best Move](03-best-response.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "Read the table like a detective"
*Button: **Start***

**Kicker:** Lesson 2 **Title:** Read the table like a detective
**Body:** A payoff table lists what every combination of choices pays each player. Most of the work is ruling things out.

> **Meera:** Before predicting what anyone does, find the moves nobody sensible would make.
>
> **Aarav:** And once those are gone, the table gets smaller?

**Panel — The strategic question:** Which options can you rule out without knowing what the other side will do?

**In this lesson you will:**
- Read a payoff matrix column by column.
- Spot strictly dominant and dominated actions.
- Delete dominated options in rounds — and know why weak dominance needs care.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "The advertising choice"
*Purpose (internal): Spot an action that beats every alternative against every rival choice.*

**Setup:** Your bakery and a rival each choose how to advertise this month. The table shows weekly profit (yours first). The rival only uses radio or flyers.

**The rules:**
- You choose radio, flyers or no advertising.
- The rival chooses radio or flyers at the same time.
- Profits are exactly as in the table.

*You (rows) vs Rival (columns); payoffs are (You, Rival).*

|  | Rival: radio | Rival: flyers |
|---|---|---|
| **Radio** | 5, 5 | 7, 3 |
| **Flyers** | 4, 6 | 6, 4 |
| **None** | 3, 7 | 5, 5 |

**Predict first:** Which of your options is best no matter what the rival does?
- ✅ **Radio** — Against rival radio: 5 vs 4 vs 3. Against rival flyers: 7 vs 6 vs 5. Radio is strictly better in every column.
- ❌ **Flyers** — Flyers is never the best: radio pays 1 more in each column.
- ❌ **It depends on the rival** — Your best reply could depend on the rival — but check each column: radio wins in both, so here it doesn’t.
*Model answer (shown after play):* Radio — it beats both alternatives in every column.

**What you decide in the game:**
1. How do you advertise? — options: **Radio** / **Flyers** / **No advertising**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Radio. The rival: radio.*
- Stats: You: 5 · The rival: 5
- The rival chose radio. Its rule (now revealed): use whichever option pays more whatever you do — radio.
- Against radio, Radio was a best reply (5).
- Neither side could have done better by changing only its own choice: this cell is a Nash equilibrium.

**The reasoning (shown after play):**
- To test for dominance, compare one action with another column by column. Radio beats flyers (5 > 4, 7 > 6) and beats no advertising (5 > 3, 7 > 5) in every column, so it is strictly dominant.
- The rival faces the same test: radio pays it 5, 6 or 7 depending on your row, flyers only 3, 4 or 5 — so radio is dominant for the rival too.
- Real case: in 1943 a Japanese convoy had to cross the Bismarck Sea by a northern or a southern route, while US aircraft chose where to search. The northern route was never worse for the convoy, whatever the search, and searching north was the best reply to it. Both sides chose north.

**Takeaway:** If one action is better against every possible choice of the other side, you don’t need to predict them at all.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (rows) and the rival (columns).
- **Actions:** You: radio, flyers, none. Rival: radio, flyers.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information; choices are not seen in advance.
- **Payoffs:** Weekly profit, in the table.
- **Simulated players (revealed after play):** The rival picks the option that pays it more whatever you do (radio).
- **Solution concept (revealed after play):** Strict dominance: radio beats flyers and none in both columns.
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Dominance and iterated deletion"
*Must try the lab to continue.*

> **Sen:** An action is strictly dominated if another action pays more against every choice of the other side. Rational players never use it — and if everyone knows that, you can delete it and look again.

**Interactive lab (matrix):** Delete one round of strictly dominated options at a time and watch the game shrink.

*You (rows) vs Client (columns); payoffs are (You, Client).*

|  | Accept | Counter | Shop |
|---|---|---|---|
| **Fast** | 4, 3 | 5, 1 | 6, 2 |
| **Discount** | 2, 1 | 8, 4 | 3, 6 |
| **Bundle** | 3, 0 | 9, 6 | 2, 8 |

*Button: "Delete this round’s dominated options" (repeat until nothing is left to delete).*

**Panel (insight) — Round by round:** Deleting one player’s dominated options can make another player’s option dominated. Each round adds one more layer of “they know that I know they’re rational”.

**Panel (caution) — Weak dominance needs care:** An action that is never better and sometimes worse is only weakly dominated. Deleting weakly dominated options in different orders can leave different results. Rows T, M, B against columns L, R, with payoffs T (1, 1) (0, 0), M (1, 1) (2, 1), B (0, 0) (2, 1): delete T first and the row player ends with 2; delete B first and they end with 1. Strict dominance never has that problem.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Peeling the negotiation"
*Purpose (internal): No option is dominant at the start — you have to delete in rounds.*

**Setup:** You’re a supplier choosing which proposal to send. At the same moment, the client commits to how it will respond — without knowing which proposal you chose. Payoffs: yours first, client’s second.

**The rules:**
- You propose fast delivery, a discount, or a bundle.
- The client accepts, counters, or shops around — at the same time, without seeing your proposal in advance.
- Payoffs are exactly as in the table.

*You (rows) vs Client (columns); payoffs are (You, Client).*

|  | Accept | Counter | Shop |
|---|---|---|---|
| **Fast** | 4, 3 | 5, 1 | 6, 2 |
| **Discount** | 2, 1 | 8, 4 | 3, 6 |
| **Bundle** | 3, 0 | 9, 6 | 2, 8 |

**Predict first:** After deleting every strictly dominated option, round after round, what is left?
- ✅ **Fast delivery, accepted** — Shopping around beats countering in every row, so “counter” goes. Then fast delivery beats both other proposals. Against fast, the client prefers accepting (3) to shopping (2).
- ❌ **Bundle, countered — your best cell (9)** — That cell needs the client to counter, but countering is worse for the client than shopping around in every row. It is the first thing deleted.
- ❌ **Nothing can be deleted** — None of your proposals is dominated at first — but one of the client’s responses is. Deleting it changes your comparison.
*Model answer (shown after play):* Fast delivery, accepted (4, 3).

**What you decide in the game:**
1. Which proposal do you send? — options: **Fast delivery** / **Discount** / **Bundle**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Fast delivery. The client: accept.*
- Stats: You: 4 · The client: 3
- The client chose accept. Its rule (now revealed): delete dominated options round by round and play what survives — accept.
- Against accept, Fast delivery was a best reply (4).
- Neither side could have done better by changing only its own choice: this cell is a Nash equilibrium.
- Round 1: delete counter.
- Round 2: delete discount, bundle.
- Round 3: delete shop.

**The reasoning (shown after play):**
- Round 1: for the client, “shop around” pays more than “counter” in every row (2 > 1, 6 > 4, 8 > 6), so a rational client never counters. Delete it.
- Round 2: without “counter”, fast delivery beats discount (4 > 2, 6 > 3) and bundle (4 > 3, 6 > 2). Round 3: against fast delivery, the client accepts (3 > 2).
- Each round assumes one more level of “they know that I know they’re rational”. Strict dominance is safe to delete in any order; weak dominance is not (the lesson’s concept step shows a small example).

**Takeaway:** When nothing is obviously best, delete what nobody would play — then look again. Removing their bad options can make your best one appear.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (rows) and the client (columns).
- **Actions:** You: fast, discount, bundle. Client: accept, counter, shop around.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information.
- **Payoffs:** In the table.
- **Simulated players (revealed after play):** The client never plays an option that is worse whatever you do, and assumes you reason the same way.
- **Solution concept (revealed after play):** Iterated deletion of strictly dominated strategies: “counter” goes first, then “discount” and “bundle”, then “shop around”.
- **Source:** original — Designed for this app; each deletion is checked by the engine.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "Where do the candidates stand?"
*Purpose (internal): Elections, not prices: deleting extreme positions changes which positions remain worth taking.*

**Setup:** Two candidates for student council each pick a platform from 1 (most left) to 5 (most right). There is one voter at each position. Each voter backs the nearer candidate; a voter halfway between splits their vote.

**The rules:**
- You and your opponent choose a position 1–5 at the same time.
- Each of the 5 voters votes for the closer candidate; equidistant voters split ½–½.
- Your payoff is your number of votes.

*You (rows) vs Rival (columns); payoffs are (You, Rival).*

|  | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **1** | 2.5, 2.5 | 1, 4 | 1.5, 3.5 | 2, 3 | 2.5, 2.5 |
| **2** | 4, 1 | 2.5, 2.5 | 2, 3 | 2.5, 2.5 | 3, 2 |
| **3** | 3.5, 1.5 | 3, 2 | 2.5, 2.5 | 3, 2 | 3.5, 1.5 |
| **4** | 3, 2 | 2.5, 2.5 | 2, 3 | 2.5, 2.5 | 4, 1 |
| **5** | 2.5, 2.5 | 2, 3 | 1.5, 3.5 | 1, 4 | 2.5, 2.5 |

**Predict first:** Which positions survive repeated deletion of dominated positions?
- ✅ **Only 3** — 2 beats 1 against every opponent position (and 4 beats 5). Once 1 and 5 are gone, 3 beats 2 and 4 against every remaining position.
- 🟡 **2, 3 and 4** — That’s the first round. But once both candidates know 1 and 5 are out, 2 and 4 become dominated by 3. Keep going.
- ❌ **All of them — each wins against something** — Winning against some position isn’t enough. 1 gets fewer votes than 2 against every position, so it can be deleted.
*Model answer (shown after play):* Only position 3.

**What you decide in the game:**
1. Where do you stand? — options: **Position 1** / **Position 2** / **Position 3** / **Position 4** / **Position 5**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Position 1. The other candidate: position 3.*
- Stats: You: 1.5 votes · The other candidate: 3.5 votes
- The other candidate chose position 3. Their rule (now revealed): delete dominated positions round by round — leaving only 3.
- Against position 3, your best reply was Position 3 (2.5 votes, not 1.5).
- At least one side would gain by changing its own choice alone: this cell is not an equilibrium.

**The reasoning (shown after play):**
- Position 1 vs 2: against any opponent, 2 wins at least as many voters plus more (4 vs 2.5, 2.5 vs 1, 2 vs 1.5, 2.5 vs 2, 3 vs 2.5). So 1 — and by symmetry 5 — is strictly dominated.
- With only 2, 3 and 4 left, the centre beats 2 and 4 against each of them (3 vs 2.5, 2.5 vs 2, 3 vs 2.5). Deletion leaves both candidates at the median voter.

**Takeaway:** Each deletion changes the game that’s left. A position that’s fine against every option can become dominated once others drop out.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the other candidate.
- **Actions:** Position 1, 2, 3, 4 or 5.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information about voters’ positions.
- **Payoffs:** Votes received (0–5).
- **Simulated players (revealed after play):** The other candidate follows iterated deletion of dominated positions.
- **Solution concept (revealed after play):** Iterated strict dominance: 1 and 5 are dominated by 2 and 4; then 2 and 4 are dominated by 3.
- **Source:** adapted — A discrete version of Hotelling–Downs positioning (Hotelling 1929; Downs 1957).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A café can open at 7, 8 or 9 a.m. Whatever the rival café does, opening at 9 earns less than opening at 8. What can you conclude?
- ✅ **Opening at 9 can be ruled out, whatever the rival does** — 8 beats 9 against every rival choice, so 9 is dominated. You can drop it before thinking about the rival at all.
- 🟡 **Opening at 8 is the best choice** — 8 beats 9, but nothing here compares 8 with 7. Dominance rules options out; it doesn’t always pick the winner.
- ❌ **Nothing — it depends on the rival** — Some conclusions don’t depend on the rival: an option that loses against every rival choice can go.

**Where the comparison holds:** Comparing two options against each of the other side’s choices is exactly the column-by-column check.
**Where it differs:** Real choices often come with more options and uncertain payoffs, so dominance is rarer than in textbook tables.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Rule out what nobody would play, round by round. What survives is what you need to think about.

**Remember:**
- Compare actions against each opponent choice separately.
- Deleting one side’s dominated options can expose dominated options for the other.
- Strict dominance is safe in any order; weak dominance isn’t.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Think of a decision where one option was worse than another in every circumstance. Did you notice it at the time?

**Up next:** Elimination doesn’t always pick an answer. Next: best replies, and the outcomes nobody wants to leave.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

