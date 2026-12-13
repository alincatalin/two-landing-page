# TWO editorial plan: Dec 12 to Dec 31, 2026

Goal: be indexed, citable and useful before Dry January (starts Fri Jan 1, 2027), then convert readers to App Store / Play installs.
Companion to `SEO_AEO_GEO_STRATEGY.md`. No search volumes are quoted here because we have no keyword tool or Search Console data yet.
Priorities come from intent and timing, and should be re-ranked with Search Console data from Dec 20.

---

## Part 1. SEO audit (live site, Dec 12)

Method: build output analysed for titles, descriptions, headings, canonicals, word counts; live HTTP checks; schema inspected in rendered pages.
Not available: Search Console, analytics, crawl-budget data, competitor SERP data, Core Web Vitals field data.

### Executive summary

Technical foundation is solid for a day-old site: static HTML, HTTPS, canonicals, one H1 per page, structured data, AI crawlers allowed.
The real gaps are **content depth, authority/trust signals (YMYL) and a few small technical issues**. In priority order:

1. Posts are thin (460-620 words) for a health topic where top results run far longer. Expand before promoting.
2. No named author or medical reviewer on health content. Biggest E-E-A-T gap.
3. Not yet in Search Console or Bing, so nothing is being indexed on purpose. New `/sitemap.xml` is in PR #2, not live yet.
4. Several titles exceed ~60 characters and carry a redundant "| TWO" suffix.
5. No custom 404, and the legal pages lack canonicals and (two of three) meta descriptions.

### Findings

| # | Issue | Impact | Evidence | Fix | Priority |
|---|---|---|---|---|---|
| 1 | Thin posts | High | Word counts: 540, 501, 513, 616, 462 | Expand each to 1,200-1,800 words with sources, tables, examples, FAQ | P1 |
| 2 | No author or reviewer | High | Byline is "By TWO"; no About page | Named author + "Medically reviewed by" with credentials; About, Editorial policy pages | P1 |
| 3 | Search Console / Bing not set up | High | No verification files or tags | Verify, submit `/sitemap.xml`, request indexing for every URL | P1 (today) |
| 4 | Sitemap in transition | Medium | Live site still serves `sitemap-index.xml` | Merge PR #2 (flat `/sitemap.xml`) | P1 |
| 5 | Primary sources missing | High | Posts mention NHS/NIAAA with no links | Link primary sources inline; add a "Sources" list per post | P1 |
| 6 | Unsubstantiated homepage stats | High (trust) | "78% fewer drinks", "$2,400 average savings" | Source them or remove | P1 |
| 7 | Titles too long, redundant brand suffix | Medium | Title lengths 60-72 on 6 pages; SERPs already show brand | Drop " \| TWO", trim to <=60 chars, lead with keyword | P2 |
| 8 | Meta descriptions short | Low | 120-142 chars, several under 140 | Aim 150-160 with a clear benefit | P3 |
| 9 | No custom 404 | Medium | `dist/404.html` missing; default GitHub 404 | Add `src/pages/404.astro` with search links to blog/tools | P2 |
| 10 | Legal pages lack canonical and descriptions | Low | privacy/terms/delete-account: no canonical; privacy and delete-account no description | Add both | P3 |
| 11 | `www` over HTTPS fails | Medium | `https://www.trytwo.app` fails to connect (cert covers apex only); http www redirects | Re-check in GitHub Pages after cert refresh, or drop www records | P2 |
| 12 | Render-blocking Google Fonts, Mixpanel at 100% session recording | Medium | Fonts via external CSS; Mixpanel snippet in `<head>` | Self-host fonts, `font-display: swap`; defer analytics; reconsider 100% recording (privacy + speed) | P2 |
| 13 | No per-page OG images | Low | One shared OG image | Generate OG per post/tool at build | P3 |
| 14 | No visible "last updated" on tools | Low | Posts have dates, tools do not | Add dates; refresh quarterly | P3 |
| 15 | Alt text and images | Pass | Decorative icons use `alt=""`; no content images yet | Add original images/diagrams to posts (also helps AEO) | P3 |
| 16 | Heading structure, canonicals, HTTPS, mobile viewport, robots, llms.txt | Pass | One H1/page, self-canonicals on all new pages, 301 http to https, AI bots allowed | Keep | n/a |

