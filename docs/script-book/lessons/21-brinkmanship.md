# Lesson 21 · Brinkmanship and Escalation

**Module 6: Collective Power, Conflict, and Transfer** · **Concept:** Chicken & strategic risk · **~8 min** · id `brinkmanship`

> Creating risk on purpose — and when it backfires.

← [Lesson 20: The Politics of Voting](20-voting.md) · [Index](../README.md) · [Lesson 22: Strategic Thinking in Practice](22-strategic-practice.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "Going to the edge"
*Button: **Start***

**Kicker:** Lesson 21 **Title:** Going to the edge
**Body:** Some conflicts are won by being willing to create risk — a danger neither side fully controls.

> **Maya:** If I make the situation dangerous enough, you’ll back down first.
>
> **Aarav:** Unless the danger gets us both.

**Panel — The strategic question:** When does deliberately raising the risk pay — and when does it backfire?

**In this lesson you will:**
- Analyse Chicken and its equilibria.
- Weigh pressure against shared risk on an escalation ladder.
- See how commitment changes the consequences of backing down.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Chicken"
*Purpose (internal): Both want the other to back down — and the worst outcome is neither doing so.*

**Setup:** Two rival developers both plan to build on the same plot at once. Each can back off (swerve) or push ahead (straight). If both push ahead, a legal battle ruins both.

**The rules:**
- Both back off: 0 each.
- You push ahead, they back off: you +1, they −1 (and the reverse).
- Both push ahead: −10 each.
- They push ahead 10% of the time (drawn at random).

*You (rows) vs Rival (columns); payoffs are (You, Rival).*

|  | Back off | Push ahead |
|---|---|---|
| **Back off** | 0, 0 | -1, 1 |
| **Push ahead** | 1, -1 | -10, -10 |

**Predict first:** Which outcomes are pure-strategy equilibria?
- ✅ **The two where exactly one side backs off** — If they push ahead, you’d rather back off (−1 > −10); if they back off, you’d rather push (1 > 0). So the stable outcomes have one of each.
- ❌ **Both back off** — If they back off, you gain by pushing ahead (1 > 0).
- ❌ **Both push ahead** — Against a rival pushing ahead, backing off (−1) beats the collision (−10).
*Model answer (shown after play):* The two where exactly one side backs off.

**What you decide in the game:**
1. What do you do? — options: **Back off** / **Push ahead**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Back off. The rival: back off.*
- Stats: You: 0 · The rival: 0
- The rival chose back off. Their choice was random: push ahead with probability 10%.
- Against back off, your best reply was Push ahead (1, not 0).
- At least one side would gain by changing its own choice alone: this cell is not an equilibrium.
- Against a 10% rival, backing off and pushing ahead are worth the same on average (−0.1): that’s what makes 10% their equilibrium mix.

**The reasoning (shown after play):**
- In Chicken, each side’s best reply is the opposite of the other’s. Whoever convinces the other that they won’t back down wins — and if both do, both lose badly.
- Hawk–Dove (Lesson 7) has a similar ordering of payoffs but a different question: which proportions survive in a population. Chicken is about two decision-makers trying to out-commit each other.

**Takeaway:** When the worst outcome is mutual stubbornness, the contest is over who can credibly appear unable to back down.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the rival developer.
- **Actions:** Swerve (back off) or straight (push ahead).
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information.
- **Payoffs:** In the table.
- **Simulated players (revealed after play):** The rival goes straight with probability 0.1 — its mixed-equilibrium probability.
- **Chance:** The rival’s choice.
- **Solution concept (revealed after play):** Two pure equilibria (one swerves, the other doesn’t) and a mixed one in which each goes straight with probability 0.1 (from −p = 1 − 11p).
- **Source:** canonical — The game of Chicken (cf. Russell, 1959; Schelling, 1960), with this app’s payoffs.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Brinkmanship and escalation"
*Must try the lab to continue.*

> **Sen:** Brinkmanship is a threat that leaves something to chance: you can’t promise a disaster, but you can raise its probability — and that pressures the other side.

**Interactive lab (param):** One round at a level of the ladder: how do the disaster risk and their chance of backing down trade off?

- Slider **Disaster risk this round**: 0–50, starts at 5
- Slider **Chance they back down**: 0–90, starts at 35
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Climb only so far:** One step up the ladder added a little risk and a lot of pressure. Further steps added risk faster than pressure.

**Panel (caution) — Not attrition, not a threat:** Attrition is waiting while paying. A threat promises a later choice. Brinkmanship creates shared danger now — and sometimes it materialises.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "The escalation ladder"
*Purpose (internal): Instead of one choice, a sequence: each step raises the risk of disaster — and the pressure on them.*

**Setup:** A trade dispute with a rival country. Each round you can escalate one level, hold, or back down. Higher levels create a real risk of a disaster that hurts both of you — and that risk is what pressures them to back down.

**The rules:**
- Disaster risk per round by level: 0, 5%, 15%, 30%, 50% (levels 0–4).
- If no disaster, they back down with chance 0, 35%, 50%, 60%, 70%.
- They back down: +6. Disaster: −20. You back down: −1, −2, −3, −4 or −5 depending on your level.
- After 4 rounds with no result, the standoff ends at 0.

**Predict first:** What is the best plan from the start?
- ✅ **Escalate one step, then hold** — Level 1 creates some pressure (35%) for little risk (5%). Level 2 triples the risk for a modest gain in pressure: once at level 1, stepping up is worth less than 0, while holding is worth about 2.
- ❌ **Climb fast — maximum pressure** — At level 4 the disaster risk is 50% per round. The pressure doesn’t make up for it.
- 🟡 **Never escalate** — Safe — at level 0 they never back down, so you’d end at 0. A small, controlled risk is worth about 2.2 here.
- ❌ **Escalate every round** — Each step up raises the risk faster than the pressure.
*Model answer (shown after play):* Escalate one step, then hold.

**What you decide in the game:**
1. Round 1 of 4. You’re at level 0. — options: **Escalate to level 1** (Disaster risk 5%; they back down 35% of the time) / **Hold at level 0** (No risk — and no pressure on them) / **Back down** (Costs you 1)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *They backed down.*
- Stats: Your payoff: 6 · Best plan’s expected value: 2.22
- Their rule: at each level they back down with the stated probability; disasters are drawn from the stated risk.
- From the start, the best plan is to escalate to level 1 and hold (2.22). Escalating to level 2 from level 1 is worth -0.72; holding is worth 1.99.

**The reasoning (shown after play):**
- Brinkmanship works by creating a risk that neither side fully controls. That shared danger makes the other side more willing to back down — but the danger is real: sometimes it materialises.
- Unlike a war of attrition (Lesson 12), where you simply wait while paying, here each step deliberately raises the stakes for both. And unlike a simple threat (Lesson 9), the punishment isn’t chosen later — it happens by chance.

**Takeaway:** Escalation pressures the other side only through risk you share. Climb only as far as the pressure gained outweighs the danger added.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the rival country.
- **Actions:** Each round: escalate, hold or back down.
- **Timing:** Up to four rounds.
- **Information:** You know the risks and back-down chances (stated).
- **Payoffs:** As listed.
- **Simulated players (revealed after play):** The rival backs down with the stated probability at each level.
- **Chance:** Disaster and back-down draws each round.
- **Solution concept (revealed after play):** Dynamic programming: escalate to level 1, then hold (expected ≈ 2.2). Climbing higher adds more risk than pressure.
- **Source:** adapted — Brinkmanship as “the threat that leaves something to chance” (Schelling, 1960); the ladder is this app’s model.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "Burning the bridge"
*Purpose (internal): Transfer: commit irreversibly to win a standoff — unless the other side already has.*

**Setup:** A council and a contractor are in a standoff over a deadline (the same payoffs as Chicken). You can publicly lock in your position so you can’t back down. There’s a 20% chance the other side has already done the same.

**The rules:**
- Lock in: if they haven’t, they back down (you +1, they −1). If they have too: collision (−10 each).
- Stay open: at the deadline you choose to back down or stand firm. If they’ve locked in, they stand firm; otherwise they stand firm 10% of the time.
- Payoffs otherwise as in Chicken.

**Predict first:** With a 20% chance the other side has already locked in, is locking in worth it?
- ✅ **No — the chance of a double lock-in is too costly** — Locking in wins 1 with probability 0.8 but costs 10 with probability 0.2: −1.2. Staying open and backing down if needed is worth −0.28.
- ❌ **Yes — commitment always wins Chicken** — It wins only if the other side can still back down. If both commit, nobody can.
- 🟡 **Only if the chance were much lower** — Right direction: below about an 11% chance, locking in would pay. At 20% it doesn’t.
*Model answer (shown after play):* No: −1.2 vs −0.28 for staying open and backing down.

**What you decide in the game:**
1. Do you lock in your position publicly (making backing down impossible)? — options: **Lock in: we won’t back down** / **Keep my options open**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *They hadn’t locked in, saw your commitment and backed down.*
- Stats: Your payoff: 1 · Expected: lock in: -1.2 · Expected: stay open: -0.28
- There was a 20% chance they had already locked themselves in. If you stay open, they stand firm 28% of the time in total (20% locked in, plus 10% of the rest).
- Locking in is worth -1.2. Staying open and backing down is worth -0.28; staying open and standing firm, -2.08.

**The reasoning (shown after play):**
- A point of no return can win a standoff by removing your option to back down — but it also removes your ability to avoid disaster if the other side did the same.
- Commitment is powerful only when the other side can see it in time and still has room to respond.
- Real case: in 1519 Cortés sank his ships so his soldiers couldn’t turn back, but kept one, so anyone who wanted to leave had to say so in front of everyone. The older story of Tariq ibn Ziyad burning his ships is probably a legend.

**Takeaway:** Before burning bridges, ask whether the other side might already have burned theirs.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the contractor.
- **Actions:** Lock in or stay open; if open, back down or stand firm.
- **Timing:** Commitment decision, then the standoff.
- **Information:** You don’t know whether they have already locked in (20%).
- **Payoffs:** Chicken payoffs (0, ±1, −10).
- **Simulated players (revealed after play):** Already locked in with probability 0.2, and then always stands firm. Otherwise backs down if you lock in, or stands firm 10% of the time if you don’t.
- **Chance:** Whether they’re locked in; their move.
- **Solution concept (revealed after play):** Locking in: 0.8 × 1 + 0.2 × (−10) = −1.2. Staying open, they stand firm with probability 0.2 + 0.8 × 0.1 = 0.28, so backing down is worth −0.28 (standing firm −2.08). Don’t burn the bridge.
- **Source:** original — Commitment in Chicken (cf. Schelling, 1960), with this app’s probabilities.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** Two firms in a contract dispute each keep filing more aggressive legal motions, raising the chance the judge voids the whole contract — which would hurt both. What’s going on?
- ✅ **Brinkmanship: each raises a shared risk to pressure the other to settle** — Neither controls the judge. Each motion raises the chance of a result both dislike.
- 🟡 **A war of attrition: they’re waiting each other out** — There’s waiting and cost, but the key feature is the rising risk they create.
- ❌ **A credible threat that one firm will carry out** — The bad outcome isn’t chosen by either firm — it’s left to chance.

**Where the comparison holds:** Escalation raises the probability of a shared disaster, like the ladder.
**Where it differs:** Legal processes have deadlines and settlement norms the model leaves out.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Risk shared on purpose can force concessions — but only up to the point where the danger you add outweighs the pressure you gain.

**Remember:**
- Chicken has two asymmetric equilibria and a risky mixed one.
- Each escalation step trades risk for pressure.
- Locking in wins only if the other side can still back down.
- Deterrence needs three things: the other side wants to survive, you can still strike back, and you really would.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Have you seen an argument escalate to a point neither side wanted?

**Up next:** Last lesson: an unfamiliar situation, and no label telling you which idea to use.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

