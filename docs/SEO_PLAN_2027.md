# Two: SEO / AEO plan for 2027

Based on Search Console (Dec 11-20, 2026) and Google Keyword Planner (US + UK, English, Dec 2025-Nov 2026), both read on Dec 22, 2026.
Updates the priorities in `SEO_AEO_GEO_STRATEGY.md` and `EDITORIAL_PLAN_DEC_2026.md`, which were written before there was any data.
Keyword Planner gives ranges, not exact volumes, because the Ads account isn't spending. Competition is *advertiser* competition, not organic difficulty.

## Where we are

| Metric | Value |
|---|---|
| Impressions / clicks (first 10 days) | 1,120 / 2 |
| Average position | 15 |
| Pages indexed | 23 (report dated Dec 18, before the Dec 20-22 posts) |
| Google AI features | 7 impressions, 4 of them for the 2-2-2 rule page |
| External links | 0 |

What the data says:

- **We already rank for the idea the app is built on.** 2-2-2 queries sit at positions 2-4. The page averages 4.6 over 143 impressions.
- **"Standard drink" is reach, not demand for an app.** It has the most impressions (251 at position 8.3) and no clicks. Leave it alone.
- **Tools and tracking rank early.** Savings calculator 8.6, checker 8.2, tracking post 9.8, stop at two 7.0.
- **Head terms are out of reach for now.** "Sober curious" is at 86, weekly-limit queries at 60-99.
- **Zero external links is the main ceiling.** More posts won't fix it.

## Strategy

Own **"drink less without quitting"**. Three layers, each linking down to the next:

