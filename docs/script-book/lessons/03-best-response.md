# Lesson 3 · Finding the Best Move

**Module 1: Foundations: How to Think Strategically** · **Concept:** Nash equilibrium · **~8 min** · id `best-response`

> Best replies, and the outcomes nobody wants to leave alone.

← [Lesson 2: Strategy Detective](02-iterated-dominance.md) · [Index](../README.md) · [Lesson 4: The Coordination Problem](04-coordination-problem.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "What’s your best move — if you knew theirs?"
*Button: **Start***

**Kicker:** Lesson 3 **Title:** What’s your best move — if you knew theirs?
**Body:** Most games have no dominant strategy. Your best choice depends on what the other side does, and theirs on yours.

> **Rohan:** You can’t know where I’ll park. So how will you choose?
>
> **Aarav:** I can work out my best spot for each place he might go.

**Panel — The strategic question:** Which outcomes are stable — where nobody would change their own choice?

**In this lesson you will:**
- Find the best reply to each choice of the other side.
- Identify pure-strategy Nash equilibria as mutual best replies.
- Separate stability from fairness and efficiency.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "The lunchtime spot"
*Purpose (internal): No option is dominant — find the cell where both choices are best replies.*

**Setup:** You and a rival food truck each pick a spot for lunch: the station, the park or the campus. Profits depend on both choices (yours first).

**The rules:**
- You both choose a spot at the same time.
- Profits are exactly as in the table.
- The rival has already parked; you’ll see where after you choose.

*You (rows) vs Rival (columns); payoffs are (You, Rival).*

|  | Station | Park | Campus |
|---|---|---|---|
| **Station** | 4, 1 | 1, 3 | 2, 2 |
| **Park** | 2, 2 | 3, 4 | 1, 3 |
| **Campus** | 1, 4 | 2, 1 | 4, 3 |

**Predict first:** Which cell is a Nash equilibrium — where neither truck would move on its own?
- ✅ **Both at the park** — If the rival is at the park, your best reply is the park (3 beats 1 and 2). If you’re at the park, the rival’s best reply is the park (4 beats 2 and 3). Mutual best replies.
- ❌ **Both at the station — your biggest profit** — You’d be happy there (4), but the rival earns only 1 and would rather go to the park (3). An equilibrium has to be stable for both.
- ❌ **Both on campus** — Against you on campus, the rival’s best reply is the station (4 beats 3). So it would move.
- ❌ **There isn’t one** — Check the park–park cell: neither truck gains by moving alone.
*Model answer (shown after play):* Both at the park (3, 4).

**What you decide in the game:**
1. Where do you park? — options: **The station** / **The park** / **The campus**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: The station. The rival: the park.*
- Stats: You: 1 · The rival: 3
- The rival chose the park. Its spot (now revealed) was fixed in advance: the park.
- Against the park, your best reply was The park (3, not 1).
- At least one side would gain by changing its own choice alone: this cell is not an equilibrium.

**The reasoning (shown after play):**
- A best reply is the action that pays most against one particular choice of the other side. Your best replies: station → station, park → park, campus → campus. The rival’s: station → park, park → park, campus → station.
- Only at (park, park) is each choice a best reply to the other. That is a pure-strategy Nash equilibrium: nobody can gain by changing only their own choice.

**Takeaway:** An equilibrium is a pair of choices that are best replies to each other — a prediction that nobody would want to undo alone.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (rows) and the rival truck (columns).
- **Actions:** Station, park, campus.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information; the rival’s spot is hidden until you choose.
- **Payoffs:** Profit, in the table.
- **Simulated players (revealed after play):** The rival parks at the park — its part of the game’s only equilibrium.
- **Solution concept (revealed after play):** Pure-strategy Nash equilibrium: (park, park) is the only cell where both are best replies.
- **Source:** original — Designed for this app; no strategy is dominated, so deletion alone doesn’t solve it.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Best replies and Nash equilibrium"
*Must try the lab to continue.*

> **Sen:** A Nash equilibrium is a set of choices in which each one is a best reply to the others. Nobody can do better by changing only their own choice.

**Interactive lab (matrix):** Tap cells to compare, then ring every best reply. A cell with both payoffs ringed is a Nash equilibrium.

*You (rows) vs Rival (columns); payoffs are (You, Rival).*

|  | Station | Park | Campus |
|---|---|---|---|
| **Station** | 4, 1 | 1, 3 | 2, 2 |
| **Park** | 2, 2 | 3, 4 | 1, 3 |
| **Campus** | 1, 4 | 2, 1 | 4, 3 |

*Button: "Ring the best replies".*

**Panel (insight) — Mutual best replies:** Ring each player’s best reply in every row and column. A cell with both payoffs ringed is an equilibrium.

**Panel (caution) — Stable isn’t the same as good:** An equilibrium can be unfair, inefficient or worse for everyone than another outcome. Some games have several equilibria — and some, like the penalty kick, have none in fixed choices.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "One penalty kick"
*Purpose (internal): Interests are now directly opposed — and best replies chase each other in a circle.*

**Setup:** You take one penalty. You kick left or right; the keeper dives left or right at the same moment. The numbers are your chances of scoring; the keeper wants the opposite.

**The rules:**
- Kick left, keeper dives left: 50% chance you score.
- Kick left, keeper dives right: 95%.
- Kick right, keeper dives left: 90%.
- Kick right, keeper dives right: 60%.
- Whether you score is drawn at random from that chance.

*You (rows) vs Keeper (columns); payoffs are (You, Keeper).*

|  | Dive left | Dive right |
|---|---|---|
| **Kick left** | 0.5, -0.5 | 0.95, -0.95 |
| **Kick right** | 0.9, -0.9 | 0.6, -0.6 |

**Predict first:** Is there a cell where neither of you would want to switch?
- ✅ **No — someone always wants to switch** — If the keeper dives left you want right; then the keeper wants right; then you want left; then the keeper wants left. Best replies go round in a circle.
- ❌ **Yes: kick left, keeper right (95%)** — You love that cell, but the keeper would switch to diving left and cut your chance to 50%.
- ❌ **Yes: kick right, keeper right** — Against a keeper diving right, you’d switch to kicking left (95% beats 60%).
*Model answer (shown after play):* No — every cell gives someone a reason to switch.

**What you decide in the game:**
1. Where do you kick? — options: **Kick left** / **Kick right**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Kick left. The keeper: dive left.*
- Stats: You: 0.5 · The keeper: -0.5
- The keeper chose dive left. Their dive (now revealed) was fixed for this kick: left.
- Against dive left, your best reply was Kick right (0.9, not 0.5).
- At least one side would gain by changing its own choice alone: this cell is not an equilibrium.
- Your chance of scoring in this cell was 50%. The payoff shown is that chance, not the realised kick.

**The reasoning (shown after play):**
- Best replies: against a left dive, kick right (90% vs 50%); against a right dive, kick left (95% vs 60%). The keeper’s: against a left kick, dive left; against a right kick, dive right.
- No cell is a mutual best reply, so this game has no pure-strategy Nash equilibrium. Any fixed choice can be exploited — which is exactly the problem Lesson 5 solves with mixed strategies.

**Takeaway:** Not every game has a stable pair of fixed choices. When best replies chase each other, being predictable is a weakness.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (kicker) and the keeper.
- **Actions:** Left or right for each.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information about the scoring chances.
- **Payoffs:** Kicker: probability of scoring. Keeper: minus that (zero-sum).
- **Simulated players (revealed after play):** The keeper dives left (fixed for this kick, revealed afterwards).
- **Chance:** The goal is drawn with the cell’s scoring probability.
- **Solution concept (revealed after play):** Best replies form a cycle, so there is no pure-strategy Nash equilibrium.
- **Source:** adapted — Stylised penalty-kick payoffs; the structure follows the empirical penalty-kick literature (e.g. Palacios-Huerta, 2003), but these numbers are illustrative.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The co-founders"
*Purpose (internal): A stable outcome that is neither fair nor the best one available.*

**Setup:** You and a co-founder each decide whether to work full-time or part-time on your startup this year. You own more of the company, so its success matters more to you. Payoffs: yours first.

**The rules:**
- You both choose full-time or part-time at the same time.
- Payoffs are exactly as in the table.

*You (rows) vs Co-founder (columns); payoffs are (You, Co-founder).*

|  | Full-time | Part-time |
|---|---|---|
| **Full-time** | 6, 6 | 4, 7 |
| **Part-time** | 5, 3 | 2, 2 |

**Predict first:** Where do you two end up?
- ✅ **You full-time, co-founder part-time** — Full-time is your best reply to anything (6 > 5, 4 > 2). Knowing that, your co-founder’s best reply is part-time (7 > 6). Neither would change alone.
- ❌ **Both full-time — best for the company** — (6, 6) has the biggest total, but your co-founder gains by easing off to part-time (7 > 6). Best together isn’t the same as stable.
- ❌ **Both part-time** — From there you would switch to full-time (4 > 2).
*Model answer (shown after play):* You full-time, your co-founder part-time (4, 7).

**What you decide in the game:**
1. How much do you work this year? — options: **Full-time** / **Part-time**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Full-time. Your co-founder: part-time.*
- Stats: You: 4 · Your co-founder: 7
- Your co-founder chose part-time. Their rule (now revealed): expect you to go full-time (your best reply to anything) and pick their best reply to that — part-time.
- Against part-time, Full-time was a best reply (4).
- Neither side could have done better by changing only its own choice: this cell is a Nash equilibrium.

**The reasoning (shown after play):**
- You go full-time whatever your co-founder does. Your co-founder’s best reply to that is part-time. At (full-time, part-time), neither of you gains by changing alone: it is the game’s only Nash equilibrium.
- It is also unequal (4 vs 7) and less valuable in total than both working full-time (12 vs 11). Equilibrium means “stable against one-person changes” — not fair, not efficient, not best for the pair.

**Takeaway:** Ask “would anyone change on their own?” to find what’s stable. Then ask separately whether it’s fair or efficient — the answers can differ.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and your co-founder.
- **Actions:** Full-time or part-time.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information.
- **Payoffs:** In the table (your payoff first).
- **Simulated players (revealed after play):** Your co-founder plays their best reply to what they expect you to do (full-time).
- **Solution concept (revealed after play):** Unique pure-strategy Nash equilibrium: you full-time, co-founder part-time.
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** Two neighbours both play loud music on Saturday nights. Each would be slightly happier quiet if the other is quiet, but plays loud if the other does. Right now both play loud. Is this stable?
- ✅ **Yes — neither gains by turning it down alone, even though both quiet would be better** — Against loud music, loud is each one’s best reply, so neither changes alone. Both-quiet is also stable here — and better for both.
- ❌ **No — both would prefer quiet** — Both preferring a different outcome doesn’t make this one unstable: getting there needs both to change at once.
- 🟡 **Yes, and it’s the only stable outcome** — It is stable, but not the only one: if both were quiet, neither would want to start playing loud.

**Where the comparison holds:** Stability means each choice is a best reply to the other.
**Where it differs:** Neighbours can talk, so they may coordinate on the better equilibrium — something the one-shot game leaves out.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Find each side’s best reply to the other. Where the replies meet, you have an outcome nobody will undo alone.

**Remember:**
- A best reply is the best action against one specific choice of the other side.
- Nash equilibrium = everyone choosing a best reply to everyone else.
- Equilibria need not be fair, efficient or unique — and may not exist in pure strategies.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Can you think of an arrangement at work or at home that is stable even though everyone would prefer something else?

**Up next:** Next: what happens when several outcomes are stable and you have to land on the same one.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

