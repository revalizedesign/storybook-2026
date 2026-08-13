# UX Golf — AI Seller

**Lower is better.** Every screen gets a score: the number of distinct attention-seeking affordances a user must triage before they can act. The AI Seller experience currently averages **29.7** and peaks at **53**.

Raw counts are only meaningful against a par, and par is not universal — a CPQ screen is not an Instagram screen. Section 1 counts; Section 3 sets par by domain, user, and era, and converts to a 0–100 index. Read them together. The provisional par of 12 used below is a general-software yardstick; the domain-adjusted par for this product is **22**, and the picture changes accordingly.

Source: 36 screenshots, `~/Desktop/Revalize/Screenshot 2026-07-27 at 11.22.18 AM.png` → `11.33.06 AM.png` (demo recording of `intelligence-home-v5.html`).

## Method

An **attention-seeking affordance** is any element that competes for the eye and carries one of three meanings:

- **Status** — tells you a state: chips, badges, pills, banners, counts, confidence markers, coverage cells, section labels, disabled-tab indicators.
- **Approval** — asks you to accept, reject, or resolve: Confirm proposal, Adjust, Resolve, Select, Mark as preferred, Commit.
- **Action** — offers a move: buttons, links, tabs, dropzones, suggestion chips, open-detail affordances.

Counted as **instances**, not types — thirteen `Trust` chips are thirteen things the eye must dismiss, even though they're one component. Persistent app chrome is excluded (sidebar nav, browser UI, Zoom controls). Counts are read off 1500px captures; treat ±2 as noise. The ranking is what matters, not the decimal.

## Section 1 — Score per screen and state

| # | Screen / state | Status | Approval | Action | **Total** |
|---|---|---:|---:|---:|---:|
| 1 | Intelligence Home — knowledge setup needed | 7 | 0 | 8 | **15** |
| 2 | AI Seller launcher — Direct | 6 | 0 | 8 | **14** |
| 3 | Direct session — empty, extracting 0 of 13 | 9 | 0 | 5 | **14** |
| 4 | Direct session — document received | 10 | 0 | 5 | **15** |
| 5 | Direct requirements — streaming 6 of 13 | 23 | 1 | 5 | **29** |
| 6 | Direct requirements — 13 of 13, blocked, "2 items need you" | 39 | 4 | 5 | **48** |
| 7 | Direct requirements — 1 item needs you, REQ-06 confirmed | 39 | 5 | 4 | **48** |
| 8 | Direct requirements — resolved + assumptions ledger | 39 | 2 | 5 | **46** |
| 9 | Direct requirements — generating options | 39 | 0 | 5 | **44** |
| 10 | Direct options — three cards | 22 | 3 | 10 | **35** |
| 11 | Direct options — compare side-by-side + coverage matrix | 47 | 0 | 6 | **53** |
| 12 | Direct option detail — configuration + traced coverage | 23 | 0 | 6 | **29** |
| 13 | Direct options — 2 selected, review commit bar | 25 | 3 | 10 | **38** |
| 14 | Direct options — regenerate modal | 25 | 0 | 8 | **33** |
| 15 | Direct commit summary | 13 | 1 | 5 | **19** |
| 16 | Direct quote — Q-26-04471 | 11 | 0 | 5 | **16** |
| 17 | AI Seller launcher — Dealer | 6 | 0 | 8 | **14** |
| 18 | Dealer session — paste sources | 9 | 0 | 6 | **15** |
| 19 | Dealer merged set — 3 of 10, conflict surfaced | 19 | 1 | 6 | **26** |
| 20 | Dealer — conflict resolution modal | 35 | 3 | 7 | **45** |
| 21 | Dealer merged set — 10 of 10, clarifications resolved | 37 | 0 | 6 | **43** |
| 22 | Dealer options — three cards, dealer voice | 24 | 3 | 13 | **40** |
| 23 | Dealer commit summary — commit disabled, late change | 19 | 1 | 5 | **25** |
| 24 | AI Seller launcher — Self-service | 6 | 0 | 8 | **14** |
| 25 | Self-service — guided intake questions | 9 | 0 | 7 | **16** |
| 26 | Self-service requirements — 5 of 7 streaming | 20 | 2 | 4 | **26** |
| 27 | Self-service requirements — 7 of 7, 1 item needs you | 30 | 4 | 4 | **38** |
| 28 | Self-service requirements — resolved + pinned rep items | 32 | 0 | 5 | **37** |
| 29 | Self-service option detail — KAS-50VS | 17 | 1 | 5 | **23** |
| 30 | Self-service options — three cards, preferred set | 22 | 3 | 9 | **34** |
| 31 | Self-service hand-off — permalink + Phase 3 preview | 21 | 0 | 7 | **28** |

