# Lesson 6 · Competing for Advantage

**Module 2: Coordination, Competition, and Unpredictability** · **Concept:** Cournot & Bertrand · **~8 min** · id `market-competition`

> Quantities, prices and positions — every move changes your rival’s best reply.

← [Lesson 5: The Predictability Trap](05-predictability-trap.md) · [Index](../README.md) · [Lesson 7: Rules of Evolution](07-evolution.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Change the game → Completion.*

### Screen 1 · Intro — "Every move changes your rival’s best move"
*Button: **Start***

**Kicker:** Lesson 6 **Title:** Every move changes your rival’s best move
**Body:** In a market with few sellers, how much you make and what you charge change the price and the sales your rival faces.

> **Rohan:** You make more, the price drops for both of us. You cut prices, I lose customers.
>
> **Meera:** So the real question is how each of you responds to the other.

**Panel — The strategic question:** How should you compete when your rival’s best response depends on your move?

**In this lesson you will:**
- Find best replies in quantity (Cournot) competition.
- See why identical-product price (Bertrand) competition is so fierce — and when it isn’t.
- Apply best-reply reasoning to positioning.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "How much to produce?"
*Purpose (internal): Your output moves the market price for both of you.*

**Setup:** You and Rohan are the only two producers of a component. You each decide how many units to make this month. The more you both make, the lower the price: price = 12 − total units. Production is free.

> **Rohan:** I’m making 4 units this month. Do what you like.

**The rules:**
- Price = 12 − (your units + Rohan’s units), never below 0.
- Your profit = your units × price.
- Rohan makes 4 units (he told you).

**Predict first:** If Rohan makes 4 units, how many maximise your profit?
- ✅ **4 units** — Your profit is q × (8 − q), which peaks at q = 4: 16. Producing more drops the price faster than it adds sales.
- 🟡 **3 units — keep the price high** — 3 units is your share of the output that would maximise your joint profit. Against Rohan’s 4, though, it earns only 15.
- ❌ **8 units — flood the market** — With 12 units in total, the price is 0. Extra output pushes the price down for every unit you sell.
- ❌ **6 units** — 6 × (12 − 10) = 12, less than 16 at 4 units.
*Model answer (shown after play):* 4 units: (12 − 4)/2.

**What you decide in the game:**
1. How many units do you make? — slider 0–12 units (step 1, starts at 6)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Total output 10, so the price is 2.*
- Stats: Your profit: 12 · Rohan’s profit: 8 · Price: 2
- Your best reply to 4 was 4 units (profit 16). Your 6 earned 12.
- At 4 each, each firm’s output is a best reply to the other’s — the Cournot equilibrium. Making 3 each would earn 18 each, but each would then want to raise output.

**The reasoning (shown after play):**
- With price 12 − total, your best output is half of what’s left after your rival: (12 − rival)/2. If both reason this way, the only consistent point is 4 each — the Cournot–Nash equilibrium.
- Like the Prisoner’s Dilemma, both would earn more by restraining (3 each, 18 profit), but against restrained output each firm’s best reply is to produce more.

**Takeaway:** In quantity competition, your rival’s output shrinks the market left for you. Best replies — not totals — decide what’s stable.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and Rohan.
- **Actions:** Units produced, 0–12.
- **Timing:** Simultaneous quantity choice (Cournot).
- **Information:** Complete information; Rohan has announced 4 units.
- **Payoffs:** Profit = q × (12 − Q), zero cost.
- **Simulated players (revealed after play):** Rohan produces 4 units — his Cournot equilibrium quantity.
- **Solution concept (revealed after play):** Best response q = (12 − q_rival)/2; Cournot–Nash equilibrium 4 each.
- **Source:** canonical — Cournot (1838) duopoly with linear demand.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Quantity competition, price competition and positioning"
*Must try the lab to continue.*

> **Sen:** When firms choose quantities, each one’s best output falls as its rival produces more — and the market settles where both outputs are best replies to each other.

**Interactive lab (param):** Move the rival’s output and watch your best reply move the other way.

- Slider **Rival’s units**: 0–12, starts at 2
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Cournot equilibrium:** With price 12 − total, your best output is (12 − rival’s) ÷ 2. Both at 4 is the only point where each output is a best reply.

**Panel (info) — Prices behave differently:** With identical products, the cheaper firm takes the whole market, which drives prices down close to cost. Differentiation — loyalty, location, brand — softens that.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "The price war"
*Purpose (internal): Compete on price instead of quantity, with identical products.*

**Setup:** You and a rival sell the same product to 120 customers, who all buy from whoever is cheaper (splitting evenly on a tie). Each unit costs you $2. Prices are in whole dollars, $2 to $8.

**The rules:**
- Cheaper firm sells to all 120; equal prices split 60/60.
- Profit = customers × (price − $2).
- The rival has set its price; you’ll see it after you choose.

**Predict first:** With whole-dollar prices and a $2 cost, which prices can both firms charge in equilibrium?
- ✅ **$2 to $4 — close to cost** — At a matching price p, undercutting by $1 wins all 120 customers at p − 1. That beats sharing at p whenever p − 3 > (p − 2) ÷ 2, i.e. above $4. At $4 the two are equal, so nobody gains by undercutting.
- ❌ **$8 — the most customers will pay** — At $8 each, cutting to $7 wins all 120 customers: 600 instead of 360. It isn’t stable.
- ❌ **$5 — a fair middle** — At $5 each, a $4 price takes the whole market (240 vs 180).
*Model answer (shown after play):* $2, $3 or $4 — close to cost.

**What you decide in the game:**
1. What price do you set? — options: **$2** / **$3** / **$4** / **$5** / **$6** / **$7** / **$8**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You charged $2; the rival charged $3.*
- Stats: Your profit: $0 · Rival’s profit: $0
- The rival’s price (now revealed): $3, one step above cost.
- Your best reply to $3 was $3 (profit $60).
- If 40 customers were loyal to each firm (only 40 shopping on price), pricing $8 to your loyal customers would earn 40 × $6 = $240 — far more than $60 at $3. Product differentiation breaks the price-war logic.

**The reasoning (shown after play):**
- With identical products, whoever is cheaper takes everything, so any price well above cost invites undercutting. On a whole-dollar grid the undercutting stops by $4; with finer price steps it would be pushed all the way to cost.
- That result needs identical products, no capacity limits and customers who all compare prices. Loyalty, location or brand make products different, and prices can then stay well above cost.

**Takeaway:** Price competition between identical products is brutal; the escape is to stop being identical.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the rival.
- **Actions:** Price $2–$8 in whole dollars.
- **Timing:** Simultaneous price choice (Bertrand).
- **Information:** Complete information; identical products, no capacity limits.
- **Payoffs:** Customers served × (price − 2).
- **Simulated players (revealed after play):** The rival prices at $3 (one step above cost).
- **Solution concept (revealed after play):** Pure symmetric equilibria on this grid: both at $2, $3 or $4 (undercutting a matching price p by $1 pays only if p > 4). With finer price steps, prices are pushed to cost.
- **Source:** adapted — Bertrand (1883) price competition on a discrete grid.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "Choosing a platform"
*Purpose (internal): Competition on position: voters, not customers, and an opponent who has already committed.*

**Setup:** An election with 81 voters spread along a 0–10 scale (more of them near the right-centre). Your opponent has announced a platform at 4. Each voter backs the nearer candidate; voters exactly halfway split.

**The rules:**
- Voters per position 0…10: 2, 3, 5, 8, 10, 12, 14, 12, 8, 4, 3.
- Each voter votes for the nearer candidate; equidistant voters split evenly.
- More than 40.5 votes wins. Your opponent stays at 4.

*Voters at each position*

| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 3 | 5 | 8 | 10 | 12 | 14 | 12 | 8 | 4 | 3 |

**Predict first:** Where should you stand against an opponent at 4?
- ✅ **At 5 — right beside them, on the crowded side** — At 5 you win every voter from 5 upwards: 53 of 81. Moving further right only gives voters in between to your opponent.
- 🟡 **At 6 — the median voter** — 6 wins too (47), and it’s where both candidates end up if both can move. But against a fixed 4, standing closer captures more.
- ❌ **At 4 — copy them** — Copying splits the vote 40.5–40.5. Moving one step right takes all the voters on that side.
- ❌ **At 8 — offer a clear alternative** — Voters at 5 are now closer to 4 and those at 6 split, so you’d win only 34.
*Model answer (shown after play):* At 5, just beside them on the side with more voters (53 votes).

**What you decide in the game:**
1. Where do you position your platform? — slider 0–10 (step 1, starts at 7)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You win with 41 of 81 votes.*
- Stats: Your votes: 41 · Opponent’s votes: 40 · Median voter at: 6
- Your best reply to 4 was 5 (53 votes).
- If neither platform were fixed, each candidate’s best reply would push towards the median voter at 6, where neither can gain by moving.

**The reasoning (shown after play):**
- Against a fixed opponent, the best position is right beside them on the side with more voters: you keep that whole side. That is a best reply, not an equilibrium.
- If both could move, any gap would be closed and the candidates would converge on the median voter. Competition in position works like competition in price: each move changes the other’s best reply.

**Takeaway:** Where you should stand depends on where your rival stands and where the crowd is — and both sides know it.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the opponent.
- **Actions:** Position 0–10.
- **Timing:** The opponent has committed to 4; you choose.
- **Information:** Complete information about voters.
- **Payoffs:** Votes received (out of 81).
- **Simulated players (revealed after play):** Fixed at position 4.
- **Solution concept (revealed after play):** Best response to 4 is 5 (53 votes). With both free to move, both converge on the median voter (6).
- **Source:** adapted — Hotelling–Downs spatial competition with a stated voter distribution.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** Two bus companies run the same route. One plans to add more buses. What should it expect?
- ✅ **Its rival will likely run fewer buses or cut fares in response, and fares overall will fall** — More capacity lowers the price both can charge; the rival’s best reply adjusts to it.
- ❌ **Its rival will carry on exactly as before** — The rival’s best reply depends on how much capacity is on the route.
- ❌ **Its profits will rise in proportion to the extra buses** — Extra capacity pushes fares down for every bus, including the existing ones.

**Where the comparison holds:** Capacity choices work like quantities: more supply lowers the price for everyone.
**Where it differs:** Real routes have timetables, loyal passengers and regulation — differences that soften competition.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Change the game — "Escaping the price war"
**Body:** Two firms are stuck undercutting each other, as in the price war. Both would earn more at higher prices, but each fears being undercut.

**Question:** Which change ends the price war, and who gains from it?
- ❌ **Each firm spends more on advertising** — An advertising race is a second dilemma, not a way out: each firm spends to keep up with the other, and both end up poorer.
- ✅ **The two firms merge into one** — One firm has no rival to undercut, so the dilemma disappears and prices rise. The firms gain; customers pay more. That is why competition regulators review mergers.
- 🟡 **Each firm waits for the other to raise prices first** — A truce can hold when moves are visible and repeated (Lesson 13). In a one-off game, the first firm to raise prices just loses its customers.

**In the real world:** In 1899 the four biggest US barbed-wire makers, trapped in a price war, merged into one company. And when cigarette adverts were banned from US television in 1971, tobacco firms were spared a costly advertising race: a rule meant to hurt them helped them.
**What could go wrong:** A change that frees the players can hurt everyone else: merged firms, and rivals who stop competing, charge customers more.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Completion

**Takeaway:** In a market of few rivals, plan your move around their best reply to it — and look for ways not to be identical.

**Remember:**
- Cournot: more output from your rival means less from you.
- Bertrand with identical products drives prices towards cost.
- Position just beside a fixed rival on the crowded side — or at the median if both can move.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Which businesses near you compete mostly on price, and which avoid it by being different?

**Up next:** Next: what happens when nobody chooses — strategies simply spread or die out.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