1. **Seasonal reach** (Dry January, New Year's Eve) brings people in.
2. **Evergreen questions** (wine, nightly habit, moderation) build topical authority all year.
3. **Decision pages** (apps, tools, 2-2-2) turn readers into installs.

One main query per URL. Every new post links to one decision page and two related posts, and gets a link from an existing post.

## Keyword map

| Query | Monthly searches | Ad competition | Page | Status |
|---|---|---|---|---|
| dry january benefits | 10K-100K | Low | `dry-january-benefits` | New, Dec 22 |
| hangxiety | 10K-100K | Low | `hangxiety` | New, Dec 22 |
| alcohol and sleep | 1K-10K | Low | `alcohol-and-sleep` | New, Dec 22 |
| dry january app | 100-1K | Low | `dry-january-app` | New, Dec 22 |
| zebra striping drinking | 100-1K | Low | `zebra-striping-drinking` | New, Dec 22 |
| is a bottle of wine a night too much | 100-1K | Low | `is-a-bottle-of-wine-a-night-too-much` | New, Dec 22 |
| reframe app / sunnyside app | 1K-10K / 100-1K | Low / Medium | `best-apps-to-drink-less` | Written Dec 20, never deployed; restored |
| how to stop drinking every night | 100-1K | Low | `how-to-stop-drinking-every-night` | PR 35 open; already linked from a live post |
| when does dry january start | 100-1K | Low | `dry-january-2027-dates-rules-faq` | Live, position 8 |
| 1 week no alcohol | 1K-10K | Low | `7-day-alcohol-free-reset` | Live |
| 30 days no alcohol | 1K-10K | Low | `30-day-dry-january-plan` | Live; retitle in February |
| alcohol unit calculator / standard drink calculator | 1K-10K each | Low | `standard-drink-calculator` | Live |
| how many units in a bottle of wine | 10K-100K | Low | `/standard-drinks/bottle-of-wine/` | Live |

## Calendar

**Dec 22-31: ship and distribute.** Deploy this batch, merge PR 35, request indexing for the new URLs. No more Dry January posts: the cluster is complete.

**January: improve, don't add.** The change log below records what was reworked and when to judge it. Each Monday, take pages at positions 5-20 and improve the title, answer box and internal links. Two evergreen posts a week at most:

| Week of | Post | Query (monthly searches) |
|---|---|---|
| Jan 4 | Is 2 drinks a day too much? | is 2 drinks a day too much (100-1K, Low) |
| Jan 4 | Is drinking every night bad? | is drinking every night bad (100-1K, Low) |
| Jan 11 | The 1-2-3 rule for drinking (only if the new section on the 2-2-2 page picks up impressions) | what is the 1/2/3 rule for drinking: in Google's "People also ask" on at least 5 of our searches, Dec 22 |
| Jan 11 | How to drink in moderation | how to drink in moderation (100-1K, Low) |
| Jan 11 | Gray area drinking | gray area drinking (100-1K, Low) |
| Jan 18 | Reframe alternatives | reframe app alternative (10-100, Medium) |
| Jan 25 | Dry February, or something easier? | dry february (100-1K, Low) |

**February to May: evergreen authority.** Weekend drinking, cutting back on beer, cutting back without giving up, drink tracking. Refresh `30-day-dry-january-plan` for "30 days no alcohol".

**June to November: links and the next wave.** Summer and wedding content, Sober October by early September, and all Dry January 2028 pages refreshed on the same URLs by mid-November. This year's pages went up in December, which is late.

## Health claims: the rule (decided Dec 22, 2026)

We publish health claims without a medical reviewer when all of these hold. This replaces the Dec 20 approach of removing them.

1. Every claim links to the study or public health body behind it, next to the claim.
2. We read the abstract or paper ourselves. News coverage isn't a source.
3. The wording is no stronger than the study's: "linked to" for observational work, "reported" for surveys.
4. The post says how big the study was, and names the main limitation.
5. Where studies disagree, we say so.
6. No claim that Two or the 2-2-2 rule improves health. Neither has been studied.
7. Posts carry the "not medical advice, not reviewed by a clinician" note and say when to see a doctor.

A named reviewer would still help with trust and rankings, but it no longer blocks publishing.

A named author is ready to switch on: fill in `author` in `src/data/site.ts` and the byline, article schema and About page all update.

## AEO

- Keep the 40-60 word answer first, one table per post, and a named source beside each number.
- Use the same sentence for the entity everywhere: "Two is a free iPhone and Android app for drinking less without quitting, built on the 2-2-2 rule."
- Log the 15 fixed questions in `AI_ANSWER_LOG.md` on the first Monday of each month. They replace the 20-prompt list in the December plan.
- **Don't say Two created the 2-2-2 rule.** Kevin Rose described the same three limits on The Tim Ferriss Show, published Dec 3, 2025, and Google's AI answer credits him. Say Two is "built on" it.

## Near-win log

Rule: change a page once, then leave it for at least two weeks so the effect is visible.

| Page | Position / impressions (Dec 11-20) | Last reworked | Judge on |
|---|---|---|---|
| `how-to-drink-less-when-going-out` | 15.0 / 50 | Dec 22: title, answer, pacing section, pub study | Jan 5 |
| `how-to-drink-less-wine` | 16.5 / 13 | Dec 22: title, answer, glass-size evidence, replacement FAQ | Jan 5 |
| `alcohol-free-challenge` | 11.5 / 21 | Dec 22: title, 7-day option, "do they work" evidence | Jan 5 |
| `2-2-2-rule-explained` | 4.6 / 143 | Dec 22: origin corrected, 1-2-3 comparison added | Jan 5 |
| `dry-january-2027-dates-rules-faq` | 8.0 / 84 | Dec 20 (four internal links added Dec 22) | Jan 5 |
| `alcohol-savings-calculator` | 8.6 / 79 | Dec 20 | Jan 5 |
| `how-to-track-your-drinking` | 9.8 / 55 | Dec 20 | Jan 5 |
| `how-to-stop-at-two-drinks` | 7.0 / 43 | Dec 20 | Jan 5 |
| `drinks-per-week-checker` | 8.2 / 22 | Dec 21 | Jan 5 |
| `how-to-drink-less-at-holiday-parties` | 13.4 / 12 | Dec 20 | Next November; the season is over |

These are small numbers: most queries have 1 to 5 impressions. Treat a move as real only when impressions grow too.

## Links and distribution

Targets and drafts are in `OUTREACH_JAN_2027.md`.


Aim for the first 10 referring domains by the end of February: app directories, AlternativeTo, Product Hunt (lead with the calculators), and pitches to newsletters and journalists writing January pieces.

## Measurement

- **iOS attribution isn't working yet.** `appStoreProviderToken` in `src/data/site.ts` is empty, and Apple ignores the campaign tag without it. Fill it in before January traffic arrives.
- Weekly: clicks and position by page, AI feature impressions, installs by campaign, referring domains.
- Review on Jan 5, Jan 19 and Feb 2. Set numeric targets after the Jan 19 review, once there's a baseline.
