# Lesson 17 · Winning the Auction

**Module 5: Information, Beliefs, and Strategic Choice** · **Concept:** Auction formats · **~8 min** · id `auctions`

> The rules decide how to bid — and winning can be bad news.

← [Lesson 16: Signals and Secrets](16-signaling.md) · [Index](../README.md) · [Lesson 18: Signals, Imitation and Market Quality](18-market-quality.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "How much should you bid?"
*Button: **Start***

**Kicker:** Lesson 17 **Title:** How much should you bid?
**Body:** Auctions look simple: highest bid wins. But the rules about what the winner pays change how you should bid.

> **Maya:** I always bid exactly what something is worth to me.
>
> **Meera:** Sometimes that’s perfect. Sometimes it guarantees you make nothing.

**Panel — The strategic question:** How do auction rules and the type of value change the best bid?

**In this lesson you will:**
- Shade bids in first-price auctions.
- Bid your value in second-price private-value auctions (and know the assumptions).
- Recognise and avoid the winner’s curse in common-value auctions.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Sealed bid, pay what you bid"
*Purpose (internal): Bid on a camera worth 60 to you, when the winner pays their own bid.*

**Setup:** A vintage camera is worth 60 to you. One rival bidder values it at a whole number from 0 to 100 (each equally likely) and bids half their value. Sealed bids: the highest wins and pays their own bid.

**The rules:**
- Bid any whole number 0–100.
- Highest bid wins; a tie is settled by a coin flip.
- The winner pays their own bid. Your profit = 60 − bid if you win.

**Predict first:** What bid maximises your expected profit?
- ✅ **About 30 — half my value** — Bidding b wins with chance about b/50 and earns 60 − b. The product peaks at 30: shade your bid, trading some chance of winning for a better price.
- ❌ **60 — my true value** — You’d win often but pay everything the camera is worth: zero profit.
- ❌ **About 10 — bargain hunting** — You’d rarely win: about 1 time in 5. Expected profit is far lower than at 30.
*Model answer (shown after play):* About 30 — half your value.

**What you decide in the game:**
1. Your sealed bid — slider 0–100 (step 1, starts at 45)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You won and paid 45.*
- Stats: Your profit: 15 · Expected for your bid: 13.44 · Best bid: 30
- The rival’s value was 63; it bid 31.5 (half its value).
- In a first-price auction you pay your own bid, so bidding your full value guarantees zero profit when you win.

**The reasoning (shown after play):**
- In a first-price auction, a higher bid buys a better chance of winning at a worse price. The best bid balances the two — below your value.
- How much to shade depends on the competition: with more bidders, you’d need to bid closer to your value.

**Takeaway:** When you pay what you bid, never bid your full value: shade by how much the competition allows.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and one rival.
- **Actions:** A sealed bid.
- **Timing:** Simultaneous, one shot.
- **Information:** Private values: you know yours (60); the rival’s is uniform 0–100.
- **Payoffs:** Winner: value − own bid. Loser: 0.
- **Simulated players (revealed after play):** The rival bids half its value (the equilibrium strategy for two bidders with uniform values).
- **Chance:** The rival’s value and any tie-breaking coin.
- **Ties:** Coin flip.
- **Solution concept (revealed after play):** Best reply: maximise (60 − b) × P(win) — bid 30.
- **Source:** canonical — First-price sealed-bid auction with independent private values (Vickrey, 1961).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Auction formats and values"
*Must try the lab to continue.*

> **Sen:** Pay-your-bid auctions reward shading. Second-price auctions make bidding your value weakly dominant — when values are private. When the value is common and uncertain, winning itself is bad news about your estimate.

**Interactive lab (param):** Try different bids for a camera worth 60 to you. Compare the two auction formats.

- Slider **Your bid**: 0–100, starts at 60
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Private vs common values:** A camera worth 60 to you is a private value. A jar of coins is worth the same to everyone; only the estimates differ.

**Panel (caution) — The winner’s curse:** The highest of many estimates is usually too high. Bid as if your estimate were the highest — because if you win, it probably was.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Sealed bid, pay the second price"
*Purpose (internal): One rule changes: the winner now pays the losing bid.*

**Setup:** Same camera, worth 60 to you. The rival’s value is again 0–100 at random, and now it bids its value. The highest bid wins — but pays the second-highest bid.

**The rules:**
- Bid any whole number 0–100.
- Highest bid wins (coin flip on a tie).
- The winner pays the other bid. Your profit = 60 − rival’s bid if you win.

**Predict first:** What should you bid?
- ✅ **Exactly 60** — Your bid only decides whether you win, never what you pay. Bidding 60 means you win exactly when the price is below 60 — the wins you want.
- ❌ **About 30 — shade like before** — Shading no longer lowers your price; it only makes you lose some auctions you’d have won at a profit.
- ❌ **Above 60, to be sure of winning** — The extra wins are exactly the ones where the price is above 60 — losses.
*Model answer (shown after play):* Exactly your value, 60.

**What you decide in the game:**
1. Your sealed bid — slider 0–100 (step 1, starts at 30)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The rival won with 63.*
- Stats: Your profit: 0 · Expected for your bid: 13.66 · Best bid: 60
- The rival’s value was 63; it bid 63 (its value).
- In a second-price auction your bid decides only whether you win; the price is set by the other bid.

**The reasoning (shown after play):**
- With a second price, bidding your value is weakly dominant: no other bid ever does better, whatever the rival does, and some do worse. You don’t need to model the rival at all.
- That result relies on private values, a single item, and no collusion, budget limits or resale. It doesn’t carry over to every auction — as the next scenario shows.

**Takeaway:** Rules change strategy: when you pay the second price, bid what the item is truly worth to you.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and one rival.
- **Actions:** A sealed bid.
- **Timing:** Simultaneous, one shot.
- **Information:** Independent private values.
- **Payoffs:** Winner: value − the other bid. Loser: 0.
- **Simulated players (revealed after play):** The rival bids its value.
- **Chance:** The rival’s value and any tie-breaking coin.
- **Ties:** Coin flip.
- **Solution concept (revealed after play):** Bidding your value (60) is weakly dominant: it maximises profit against every possible rival bid.
- **Source:** canonical — Second-price (Vickrey, 1961) auction with private values.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The coin jar"
*Purpose (internal): A common value: the jar is worth the same to everyone — and nobody knows exactly how much.*

**Setup:** A jar of coins is auctioned to five bidders. It’s worth the same to everyone, between 40 and 80. Each bidder (you included) gets a private estimate that can be off by up to 15 either way. Sealed bids; the highest wins and pays its bid. The four rivals bid their estimate minus 3.

**The rules:**
- The jar’s value is a whole number 40–80, equally likely.
- Each estimate = value + an error from −15 to +15, equally likely.
- Highest bid wins and pays its bid; profit = jar value − bid.
- Rivals bid their estimate − 3.

**Predict first:** If you bid your own estimate and win, are you likely to have overpaid?
- ✅ **Yes — I probably won because my estimate was too high** — Estimates are right on average, but the highest of five is not. Conditional on winning, a raw-estimate bid loses money on average.
- ❌ **No — my estimate is right on average** — True before you know you’ve won. Winning tells you that yours beat four others — so it was likely one of the high ones.
- ❌ **It’s pure luck either way** — Luck decides any single jar, but the bias is systematic: winners overpay on average.
*Model answer (shown after play):* Yes — winning is evidence your estimate was too high.

**What you decide in the game:**
1. Your estimate of the jar: 50. Your bid? — slider 0–100 (step 1, starts at 50)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *A rival won with 77. The jar held 65.*
- Stats: Your profit: 0 · Winner’s profit: -12 · Avg profit, winning at your estimate: -9.6
- Estimates (you first): 50, 66, 80, 80, 58. Rival bids: 63, 77, 77, 55.
- The winning bid usually comes from the most over-optimistic estimate.

**The reasoning (shown after play):**
- With a common value, winning is informative: it means others estimated lower. Bidding as though your estimate were the truth ignores that — and leads to overpaying when you win.
- The fix is to bid what the jar would be worth given that you win — well below your raw estimate. This is why the second-price “bid your value” rule from scenario B doesn’t carry over unchanged.

**Takeaway:** When everyone values the prize the same but estimates it differently, ask what winning would tell you — and bid as if you’d already learned it.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and four rivals.
- **Actions:** A sealed bid.
- **Timing:** Simultaneous, one shot.
- **Information:** Common value with private, noisy estimates.
- **Payoffs:** Winner: true value − bid.
- **Simulated players (revealed after play):** Rivals bid estimate − 3.
- **Chance:** The jar’s value and every estimate error.
- **Ties:** Coin flip.
- **Solution concept (revealed after play):** Winning means your estimate was probably among the highest, so it was probably too high (the winner’s curse). Bidding your raw estimate loses money on average when you win.
- **Source:** adapted — After the classroom coin-jar auctions of Bazerman & Samuelson (1983).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** Oil companies bid for drilling rights. Each has its own survey estimate of the oil in the ground. One company wins by a wide margin. What should it suspect?
- ✅ **Its estimate was probably too optimistic** — The oil is worth the same to everyone. Winning by a lot means everyone else estimated less.
- 🟡 **Its survey was better than the others’** — Possible — but the default inference from winning a common-value auction is over-optimism.
- ❌ **It got a bargain** — Winning by a wide margin is a warning sign, not evidence of a bargain.

**Where the comparison holds:** A common value with noisy estimates, like the coin jar.
**Where it differs:** Firms can share surveys, form consortia or bid in rounds, which changes the information.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Bid according to the rules and the kind of value: shade in first-price, bid your value in second-price private auctions, and correct for the winner’s curse when values are common.

**Remember:**
- First-price: shade below your value.
- Second-price, private values: bid your value.
- Common values: winning tells you your estimate was high.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Have you ever “won” something and then wondered why nobody else wanted it as much?

**Up next:** Next: what happens to whole markets when signals and quality get mixed up.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