**31 unique screens/states · 920 total · mean 29.7 · median 29 · range 14–53**

### Where the load actually is

- **Status is 74% of the total** (683 of 920). This is not an action-overload problem. The product is over-narrating its own state.
- **The requirements table is the whole game.** Screens 6–9 and 21 all score 43–48, and they're the same screen in four states. The table renders a confidence chip and 1–2 source chips on *every* row regardless of whether the row needs anything — 13 rows × ~2.3 chips = ~30 affordances before a single decision is offered.
- **The peak (53) is the coverage matrix**: 39 chips to communicate 3 exceptions.
- **The two best screens are the two that end something.** Commit summary (19) and Quote (16) each have exactly one primary action and no per-row chips. They prove the system can be quiet.
- **Duplication is systemic.** "2 items need you" appears simultaneously as a header pill, a red banner, and a rail status ("paused for your review") — one fact, three affordances. Channel identity appears three times per screen (`DIRECT` badge, "Direct surface" label, session-card tag).
- **Screen 7 shows a genuine defect**: the REQ-06 proposal card renders twice in the rail, with two live `Confirm proposal` / `Adjust` pairs for the same decision.

## Section 2 — Recommendations

### Top 3

**1. Cut the confidence vocabulary from four to two, and render nothing when there's nothing to say.**
`Trust` / `Scan` / `Confirm` / `Your call` is four words for one axis, printed on every row. But ~80% of rows are `Trust` — a chip that means "no action, carry on." Silence already means that. Render a chip only for `Confirm` and `Your call`; leave `Trust` and `Scan` rows blank, with the distinction available on hover or in the audit trail.
*Removes ~10 affordances from every requirements screen, and eliminates the 4-chip legend outright — that legend exists only because the vocabulary is too large to hold in memory.* **Screens 6–9, 21, 26–28: −14 each.**

**2. Make the rail a queue of one, not a log of everything.**
Right now resolved proposals, stale CTAs, and new decisions coexist — screen 7 has two identical REQ-06 approval cards live at once, and screen 8 still shows REQ-13's buttons after resolution. Show exactly one open decision at a time; collapse resolved ones to a single ledger line. And stop rendering the same decision twice: the table's `Resolve` button and the rail's `Confirm proposal` card are one decision in two places — pick the rail, and make the table row merely highlight.
*This is the single highest-trust change: a queue that empties is legible, a log that grows is not.* **Screens 6–9, 20, 27: −4 to −6 each, plus the duplicate-card defect.**

**3. Demote source chips to one provenance affordance per row.**
Every requirement carries 1–2 blue source chips (`R5`, `RFQ note`, `Email`, `Site notes`, `Intake Q2`) — ~15 per screen of pure traceability. Provenance is an audit-time need, not a scan-time need. Replace with a single quiet marker per row (a count, or the requirement ID itself becoming the affordance) that expands to the excerpts.
*The "every requirement traced to a source" promise is fully preserved — it just stops shouting.* **Screens 5–9, 19, 21, 26–28: −8 to −14 each.**

Applying these three brings the requirements screens from 43–48 to roughly **18–22**, and the mean from 29.7 to about **19**.

### Additional moves, roughly by value

4. **Collapse the coverage matrix to exceptions only.** 39 chips exist to say "3 things differ." Render one line per option ("Option A — all 13 met") and list only the deviations. Honors the "never hidden, never averaged, never softened" rule while removing ~36 affordances. **Screen 11: 53 → ~20.**

5. **Pick one place to say "N items need you."** Header pill, red banner, and rail status are the same sentence three times. Keep the banner — it sits adjacent to the work. **−2 on every blocked screen.**

6. **Turn card coverage chips into a sentence.** `11 Met` `1 Quote-stage` `1 Addressed` as three chips reads as three interactive things; it isn't. Set it as one line of text. **Options screens: −8 to −11 each.**

