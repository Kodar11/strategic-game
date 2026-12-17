# Lesson 1 · The Cooperation Trap

**Module 1: Foundations: How to Think Strategically** · **Concept:** Prisoner’s Dilemma · **~9 min** · id `cooperation-trap`

> Why sensible individual choices can leave everyone worse off.

← start of course · [Index](../README.md) · [Lesson 2: Strategy Detective](02-iterated-dominance.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*A hand-built lesson (its own screens, then the three paired scenarios). Lines that depend on your choices are shown with their variants.*

### Screen 1 · Intro — "Two apps. One city."
*Button: **Enter the market***

**Kicker:** Lesson 1 **Title:** Two apps. One city.
**Body:** Food delivery here comes down to two companies. You run one of them.

Two cards:
- **QuickEats (you):** Your app. Fast, reliable, priced like FoodKart.
- **FoodKart (Rohan):** Rohan's app. Equally good. Equally hungry.

> **Sen:** Every Monday both companies set prices for the week. Neither sees the other's choice until the week begins.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Stakes — "What's at stake"

**Body:** Each company wants the most profit for itself. In this model, that's its only goal.

> **Kavya:** Honestly? If one app is cheaper this week, I'm ordering from that one.
>
> **Rohan:** I'll do whatever earns FoodKart the most. Nothing personal.

**Panel — How the week is scored**
- Each company either maintains its prices or cuts them.
- Both choices are made at the same time, in secret.
- Profit is measured in points. Higher is better.

**Outcome list (you, FoodKart):**

| | FoodKart maintains | FoodKart cuts |
|---|---|---|
| **You maintain** | 8, 8 | 3, 10 |
| **You cut** | 10, 3 | 5, 5 |

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · Predict — "What will Rohan do?"
*Button: **Lock prediction***

**Kicker:** Before you decide **Body:** He's choosing at the same moment, from the same table you just read.

**Prediction: Rohan will…** He maintains / He cuts

**Your reasoning — which is closest to why?**
- Undercutting could win him my customers
- Both keeping prices up is better for both of us
- He'll do whatever he expects me to do
- One choice pays him more whatever I do

Then: confidence scale.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Decide — "Set this week's price"
*Button: **Lock decision** → **See the result***

**Kicker:** Your decision **Body:** Now choose for QuickEats. Rohan can't see your choice, and you won't see his until Monday.
Shows "Your prediction: he maintains / he cuts."

- **Maintain prices** — Keep your full margin per order.
- **Cut prices** — Earn less per order, but undercut a rival who keeps prices.

> **Aarav:** What would I do if I knew Rohan's choice? Does it change if he picks the other one?

After locking: *Decision locked — You can replay the lesson to try the other option.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Reveal — "Monday morning"

Title animates "Revealing both choices…" → **The prices are out**. (Rohan always cuts in this model.)

Rohan's line depends on the result:
- You maintained, he cut: **Rohan:** Thanks for keeping your prices up.
- Both cut: **Rohan:** So we both cut. That stings.

Aarav's line:
- You maintained: **Aarav:** He undercut me. Could I have seen that coming?
- You cut: **Aarav:** We both did the "smart" thing. So why does it feel like we lost?

**Prediction check:**
- Right ("You read him right"): You expected Rohan to cut, and he did. Next you'll test whether that was luck or something in the numbers.
- Wrong ("Not what happened"): You expected Rohan to maintain. He chose to cut. Next you'll see what in the numbers pushed him there.

**Card — How FoodKart chose:** In this model Rohan follows one fixed rule: pick whichever price earns FoodKart more. He couldn't see your choice, so it played no part — he would have done the same whatever you picked.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · What if? — "Was it this week, or the table?"
*Must try both of FoodKart's choices to continue.*

> **Meera** explains your week:
> - Both cut: "You both cut. Neither gained customers from the other, but every order earned less. You each made 5 — instead of the 8 you'd each have made by both maintaining."
> - You maintained, he cut: "Rohan undercut you. Price-sensitive customers like Kavya moved to FoodKart, so you made 3 while FoodKart made 10."

**Prompt:** Is there any FoodKart choice where maintaining pays you more than cutting? Set FoodKart both ways and compare.
(Two toggles: QuickEats maintain/cut, FoodKart maintain/cut; live line: "If FoodKart maintains: maintaining earns you 8, cutting earns 10. Best reply: cut.")

**Panel — No — cutting pays more either way:** If FoodKart maintains, cutting earns 10 instead of 8. If it cuts, 5 instead of 3. Same 2-point edge both times — and Rohan's numbers mirror yours.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · The payoff table — "Every outcome on one screen"
*Must tap **Show best replies** to continue.*

**Body:** Each cell is one possible week. Your profit first, FoodKart's second. Tap a cell to read it.

**Panel — Cutting is a dominant strategy:** Your cutting payoff is ringed in both columns, and FoodKart's in both rows. When one choice is best no matter what the other side does, it is called a dominant strategy.

**Feedback on your earlier reason:**
- ✅ "One choice pays him more whatever I do": That's the dominant-strategy idea before it had a name: cutting pays FoodKart 10 instead of 8 if you maintain, and 5 instead of 3 if you cut.
- 🟡 "Undercutting could win him my customers": Half the story. Undercutting pays him if you maintain (10 instead of 8). The other half: cutting also protects him if you cut (5 instead of 3). So he cuts either way.
- ❌ "Both keeping prices up is better for both of us": True for the pair — 8 + 8 beats 5 + 5. But Rohan only counts FoodKart's profit, and from his seat cutting pays more whatever you do. That gap between "best for us" and "best for me" is the trap.
- ❌ "He'll do whatever he expects me to do": He can't see your choice — and he doesn't need to. His best reply is the same whatever you do, so there is nothing to mirror.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · The trap — "Rational, and worse for both"

Two cards: **Both maintain 8 + 8** — Better for both, but each is tempted to cut. **Both cut (what rational play predicts) 5 + 5** — Each loses 3 points.

> **Sen:** Each company made the sensible choice for itself, and together they landed somewhere worse. This shape of game is called the Prisoner's Dilemma.
>
> **Rohan:** Let's stop this. Next week, we both keep prices. Deal?

**Question:** Suppose you believe him. Next Monday, what do you do? — **Keep the deal** / **Cut anyway**
- ✅ Cut anyway ("That is what the table rewards"): That's what the table rewards: if Rohan keeps his word, cutting earns you 10 instead of 8. He faces exactly the same temptation — which is why the promise is fragile.
- 🔵 Keep the deal (depends): Keeping your word earns 8 — if he keeps his. But breaking it would earn you 10, and Rohan sees the same numbers. Trust, reputation or facing each other every week can hold a deal together; this one-week table on its own can't.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 9 · Experiment — "Make price cuts costly"
*Must predict, then find a penalty that flips the choice.*

**Body:** Suppose a delivery council fines each company that cuts by a penalty p. Nothing else about the table changes.

**Prediction:** What is the smallest penalty that makes maintaining the better choice for QuickEats, whatever FoodKart does?
- ✅ Anything more than 2 — Right on the line: the penalty has to outweigh the 2-point gain from cutting, not just equal it.
- 🔵 Exactly 2 — Close. At exactly 2 the penalty cancels the gain, so the two choices tie — the model no longer says which way a company goes. Anything above 2 tips it.
- ❌ Any penalty, even 1, will do it — A penalty of 1 shrinks the gain from cutting to 1, but cutting still pays more against either rival choice.
- 🟡 It has to be big — around 5 — A penalty of 5 works, but it is more than needed: in this model anything above 2 already flips the choice.

Then: slider **Penalty for cutting (p)** 0–5 with a live payoff table ("Changed payoffs are marked with a dot. Only companies that cut are affected.") and a live panel:
- p < 2: "At p = 1.0, cutting still wins — Cutting still earns 1 more than maintaining, whichever choice FoodKart makes…"
- p = 2: "At p = 2.0, the choices tie — The penalty exactly cancels the 2-point gain…so this model can't say which way a company goes."
- p > 2: "At p = 2.5, maintaining wins — Maintaining now earns 0.5 more… Predicted outcome: both maintain, 8 each."

**Card — The threshold, in this model:** Below p = 2, cutting is strictly better. At exactly 2, maintaining and cutting tie against either rival choice. Above 2, maintaining is strictly better.
*What changed: only the payoffs for cutting. What stayed the same: the companies' goal and what they know. The line sits at 2 because cutting gained exactly 2 to begin with — a real fine would also need to be detected, enforced and believed.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 10 · Caveat — "Is a penalty a good idea?"

**Body:** The model says what the penalty does to the companies' incentives. Whether that's desirable is a different question.

> **Kavya:** Wait — the price war was good for me. If cutting is penalised, I pay more.
>
> **Arjun:** And someone has to detect cuts and enforce the penalty. That costs something too.

**Panel — Read the model carefully:** "Better for both companies" is not "better for everyone." This table only counts company profit. Customers, enforcement and new competitors are outside it — so the penalty result tells you about these numbers, not that a fine guarantees cooperation in a real market.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 11 · Transfer — "Two coffee shops"

**Kicker:** New situation
**Body:** Two coffee shops on the same street each decide this month, without talking, whether to spend heavily on ads. The ads mostly pull customers from the other shop rather than bringing in new ones.

**Question:** What do you expect the shops to do, and why?
- ✅ **Both advertise heavily** — Whatever the other shop does, heavy ads win you customers or protect the ones you have — so each shop spends. Together they pay for ads that mostly cancel out.
- ❌ **Both hold back, since the ads mostly cancel out** — Holding back is better for the pair, but each shop gains by quietly advertising while the other holds back. Without something that changes those incentives, the good outcome is fragile.
- 🟡 **It depends on whether they face each other month after month** — A fair point the one-month picture leaves out. Facing each other every month lets the shops reward restraint and punish ads. But within any single month, each still gains by advertising.
- ❌ **Whoever decides first sets the outcome** — They decide at the same time without seeing each other, so there is no first move to react to. Each has to reason about the other instead.

**Where the comparison holds:** The shape of the price war: each shop has a choice that is better for itself whatever the other does, and both making it leaves them worse off than mutual restraint.
**Where it differs:** Ads can also bring new customers into the market, and shops may weigh next month too. Both weaken the trap — the comparison only fits if ads mostly move customers from one shop to the other.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 12 · Scenario A (Learn the mechanism) — "Two suspects, two rooms"
*Purpose (internal): The classic Prisoner’s Dilemma: the same trap as the price war, in its original story.*

**Setup:** Two suspects are questioned in separate rooms. Each can stay silent or confess. Neither hears what the other says before choosing. Each only cares about their own sentence.

**The rules:**
- Both silent: 1 year each.
- You confess, they stay silent: you go free (0), they get 8 years.
- They confess, you stay silent: you get 8 years, they go free.
- Both confess: 5 years each.

*You (rows) vs Other (columns); payoffs are (You, Other).*

|  | Other: silent | Other: confess |
|---|---|---|
| **You: silent** | -1, -1 | -8, 0 |
| **You: confess** | 0, -8 | -5, -5 |

**Predict first:** What will the other suspect do?
- ✅ **Confess** — From their seat: if you stay silent, confessing gives 0 instead of 1 year; if you confess, 5 instead of 8. Confessing is better either way.
- ❌ **Stay silent — 1 year each is better for both** — Both silent does beat both confessing, but each suspect controls only their own answer, and confessing is shorter for them whichever you choose.
- ❌ **Whatever they expect me to do** — Copying would make sense only if their best answer changed with yours. Here it doesn’t: confessing wins against silence and against a confession.
*Model answer (shown after play):* Confess — it shortens their sentence whatever you do.

**What you decide in the game:**
1. What do you say? — options: **Stay silent** / **Confess**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: Stay silent. The other suspect: confess.*
- Stats: You: -8 · The other suspect: 0
- The other suspect chose confess. Their rule (now revealed): pick whatever is shorter for them, whatever you do — so they always confess.
- Against confess, your best reply was Confess (-5, not -8).
- At least one side would gain by changing its own choice alone: this cell is not an equilibrium.
- Payoffs are minus the years in prison, so −1 is better than −5.

**The reasoning (shown after play):**
- Each suspect compares their own sentence across the other’s two possible answers. Confessing is shorter in both cases, so it is a dominant strategy.
- When both follow that logic they get 5 years each — worse for both than staying silent (1 year each). Individually sensible choices produce a collectively worse outcome.
- Real case: the interrogator built this trap on purpose. Competition authorities use the same idea to break up price-fixing cartels; Lesson 23 shows how.

**Takeaway:** A choice can be best for each person and still leave everyone worse off. That gap between individual and collective incentives is the trap.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the other suspect.
- **Actions:** Stay silent or confess.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information: both know all the sentences. Neither sees the other’s choice.
- **Payoffs:** Minus the years in prison (shown in the table).
- **Simulated players (revealed after play):** The other suspect picks whichever option gives them a shorter sentence whatever you do.
- **Solution concept (revealed after play):** Dominant strategies: confessing is better whatever the other does.
- **Source:** adapted — The story is the classic Prisoner’s Dilemma (attributed to A. W. Tucker, 1950). The sentence lengths are illustrative textbook values, not canonical numbers.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 13 · Scenario B (Change an assumption) — "The flying wedge"
*Purpose (internal): Same trap, but now you set the rules: change the payoffs instead of the players.*

**Setup:** In the 1890s, college football teams discovered the flying wedge: players locked arms and charged in a V. It wins ground against a team that plays clean, but when both teams use it, both lose players to injury. You run the league. You can’t make teams play nicely, but you can fine every wedge play.

> **Sen:** Telling teams to play nicely never worked. Changing what each play pays did.

**The rules:**
- The table shows each team’s payoff per game before any fine (yours first).
- You set a fine from 0 to 4 points. A team that uses the wedge loses that many points.
- Each team then picks whichever play pays it more against each possible choice of the other.

*You (rows) vs Rival (columns); payoffs are (You, Rival).*

|  | Play clean | Use the wedge |
|---|---|---|
| **Play clean** | 3, 3 | 0, 4 |
| **Use the wedge** | 4, 0 | 2, 2 |

**Predict first:** What is the smallest fine that makes both teams play clean, whatever the other does?
- ❌ **Any fine at all, even 0.5** — At 0.5 the wedge still pays 3.5 against a clean team (more than 3) and 1.5 against a wedge team (more than 0). Nothing changes.
- 🟡 **Just over 1, so the wedge no longer beats clean play** — Above 1, clean play beats the wedge against a clean rival. But against a wedge rival the wedge still pays more until the fine passes 2. You get a stag hunt, not a solution.
- ✅ **More than 2: on this scale, 2.5** — Clean must beat the wedge in both columns: 3 > 4 − f needs f > 1, and 0 > 2 − f needs f > 2. The smallest such fine here is 2.5.
- ❌ **4: it must cancel everything the wedge gains** — The fine only has to tip both comparisons, not cancel every point the wedge earns. 2.5 already does it.
*Model answer (shown after play):* 2.5: anything above 2.

**What you decide in the game:**
1. Set the league’s fine for each wedge play — slider 0–4 points (step 0.5, starts at 0)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Fine 0: the wedge is still each team’s best move. Both keep using it.*
- Stats: What the fine creates: Still a dilemma · Each team gets: 2
- Against a clean team, the wedge now pays 4 − 0 = 4; clean pays 3.
- Against a wedge team, the wedge now pays 2 − 0 = 2; clean pays 0.
- The fine is too small to change either comparison. Both teams still use the wedge and now pay for it too.

**The reasoning (shown after play):**
- The fine doesn’t ask teams to be nicer. It changes what each play pays, and that changes the best reply. Clean play has to win both comparisons: against a clean rival (3 > 4 − f) and against a wedge rival (0 > 2 − f).
- A half-strength fine (above 1 but not above 2) fixes only the first comparison. Each team then wants to match the other: the dilemma becomes a stag hunt (Lesson 4).
- Real case: in 1905, after a season of deaths and injuries, the US president called college leaders to the White House to demand reform. New rules followed, and the body that became the NCAA. They changed the game, not the players.

**Takeaway:** When a dilemma traps everyone, change the payoffs. A rule works when it flips the best reply in every case, and once it works, nobody has to pay it.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Two teams, and you, the league, who set the rule.
- **Actions:** Each team: clean play or the wedge. You: a fine from 0 to 4 in steps of 0.5.
- **Timing:** You set the fine first; then the teams choose at the same time.
- **Information:** Both teams know the fine and the payoffs.
- **Payoffs:** Before the fine: both clean 3, 3; wedge against clean 4, 0; both wedge 2, 2. The fine is taken from each team that uses the wedge.
- **Simulated players (revealed after play):** Both teams play a dominant strategy when there is one. When the fine creates two stable outcomes, both are shown.
- **Solution concept (revealed after play):** Clean is dominant when 3 > 4 − f and 0 > 2 − f, so for f > 2. For 1 < f ≤ 2 the game is a stag hunt; for f ≤ 1 it stays a Prisoner’s Dilemma.
- **Source:** adapted — After the flying-wedge episode in early American college football, as told in D. McAdams, Game-Changer (2014), ch. 2. The payoffs are this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 14 · Scenario C (Transfer the reasoning) — "The community garden fund"
*Purpose (internal): Many players, one shared pot: the public-goods version of the trap.*

**Setup:** Five neighbours each get 10 tokens. Whatever goes into the garden fund is multiplied by 1.6 and the total is split equally among all five, whether or not they paid in. Tokens you keep are yours.

**The rules:**
- You choose 0–10 tokens. The four neighbours have already decided.
- Your tokens = (10 − your contribution) + (1.6 × all contributions) ÷ 5.
- Every neighbour gets the same share of the fund.

**Predict first:** Suppose all four neighbours give everything. What contribution maximises your own tokens?
- ✅ **0 tokens** — A token you give becomes 1.6 tokens shared five ways: 0.32 back to you. Whatever the others do, giving costs you 0.68 per token.
- ❌ **10 tokens — the fund multiplies everything** — The fund does multiply, but you only get a fifth of what your token creates. 1.6 ÷ 5 = 0.32 is less than the 1 token it cost.
- 🔵 **Some, to match their generosity** — Reciprocity is common in real groups and can be worth something to you — but it lies outside these token payoffs, which favour giving 0.
*Model answer (shown after play):* 0 — each token you give returns only 0.32 to you.

**What you decide in the game:**
1. How many tokens do you put in the fund? — slider 0–10 tokens (step 1, starts at 5)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The fund collected 21 tokens and paid out 6.72 to each neighbour.*
- Stats: Your tokens: 11.72 · Group total: 62.6 · If all gave 10: 16 each
- The neighbours gave 8, 5, 3, 0 (fixed amounts, now revealed). The neighbour who gave 0 ended with the most: 16.72.
- Giving 0 would have left you with 15.12: each of your 5 tokens cost you 0.68.
- The group as a whole gains 0.6 tokens for every token anyone contributes.

**The reasoning (shown after play):**
- With five people, each token you give creates 1.6 tokens of value, but only 0.32 of it comes back to you. Free-riding on others’ contributions is individually best, even though everyone giving 10 would make each person 16 instead of 10.
- The trap would disappear only if 1.6 ÷ 5 were above 1 — that is, if the multiplier were bigger than the number of people sharing the pot, so that a token returned more than it cost you.

**Takeaway:** In shared pots, each person bears the full cost of contributing but receives only a fraction of the benefit. Bigger groups make that fraction smaller.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and four neighbours (simulated).
- **Actions:** Tokens contributed, 0–10.
- **Timing:** Simultaneous, one shot.
- **Information:** You know the rule; neighbours’ contributions are hidden until you choose.
- **Payoffs:** (10 − own) + 0.32 × total contributed.
- **Simulated players (revealed after play):** The neighbours contribute 8, 5, 3 and 0 tokens (fixed, revealed afterwards).
- **Solution concept (revealed after play):** Dominant strategy: each token returns 0.32 to the giver, so 0 is best for each; the group does best when everyone gives 10.
- **Source:** adapted — A standard linear public-goods game as used in experimental economics (e.g. Isaac & Walker, 1988); the numbers are illustrative.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---



### Final screen · Completion

**Takeaway:** When each side has a dominant strategy, individually rational choices can still leave everyone worse off.

**Remember:**
- Ask: is one choice best no matter what the other side does?
- Compare the predicted outcome with what both would prefer.
- Lasting cooperation usually needs changed incentives, not just promises.

**Your path (built from what you did), e.g.:** "You predicted Rohan would cut because 'one choice pays him more whatever I do'. He chose to cut." · "You chose to maintain and earned 3." · "Strength: you reasoned from his payoffs against both of your choices — the core move of this lesson." · "You predicted the penalty threshold before testing it."

**Reflection:** Think of a place where everyone would be better off holding back — but each person gains by not holding back. What would have to change in the payoffs to make holding back the better choice?

**Up next:** Here, one move was best whatever Rohan did. Next, learn to spot moves like that — and rule out the ones nobody should make — in any payoff table.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---


### Concept review card
**Dominant strategies and the cooperation trap** — If one choice pays you more whatever the other side does, you will take it — even when both sides holding back would leave everyone better off. Changing the payoffs, not promises, is what moves people out of the trap.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Practice challenges (offered after the lesson: "Ready to try this idea somewhere new?")

#### The Discount War · level 1
*Concept: A choice that pays more whatever the other side does*

Two bakeries on the same street each choose, without talking, whether to discount this weekend. If both keep normal prices, each makes 6. If only one discounts, it makes 8 and the other makes 2. If both discount, each makes 4.

**What will each bakery most likely do?**
- ✅ **Both discount** — Discounting pays each bakery 2 more whatever the other does (8 instead of 6, or 4 instead of 2). So both discount and end up with 4 each — less than the 6 they would get by both holding back.
- ❌ **Both keep normal prices — that’s better for both** — 6 each does beat 4 each, but each bakery only controls its own price. From each seat, discounting pays more whichever choice the other makes, so holding back is fragile.
- ❌ **Each will copy what it expects the other to do** — Copying only makes sense if the best reply changes with the other’s choice. Here it doesn’t: discounting is better against a discounter and against a non-discounter alike.

**Takeaway:** Compare your payoffs against each of the other side’s choices, not against the outcome you would both prefer.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Shared Project · level 2
*Concept: Free-riding is the dominant choice when effort is shared*

Two classmates share one grade for a project. Working the weekend raises the shared grade, but costs the worker more than their share of the gain. In points: both work, 2 each; both coast, 0 each; if only one works, the worker gets −1 and the coaster 3.

**Your partner promises to work hard. If they only care about their own points, what will they do?**
- ✅ **Coast** — If you work, coasting gives them 3 instead of 2; if you coast, 0 instead of −1. Coasting pays them more either way, so the promise is fragile — unless something outside these points, like working together again, changes their incentives.
- 🔵 **Work, because they promised** — Trust, reputation or future projects together can make promises stick — but those are outside these numbers. On the points alone, coasting pays them more whatever you do.
- ❌ **Work, because both working beats both coasting** — Both working (2 each) is better for the pair than both coasting (0 each). But each person only chooses their own effort, and coasting scores more for them whichever choice you make.

**Takeaway:** A promise doesn’t change the payoffs. Ask what the other person gains from each choice — and what would have to change to make keeping the promise pay.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Changed Reward · level 3
*Concept: A reward flips the choice only if it outweighs the gain from free-riding*

Same project, same points: both work, 2 each; both coast, 0 each; a lone worker gets −1 and the coaster 3. Now the teacher adds a bonus of 2 points for anyone whose own contribution is logged.

**Does the bonus change what a self-interested partner does?**
- ✅ **Yes — working now pays more whatever you do** — Coasting used to win by 1 point either way (3 vs 2, and 0 vs −1). With the bonus, working gives 4 vs 3 if you work and 1 vs 0 if you coast — the bonus more than covers the gap.
- ❌ **No — coasting is still a free ride** — The free ride is still there, but compare the numbers: working now earns 4 instead of 3 if you work, and 1 instead of 0 if you coast. A bonus of 2 outweighs a 1-point gain from coasting.
- ❌ **Only if the bonus is bigger than the whole grade** — The bonus only has to beat the gap between working and coasting — 1 point here — not the whole grade. Anything above that gap flips the choice.

**Takeaway:** Find the gap that makes the unwanted choice attractive. A reward or penalty works only if it is bigger than that gap.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---