Schema: Organization, MobileApplication, FAQPage, BlogPosting, BreadcrumbList, WebApplication are present on the relevant pages
(inspected in built HTML; validate in Google's Rich Results Test after deploy). Do not add `AggregateRating` until real reviews exist.

---

## Part 2. AI search (AEO / GEO) audit

### Access
`robots.txt` allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended; `llms.txt` present. Pass.

### Extractability checklist (per post)
| Check | Status |
|---|---|
| Direct answer in first block | Pass ("Short answer" box) |
| Self-contained answer blocks | Partial; add 40-60 word answer under each question H2 |
| Statistics with cited sources | **Fail**; few numbers, no links |
| Comparison tables | Partial (2 posts) |
| FAQ + FAQPage schema | Pass |
| Named expert / credentials | **Fail** |
| Updated date visible | Pass |
| Third-party presence (Reddit, roundups, directories) | **Fail**; none yet |

### Baseline prompt set (run today, again Dec 31, then monthly)
Log in a sheet: prompt, platform, are we cited, who is, which page.
1. what is the 2-2-2 rule for drinking
2. best app to drink less alcohol
3. best app for dry january
4. how to drink less without quitting
5. how to prepare for dry january
6. dry january 2027 start date and rules
7. what is a standard drink
8. how many drinks a week is moderate
9. dry january vs moderation
10. how to stop at two drinks
11. what to do after dry january
12. what happens if you drink during dry january
13. how much money do you save by drinking less
14. how to track alcohol intake
15. new year's resolution to drink less
16. how to say no to a drink at a party
17. is TWO app good
18. alternatives to dry january
19. alcohol free challenge plan 30 days
20. drink less app free

Expectation: we will not be cited for most of these on Dec 31. Prompts 1, 17 (our own entity) and 9/10/19 (specific, low competition) are the realistic early wins.

---

## Part 3. Audience and intent map

| Segment | Mindset | Dec timing | Content |
|---|---|---|---|
| A. Dry January planners | "I'll do it, how do I prepare?" | Now to Dec 31 | preparation, rules, plans, mocktails, trackers |
| B. Moderators | "I don't want to quit, I want control" | All month, peak Dec 27 to Jan 10 | 2-2-2, stop at two, rules, tracking, compare apps |
| C. Resolution setters | "New year, new me" (health, money, sleep) | Dec 22 to Jan 15 | resolution frameworks, money saved, sleep, goals |
| D. Holiday strugglers | "How do I get through parties?" | Dec 14 to Jan 2 | saying no, pacing, NYE |
| E. Supporters | "My partner/friend is doing it" | Dec 28 onward | how to support someone (Jan, optional) |

Intent stages: **research** (what/when/rules), **plan** (how to prepare, plans), **act** (apps, trackers, tools), **sustain** (slip-ups, after January). We cover all four, weighted to research and plan until Dec 27, then act and sustain.

---

## Part 4. Programmatic SEO verdict

Applied honestly: the data we own is small, and quality beats volume. Playbooks assessed:

| Playbook | Fit | Decision |
|---|---|---|
| Templates / plans ("7, 14, 30-day alcohol-free plan") | Good: unique day-by-day content per length | **Do now**: 3 pages (7/14/30 day) from one template, each with different content |
| Glossary ("what is a standard drink, ABV, unit, binge drinking") | Good for AEO | **Do now as one `/glossary/` hub** with `DefinedTermSet` + anchors. Split into pages only if Search Console shows demand |
| Conversions / calculators | Already built (3 tools) | **Extend after Jan 5**: "N drinks a week = cost/calories/units" pages only if the tools show traction |
| Comparisons (TWO vs Reframe/Sunnyside/Dry January app) | Strong for AI citation (comparison articles are the most cited format) | **Do now**: one "best apps" roundup first, then 1:1 pages in January |
| Locations / personas / directory | Weak: no data, thin-content risk | **Skip** |
| Translations | Future | Skip for now |

Rule: no programmatic page ships without unique data/analysis, a unique intro, and at least one tool or table that differs per page. Do not generate "N drinks a week" pages in December; the indexing delay means they would not pay off before January anyway.

---

## Part 5. Editorial calendar

Today is Saturday Dec 12. Posts ship at ~08:00 local. "Pillar" = 1,500+ words; "standard" = 1,000-1,300. Every piece has: short-answer box, 3+ primary-source links,
named author, reviewer line, FAQ (3-5 Qs), 3+ internal links, one tool link, end CTA. `T` = existing tool; `NEW` = to build.

### Week 0: foundation (Dec 12-14)

| Date | Work | Notes |
|---|---|---|
| Sat Dec 12 | **Ops:** merge PR #2; verify Search Console + Bing; submit `/sitemap.xml`; request indexing for all 14 URLs; run baseline AI prompt log | blocks everything else |
| Sat Dec 12 | **Fixes:** custom 404; trim titles; legal canonicals; fix or remove homepage stats | small PR |
| Sun Dec 13 | **Content:** About + Editorial policy + author page; recruit reviewer; start expanding existing posts | trust signals first |

### Week 1: planners and research intent (Dec 14-20)

| Date | Piece | Target query | Format | Segment | Link to |
|---|---|---|---|---|---|
| Mon Dec 14 | **How to prepare for Dry January: a 17-day countdown** | how to prepare for dry january | Pillar, checklist, HowTo schema | A | week planner (T), savings calc (T) |
| Tue Dec 15 | **Dry January 2027: dates, rules and FAQ** (hub at `/dry-january/`) | dry january 2027, dry january rules, when does dry january start | Pillar hub, FAQ-heavy, links to all Dry January posts | A | all |
| Wed Dec 16 | **What is a standard drink?** + glossary hub (`/glossary/`) | what is a standard drink, standard drink size | Standard + table, DefinedTermSet | A,B | drinks checker (T) |
| Thu Dec 17 | **30-day Dry January plan, week by week** (+ 7 and 14 day variants) | dry january plan, 30 day alcohol free challenge | Template family, HowTo, printable tracker (NEW) | A | tracker, app |
| Fri Dec 18 | **Best apps to drink less in 2027: honest comparison** | best app to drink less, best dry january app | Comparison table, ItemList schema; include competitors fairly | A,B | app |
| Sat Dec 19 | **How to drink less at holiday parties** | how to drink less at parties, how to say no to a drink | Standard, scripts/phrases | D | planner (T) |
| Sun Dec 20 | **Refresh day:** expand "how to drink less" and "2-2-2 rule" to 1,400+ words with sources; internal-link sweep | | Refresh | B | |

### Week 2: holidays and resolutions (Dec 21-27)

| Date | Piece | Target query | Format | Segment | Link to |
|---|---|---|---|---|---|
| Mon Dec 21 | **Non-alcoholic drinks for Dry January: what to stock** | non alcoholic drinks for dry january | Curated list, honest, no affiliate bias | A | |
| Tue Dec 22 | **New Year's resolution to drink less: how to set one that sticks** | new year resolution drink less, how to set goals | Pillar, framework (rules vs goals), worksheet | B,C | planner (T) |
| Wed Dec 23 | **How much money do you save by drinking less?** | how much money do you save not drinking | Standard, worked examples, table | C | savings calc (T) |
| Thu Dec 24 | No new page. Social posts; outreach emails to newsletters/podcasts; refresh "how many drinks a week" | | Distribution | | |
| Fri Dec 25 | Off | | | | |
| Sat Dec 26 | **Dry January slip-up: what to do if you drink** | dry january slip up, drank during dry january | Standard, empathy-first | A | |
| Sun Dec 27 | **Cutting back vs quitting: how to choose** | cut back vs quit drinking | Standard, decision table | B | checker (T) |

### Week 3: the wave (Dec 28-31)

| Date | Piece | Target query | Format | Segment | Link to |
|---|---|---|---|---|---|
| Mon Dec 28 | **How to stop at two drinks** | how to stop at 2 drinks, how to limit drinks | Standard, tactics, 2-2-2 | B | planner (T) |
| Tue Dec 29 | **New Year's Eve: enjoy it while drinking less** | new years eve drink less, nye sober | Standard, timeline | D | |
| Wed Dec 30 | **Alcohol and sleep: what the evidence says** | does alcohol affect sleep | Pillar, **reviewer required**, cited | C | |
| Thu Dec 31 | **What to do after Dry January: a February plan** + roundup post "Your 2027 drink less plan" | what to do after dry january | Pillar, links to everything | A,B | app |

Total: 14 new pieces, 3 plan variants, 2 hubs (Dry January, glossary), 1 printable tracker, 5 existing posts expanded, About/editorial/author pages.
If time slips, **cut in this order:** NYE post, non-alcoholic drinks list, sleep post (needs reviewer), cutting back vs quitting. **Never cut:** prepare-for-Dry-January, Dry January rules hub, 30-day plan, best apps.

### Per-piece publish checklist (10 minutes)
1. Fact-check every number against a primary source; link it.
2. Add to a cluster hub; add 2 links from existing posts back to it.
3. `npm run build`; confirm it is in `/sitemap.xml` with `lastmod`.
4. Request indexing in Search Console; IndexNow ping (once set up).
5. Rich Results Test on one URL per template type.
6. Social post (X, Pinterest pin, short video) with a UTM-tagged link.
7. Add its core question to the AI prompt log.

---

## Part 6. Distribution calendar (parallel to content)

| When | Action |
|---|---|
| Dec 14-20 | List TWO in AlternativeTo, Product Hunt "coming soon", app directories; pitch 10 wellness newsletters/podcasts with the 2-2-2 angle |
| Dec 18 | Comparison post live: tell the apps compared (courtesy, sometimes earns a link) |
| Dec 22-31 | Reddit (r/DryJanuary, r/stopdrinking, r/MindfulDrinking): read rules, contribute helpfully, disclose, no link spam |
| Dec 26-31 | Pinterest pins and short videos for the plan, tracker and tools; Product Hunt launch of the free tools (aim Jan 4-6, after the holiday lull) |
| Ongoing | App Store / Play: align title, subtitle and description with site phrases; seasonal screenshot and promo text before Dec 26 |

---

## Part 7. Measurement and targets

Set after the first data week; there is no baseline. Track from Dec 12:
- Search Console: indexed pages (target: all 20+ URLs indexed by Dec 24), impressions and clicks by query
- Mixpanel: `download_click` by `source` (page), `tool_used` by tool; sessions per page
- App Store Connect campaign (`ct`) and Play referrer installs
- AI prompt log on Dec 12 and Dec 31 (share of prompts citing TWO)
- Backlinks and referring domains (Search Console links report)

Honest expectation for Dec 31: indexation and first impressions on long-tail queries; handful of citations on our own-entity prompts; small install attribution.
Meaningful traffic is a January and February outcome. Success on Dec 31 means **the machine is in place and indexed**.

## Part 8. Risks and guardrails

- **YMYL:** no medical claims without primary sources; reviewer on sleep and "what happens in week one" content; keep the dependence warning on every page.
- **Pace vs quality:** do not publish unreviewed AI-drafted text. Draft fast, fact-check every figure, then publish.
- **Cannibalization:** one primary query per URL; Dry January posts must differ clearly by intent (prepare, rules, plan, slip-up, after).
- **App store compliance:** do not promise health outcomes for the app in copy or CTAs.
- **Over-programmatic:** no templated pages without unique data (see Part 4).