7. **Say the channel once.** `DIRECT` badge + "Direct surface" label + session-card tag is three renderings of one fact. Keep the header badge.

8. **Replace disabled tabs with a progress indicator.** Options/Commit/Quote greyed-out is a persistent three-item status display disguised as navigation. One "Step 1 of 4" line does the same work.

9. **Dim the regenerate modal's background properly.** Screen 14 leaves the full options grid legible behind the dialog, so the modal competes with 25 affordances it was meant to suppress. Same issue, worse, on screen 20 — a conflict dialog floating over a fully-lit 10-row table.

10. **When commit is blocked, the blocker is the only primary.** Screen 23 shows a disabled `Commit to Configure One Cloud` alongside an enabled, blue `Open Option A · Dock 4` in the rail. Two primaries, one of them dead. Promote the blocker; grey everything else.

11. **Move the Phase 3 preview out of the live surface.** Screen 31's "PREVIEW — NOT YET AVAILABLE" block occupies the bottom half of the hand-off with content the user cannot use. Collapse to a one-line disclosure.

12. **Use the commit summary as the template for every terminal state.** It scores 19 with grouped sections, plain-text content, one button, and no per-row chips. Everything upstream should aspire to feel like it.

13. **Adopt par as a working constraint.** Score each new screen before it ships, against the domain-adjusted par in Section 3 rather than a flat number.

## Section 3 — UX scoring benchmark

Raw affordance counts don't travel. A score of 30 is disastrous for a checkout page and unremarkable for a PLM configurator. To compare across products, releases, or competitors, normalize the count against a par that accounts for three things: how complex the domain genuinely is, who the user is, and what era's expectations the product is judged by.

### The index

**UGI (UX Golf Index) = 100 − 60 × (S / P − 1)**, clamped to 0–100.

Where `S` is the screen's affordance count and `P` is adjusted par. At par, a screen scores 100. At 1.5× par, 70. At 2× par, 40. At 2.5× par, 10.

**P = base par × user modifier × era modifier**

### Base par by domain density

| Class | Domain | Examples | Base par |
|---|---|---|---:|
| **D1** | Consumer transactional | Retail checkout, ride-hail, streaming | 8 |
| **D2** | Productivity / prosumer SaaS | Notion, Linear, Slack, project tools | 12 |
| **D3** | Operational workflow | CRM records, ERP modules, EHR charting, ITSM | 16 |
| **D4** | Technical configuration | **CPQ, PLM, CAD, EDA, trading terminals, tax prep** | 22 |
| **D5** | Control & monitoring | NOC dashboards, SCADA, flight ops, broadcast | 30 |

Density is a floor, not an excuse. D4 par of 22 says a well-made configuration screen still carries roughly twice the signals of a well-made productivity screen — because the work genuinely is that complex. It does not license 53.

### User modifier

| User | Frequency & expertise | Modifier | Rationale |
|---|---|---:|---|
| Novice / occasional | First or annual use, no training | **×0.7** | No accumulated memory to lean on; every affordance is decoded from scratch |
| Practitioner | Weekly, trained | **×1.0** | Baseline |
| Expert operator | Daily, hours at a time, trained | **×1.3** | Density buys speed; chrome-free information earns its keep |

### Era modifier

Era doesn't change human working memory — it changes what users have been taught to expect and which failure mode dominates.

| Era | Period | Dominant convention | Modifier | Characteristic failure |
|---|---|---|---:|---|
| **E1** | ~1995–2005 | Exposure as discoverability — every command visible | ×1.4 | Toolbar sprawl; nothing is prioritized |
| **E2** | ~2005–2015 | Progressive disclosure, "don't make me think" | ×1.1 | Over-hiding; features become undiscoverable |
| **E3** | ~2015–2022 | Design systems, component discipline, flat UI | ×1.0 | *Chip inflation* — cheap components multiply because they're cheap |
| **E4** | 2022– | Agentic / AI-mediated | ×0.85 | **Status inflation** — the system narrates to earn trust it hasn't yet earned |

