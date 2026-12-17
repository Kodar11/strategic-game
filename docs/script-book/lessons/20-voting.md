# Lesson 20 · The Politics of Voting

**Module 6: Collective Power, Conflict, and Transfer** · **Concept:** Strategic voting · **~8 min** · id `voting`

> The rules and the order of votes can decide the winner.

← [Lesson 19: Coalitions and Power](19-coalitions.md) · [Index](../README.md) · [Lesson 21: Brinkmanship and Escalation](21-brinkmanship.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "The rules pick the winner"
*Button: **Start***

**Kicker:** Lesson 20 **Title:** The rules pick the winner
**Body:** Same voters, same preferences — different voting rules or a different order of votes can produce a different result.

> **Arjun:** If I vote for my favourite, I might help my least favourite win.
>
> **Sen:** Then your vote and your preference can come apart.

**Panel — The strategic question:** How do voting rules, agendas and coalitions shape collective decisions?

**In this lesson you will:**
- Tell sincere from strategic voting.
- See how agenda control can decide outcomes when majorities cycle.
- Build a majority under explicit rules.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "The last ballot"
*Purpose (internal): Under plurality rule, voting for your favourite can help your least favourite win.*

**Setup:** Ten people vote for club president by plurality (most votes wins). The other nine have already voted: X 4, Y 4, Z 1. You cast the last vote. Your ranking: Z (worth 10 to you), then Y (6), then X (0).

**The rules:**
- Plurality: the candidate with the most votes wins.
- A tie is settled by a fair random draw among the tied candidates.
- The other nine votes are fixed and known to you.

**Predict first:** Which vote gives you the best expected result?
- ✅ **Y, my second choice** — Z can’t win. Voting Y breaks the 4–4 tie in Y’s favour: 6 for sure, instead of a 50% chance of X.
- ❌ **Z — always vote for your favourite** — With 2 votes Z can’t win; your vote then leaves X and Y tied at 4, and a draw gives X half the time.
- ❌ **X** — That hands the win to your least favourite.
*Model answer (shown after play):* Y: it wins outright (6) instead of a coin flip between X and Y (3).

**What you decide in the game:**
1. Who do you vote for? — options: **Z (my favourite)** / **Y** / **X**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Y wins after a draw between X and Y.*
- Stats: Your utility: 6 · Expected for your vote: 3
- Final tally: X 4, Y 4, Z 2.
- Expected utility by vote: Z 3, Y 6, X 0.

**The reasoning (shown after play):**
- A sincere vote names your favourite; a strategic vote picks the ballot that produces your best achievable result. Under plurality rule they can differ whenever your favourite can’t win.
- Other rules (runoffs, ranked ballots) change these incentives — but no reasonable rule removes strategic voting entirely (the Gibbard–Satterthwaite theorem).

**Takeaway:** Ask what your vote changes, not just who you like most.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (the deciding voter); the other votes are fixed.
- **Actions:** Vote X, Y or Z.
- **Timing:** Your vote is last; the others are known.
- **Information:** Complete information about the tally.
- **Payoffs:** Your utility for the winner: Z 10, Y 6, X 0 (expected, if a draw).
- **Chance:** Fair draw among tied leaders.
- **Ties:** Random draw.
- **Solution concept (revealed after play):** Sincere vote (Z): X–Y tie, expected 3. Strategic vote (Y): Y wins, 6.
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Strategic voting and agenda setting"
*Must try the lab to continue.*

> **Sen:** When majorities cycle — A beats B, B beats C, C beats A — no option beats all others, and whoever sets the order of votes can steer the result.

**Interactive lab (reveal):** Guess the winner of each head-to-head vote between the three proposals, then reveal it.

- **A vs B** — guess: which wins by majority? (A / B; answer A) → revealed: A wins 2–1.
- **B vs C** — guess: which wins by majority? (B / C; answer B) → revealed: B wins 2–1.
- **C vs A** — guess: which wins by majority? (C / A; answer C) → revealed: C wins 2–1.

**Panel (insight) — A majority outcome isn’t inevitable:** Each agenda produced a different winner from the same three voters. The procedure did the deciding.

**Panel (info) — Sophisticated voters push back:** Voters who look ahead can partly undo agenda tricks — but no reasonable voting rule removes strategic voting entirely.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Setting the agenda"
*Purpose (internal): Same voters, same preferences — but you control the order of the votes.*

**Setup:** You chair a three-member committee choosing between proposals A, B and C by pairwise majority votes: two proposals are voted on first, and the winner then faces the third. Members vote sincerely at each stage. You prefer A.

**The rules:**
- Member 1 (you): A > B > C. Member 2: B > C > A. Member 3: C > A > B.
- You choose which two proposals go first.
- Each vote is by simple majority; members vote for the option they prefer at each stage.


| Member | 1st | 2nd | 3rd |
|---|---|---|---|
| You | A | B | C |
| Member 2 | B | C | A |
| Member 3 | C | A | B |

**Predict first:** Which agenda gets A passed if members vote sincerely?
- ✅ **B vs C first, then the winner against A** — B beats C (members 1 and 2), then A beats B (members 1 and 3). Keep A out of the first round so it only faces the opponent it beats.
- ❌ **A vs B first, then the winner against C** — A beats B, but then C beats A (members 2 and 3).
- ❌ **A vs C first, then the winner against B** — C beats A in the first round.
*Model answer (shown after play):* B vs C first; then the winner (B) loses to A.

**What you decide in the game:**
1. Which pair goes to a vote first? — options: **A vs B, then the winner vs C** / **B vs C, then the winner vs A** / **A vs C, then the winner vs B**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *C is adopted.*
- Stats: Outcome: C
- Sincere outcomes by agenda: A vs B first → C; B vs C first → A; A vs C first → B.
- If members voted strategically (anticipating the second round), this agenda would produce B — agenda power is weaker against sophisticated voters.

**The reasoning (shown after play):**
- When majority preferences cycle, there is no proposal that beats all others, and whoever sets the order of votes can steer the outcome. A majority outcome is not the same as an inevitable one.
- Sophisticated voters can partly undo agenda tricks by looking ahead — under the agenda you chose, they would end up with C instead.

**Takeaway:** When no option beats every other, the procedure — and whoever controls it — decides.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Three committee members; you also set the agenda.
- **Actions:** You: the agenda. Members: votes at each stage.
- **Timing:** Two sequential pairwise votes (amendment procedure).
- **Information:** Complete information about preferences.
- **Payoffs:** Each member’s ranking of the final outcome.
- **Simulated players (revealed after play):** All members vote sincerely (a stated assumption).
- **Solution concept (revealed after play):** Majorities cycle (A beats B, B beats C, C beats A), so the agenda decides: B vs C first, then A, makes A win.
- **Source:** canonical — Condorcet’s paradox and agenda control (cf. McKelvey, 1976).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "Building a majority"
*Purpose (internal): Transfer: craft a proposal that enough people prefer to the status quo.*

**Setup:** A five-member council votes yes or no on one spending package; it needs 3 yes votes, otherwise nothing changes. You propose the package. Each member votes yes only if the package is better for them than no change.

**The rules:**
- You choose one of five packages.
- Each member votes yes if their utility is above 0 (no change = 0); a tie at 0 is a no.
- 3 or more yes votes passes the package.

*Utility of each package vs no change*

|  | Park only | Park + library | Road only | Road + library | Everything + a tax rise |
|---|---|---|---|---|---|
| You | 5 | 3 | -1 | -2 | 1 |
| Member 2 | -2 | 2 | 1 | 3 | -1 |
| Member 3 | -1 | 1 | 4 | 2 | -3 |
| Member 4 | 1 | -1 | -2 | 1 | 2 |
| Member 5 | -3 | 2 | -1 | -1 | 1 |

**Predict first:** Which package is your best one that can pass?
- ✅ **Park + library** — Park only is worth 5 to you but gets 2 votes. Park + library gets 4 votes and is still worth 3 to you — your best passing option.
- ❌ **Park only — my favourite** — Only you and member 4 gain from it: 2 votes, so it fails and you get 0.
- 🟡 **Everything + a tax rise** — It passes (3 votes), but it’s worth only 1 to you. Park + library passes too and is worth 3.
*Model answer (shown after play):* Park + library: 4 yes votes, worth 3 to you.

**What you decide in the game:**
1. Which package do you propose? — options: **Park only** / **Park + library** / **Road only** / **Road + library** / **Everything + a tax rise**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Park only fails with 2 votes. Nothing changes.*
- Stats: Yes votes: 2/5 · Your utility: 0
- Park only: 2 votes · Park + library: 4 votes · Road only: 2 votes · Road + library: 3 votes · Everything + a tax rise: 3 votes

**The reasoning (shown after play):**
- A proposal needs a coalition of supporters, each of whom must prefer it to the alternative on the table. Adding something others value (the library) can buy their votes at a small cost to you.
- Unlike Lesson 19, nobody negotiates side payments here: the vote is over packages, and the procedure (yes/no against the status quo) shapes what can pass.

**Takeaway:** To pass a proposal, design it so that a majority prefers it to the default — then keep as much of your own goal as that allows.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and four other council members.
- **Actions:** You: a package. Members: yes or no.
- **Timing:** Proposal, then a simultaneous vote.
- **Information:** Complete information about utilities (in the table).
- **Payoffs:** Utility of the package if it passes, 0 otherwise.
- **Simulated players (revealed after play):** Members vote sincerely: yes iff utility > 0.
- **Ties:** Indifferent members vote no.
- **Solution concept (revealed after play):** Your favourite (park only) gets 2 votes. Your best package that passes is park + library (4 votes, utility 3).
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A club picks its next trip — beach, mountains or a city break — by two pairwise votes, and the organiser, who loves the city, sets the order. If members vote sincerely and majorities cycle, which order favours the city?
- ✅ **Hold the city back for the final vote against the option it beats** — With cyclic majorities, the option kept to the end and pitted against the one it beats wins.
- ❌ **Put the city in the first vote to build momentum** — Entering early means the city must beat two options in a row — which a cycle rules out.
- ❌ **Order doesn’t matter — the majority decides** — With cyclic majorities, order is exactly what decides.

**Where the comparison holds:** Pairwise votes with a chair choosing the order, as in the committee.
**Where it differs:** Members may vote strategically or demand a different procedure.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Ask what your vote changes, check whether majorities cycle, and watch who controls the procedure.

**Remember:**
- Sincere and strategic votes can differ.
- Cyclic majorities give agenda setters power.
- A proposal passes only if a majority prefers it to the default.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** In a group decision you were part of, who decided the order of choices — and did it matter?

**Up next:** Next: standoffs where each side raises the risk on purpose.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