The E4 modifier is the argumentative one and worth defending: **an agentic product should be quieter than the software it replaces, not louder.** Delegation is the value proposition. If the user must audit every step the agent took, delegation didn't happen — supervision did, and supervision is more expensive than doing the work. Trust comes from narration being *predictable and bounded*, not from it being *exhaustive*.

### Quality bands

| UGI | Band | What it feels like |
|---|---|---|
| 90–100 | **Exemplary** | One obvious thing to do; the screen recedes |
| 75–89 | **Strong** | Focused, with minor noise at the edges |
| 60–74 | **Serviceable** | Works, but costs attention on every visit — most shipped enterprise software lives here |
| 40–59 | **Strained** | Users lean on training and memory; new hires need a walkthrough |
| 20–39 | **Overloaded** | Avoidance behavior, errors of omission, "just tell me which button" |
| 0–19 | **Hostile** | Users route around the screen entirely or delegate it to a specialist |

### Scoring an experience, not just a screen

Averaging hides the problem. Users don't remember median calm — they remember the screen that stopped them. Report four numbers:

- **Best screen** — proof the team can do it
- **Median screen** — the everyday texture
- **P75 screen** — the headline number, since bad-but-common screens set the product's reputation
- **Worst screen** — the abandonment risk

### Applied to AI Seller

Domain **D4** (configuration management for specialty manufacturing), era **E4**. Two user segments share the same screens, which is where it gets interesting.

| Segment | Par calculation | Adjusted par |
|---|---|---:|
| Direct / Dealer (Dana, Priya — trained, daily) | 22 × 1.3 × 0.85 | **24** |
| Self-service (Sam — plant engineer, once a year) | 22 × 0.7 × 0.85 | **13** |

| Measure | Count | Segment par | **UGI** | Band |
|---|---:|---:|---:|---|
| Best screen (quote, commit) | 14–16 | 24 | **100** | Exemplary |
| Median screen | 29 | 24 | **88** | Strong |
| **P75 screen — Direct/Dealer** | 43 | 24 | **53** | **Strained** |
| Worst screen (coverage matrix) | 53 | 24 | **27** | Overloaded |
| **P75 screen — Self-service** | 36 | 13 | **0** | **Hostile** |

Three conclusions the raw counts alone didn't yield:

1. **The product is stronger than Section 1 implies.** Against a fair D4 par, the median screen is Strong and the best screens are Exemplary. The domain really is complex, and much of the density is earned.

2. **The tail is the problem, not the average.** A Strong median with an Overloaded worst screen means the failure is inconsistency. Users calibrate to the worst screen they hit, so the coverage matrix and the blocked requirements table are setting the perceived quality of the whole product.

3. **Self-service is the emergency.** Sam gets the same option cards, the same four-term confidence vocabulary, and the same chip-dense requirement tables as a daily inside-sales rep — against roughly half the par. This is the clearest argument for the Section 2 recommendations, and an argument that the self-service channel needs a genuinely reduced surface rather than the expert surface with a different header badge.

### How this becomes useful

- **Pre-ship gate.** Score every new screen against its segment par. Below 60 doesn't ship without a written justification.
- **Design-review arbitration.** Turns taste arguments into arithmetic: "this adds six affordances — what comes out?" Particularly effective against well-meaning additions that each seem free.
- **Release-over-release regression tracking.** Density creeps one chip at a time and is invisible without a number. Track P75 per release.
- **Competitive benchmarking.** Score three competitor screens with the same rubric; the comparison is far more persuasive to executives than adjectives.
- **Segment diagnosis.** As above — the Dana/Sam split was invisible until par was allowed to differ by user.
- **Roadmap prioritization.** UGI points gained per engineering-week is a defensible way to rank cleanup work against features.

### Honest limits

This is a proxy, and it should be held loosely.

- It measures **how much competes for attention, not whether the right things are present.** A screen missing critical information scores well.
- It says nothing about **task success, aesthetics, information architecture, latency, or accessibility.**
- Counts are **hand-made and ordinal.** A 43 vs. a 45 is noise; a 43 vs. a 20 is signal.
- The modifiers are **calibrated judgment, not empirical constants.** Adjust them to your portfolio, then hold them fixed — the value is in consistency across comparisons, not in the absolute numbers.
- **Goodhart applies.** Once it's a target it can be gamed by hiding things behind disclosures, which relocates the load rather than removing it. Pair it with task-based testing.
