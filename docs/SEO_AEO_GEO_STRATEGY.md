# TWO: SEO / AEO / GEO strategy (New Year 2027 wave)

Goal: earn trust with people trying to drink less, then convert them to App Store / Google Play installs.
Order matters: **value first, funnel second.** Every page must answer the query fully without the app.

Terms: SEO = ranking in Google/Bing. AEO = being the quoted answer (featured snippets, People Also Ask, voice, AI Overviews).
GEO = being cited by LLM assistants (ChatGPT, Claude, Perplexity, Gemini).

## 0. Realism

- trytwo.app is a new site with no authority. Head terms ("dry january", "how to drink less") are owned by
  Alcohol Change UK, NHS, NIAAA, Reframe, Sunnyside, Healthline. We will not outrank them in 3 weeks.
- Search demand for this topic peaks roughly Dec 26 to Jan 15, then decays through February (the "quit rate" cliff).
  New pages take days to weeks to index and longer to rank. **Publishing speed in the next 10 days is the lever.**
- Where we can win now: long-tail questions, tools/calculators, a distinct point of view (moderation, not quitting),
  and LLM citations, which favour clear, specific, well-structured answers over domain age.
- This is health content (YMYL). Google and LLMs weight trust heavily. See section 5.

## 1. Positioning (our wedge)

Most January content is "quit" (Dry January, sober curious). TWO owns **"drink less without quitting"**:
rules, not willpower; the 2-2-2-2 framework. Use the same phrases everywhere so engines associate them with TWO:
"2-2-2-2 rule", "drink less without quitting", "moderation plan".

## 2. Content clusters (build in this order)

Each cluster = one pillar page + 4-6 supporting posts, all interlinked, each ending in the download CTA.

| Cluster | Pillar | Supporting (examples) | Intent |
|---|---|---|---|
| A. Dry January / January reset | Dry January vs moderation *(live)* | what to do after Dry January; Dry January slip-up; 7-day/14-day challenge; Dry January alternatives; what happens to your body in a month off (cite sources) | Peak now, high volume, competitive |
| B. Drink less / moderation | How to drink less *(live)* | how to stop at 2 drinks; how to say no to a drink; how to drink less at parties; cutting back vs quitting; how to cut back on wine/beer | Evergreen, mid-volume |
| C. Guidelines and numbers | How many drinks a week *(live)* | what is a standard drink; units vs drinks; how many calories in wine/beer; how many drinks is binge drinking; how long alcohol stays in your system | High AEO/PAA, quotable facts |
| D. Tracking and habits | How to track drinking *(live)* | best apps for drinking less (honest comparison); drinking diary template; how much money you save by drinking less | Commercial investigation, closest to install |
| E. Our framework | 2-2-2-2 rule *(live)* | 2-2-2-2 vs 14 units; sample week plans; the quarterly 2-week reset; "never two days in a row" rationale | Branded, defines the category |
| F. Situations | (none) | drinking less at Christmas/NYE; weekend drinking; wine o'clock; alcohol and sleep; alcohol and anxiety | Long-tail, empathy-led |

**Next 10 days (publish order, aim for ~1 post/day, 800-1,200 words):**
1. What is a standard drink? (with a visual table) 
2. What to do after Dry January: a February plan
3. Best apps to drink less in 2027 (honest comparison, includes competitors)
4. How to drink less on New Year's Eve
5. Cutting back vs quitting: how to choose
6. How to stop at two drinks
7. How much money do you save by drinking less?
8. Dry January slip-up: what to do if you drink
9. 7-day alcohol-free reset plan
10. Alcohol and sleep (cited, expert-reviewed)

Then 2-3 posts/week through February; refresh and re-date the top performers weekly in January.

## 3. Tools (highest-leverage link and conversion assets)

Free tools earn links, rank for transactional queries, and are the best funnel because the result is personal.
Build as static pages with a small script:
1. **Drinks-per-week checker**: enter drinks, see against UK/US guidance, then "make a plan in TWO".
2. **Money and calorie saver calculator**: "how much will I save drinking 2 days a week instead of 5?"
3. **2-2-2-2 week planner**: pick two non-consecutive days, print/share the plan, then "track it in TWO".
4. **Units / standard drink converter** (US vs UK vs EU).

## 4. AEO (answer engines, snippets, voice)

Already in the template: a "short answer" box at the top, FAQ blocks with FAQPage JSON-LD, BlogPosting + breadcrumb schema.
Keep doing, per post:
- Question-style H2s that mirror real queries ("How many drinks a week is moderate?").
- 40-60 word direct answer first, detail after.
- Tables and numbered lists for comparisons and steps (snippet-friendly).
- "Last updated" dates, visible and in schema; actually update.
- Pull People Also Ask questions from the SERP for each target query and answer each in a sentence or two.

## 5. Trust and compliance (do not skip, this is YMYL)

- **Named expert review**: have a doctor, addiction counsellor or registered dietitian review the health posts and show
  "Medically reviewed by ..." with credentials. Largest single credibility upgrade. Currently posts are bylined "TWO".
- **Cite primary sources** (NHS, NIAAA, WHO, CDC, peer-reviewed). Link out. Check every number before publishing.
- Keep the disclaimer and dependence warning (already on every post).
- Add an About page (who builds TWO, why), contact, editorial policy. Engines use these to judge the entity.
- Don't make outcome claims about the app that you can't substantiate (see the homepage "78%" and "$2,400" stats).
- Don't generate posts in bulk without human review; thin/unreviewed health content is a ranking and reputation risk.
- App Store / Play rules on health claims also apply to anything we link to them.

## 6. GEO (getting cited by LLMs)

LLMs cite pages that are crawlable, specific, quotable and corroborated elsewhere.
- Already done: `robots.txt` allows GPTBot, ClaudeBot, PerplexityBot, etc.; `llms.txt`; clean static HTML; schema.
- **Define the entity** in identical wording everywhere: "TWO is a free iOS and Android app for drinking less without quitting, built on the 2-2-2-2 framework."
  Use it on the site, App Store description, Play description, Product Hunt, social bios.
- **Original, citable data**: run a short survey ("how many days a week do you drink?") or publish anonymised, aggregate in-app
  stats (with privacy review). Original numbers are what LLMs and journalists quote. Needs enough sample size to be honest.
- **Third-party corroboration**: LLMs weight mentions off our own site. Get listed in "best apps to drink less" roundups,
  app directories, Product Hunt, AlternativeTo, relevant Reddit threads (see section 8), podcasts.
- Comparison pages written fairly ("TWO vs Reframe vs Sunnyside vs Dry January app") get cited for "best X" prompts.
- Keep key facts (what it is, price, platforms, framework) in plain text, not images.
- Test monthly: ask ChatGPT, Claude, Perplexity, Gemini a fixed set of 20 prompts ("best app to drink less", "what is the 2-2-2 rule for drinking")
  and log whether TWO is mentioned/cited. Treat that log as the GEO KPI.

## 7. Funnel (value first, then install)

- Every post: answer first, soft CTA mid-article where it solves the reader's next problem, full CTA at end, sticky mobile button (built).
- CTAs match intent: tracking posts push "track it in TWO"; plan posts push "get your weekly plan in TWO".
- Tools are the strongest CTA: the calculator result leads straight to a download.
- Attribution (built): App Store `ct=` and Play `referrer` carry the page; Mixpanel `download_click` has store + source + page.
  Add App Store Connect / Play Console campaign reports to the weekly review.
- Consider an iOS Smart App Banner (built) and, later, deep links so a post about the 2-2-2-2 plan can open the matching onboarding.
- Optional email capture ("get the 14-day plan") only if we are ready to send; otherwise skip, it adds friction.
- ASO alignment: App Store/Play title, subtitle and description should use the same phrases as the site
  ("drink less", "moderation", "2-2-2-2"). Consider a seasonal "New Year" screenshot/promo text. The `aso-*` agents can help.

## 8. Distribution (new sites need links and mentions)

- Submit sitemap to Google Search Console and Bing Webmaster Tools **now**; request indexing for each new post (GSC) and
  use IndexNow for Bing/Yandex/others (static key file + ping on deploy).
- Reddit (r/DryJanuary, r/stopdrinking, r/MindfulDrinking, r/Sobercurious): contribute genuinely, follow each sub's rules,
  disclose affiliation, never spam links. Many ban promotion; read rules first.
- Product Hunt / Indie Hackers / Hacker News "Show": launch the calculators as the hook.
- Pinterest and short video (TikTok/Reels/Shorts): "my 2-2-2-2 week" visuals link back to posts. Good evergreen traffic.
- Outreach to wellness newsletters, podcasts and journalists writing January pieces; offer the framework + original data. Do this in the next 10 days.
- Answer relevant Quora questions and podcast guest spots later; lower priority.

## 9. Technical checklist

Done: static Astro, sitemap, RSS, canonical, OG/Twitter, PNG OG image, JSON-LD (Organization, MobileApplication, FAQPage, BlogPosting, Breadcrumb), robots, llms.txt.
To do:
- [ ] Verify the site in Search Console + Bing Webmaster; submit sitemap
- [ ] IndexNow on deploy
- [ ] Core Web Vitals check (self-host fonts to remove the Google Fonts render block; compress images)
- [ ] Add About, editorial policy, author/reviewer pages
- [ ] Per-post OG images
- [ ] Internal links: every new post links to its pillar and 2 siblings; pillar links to all
- [ ] Add `hreflang`/translations later if targeting non-English (UK vs US spelling variants are probably enough for now)
- [ ] Redirect `www` to apex (or the reverse) consistently

## 10. Measurement

Weekly, from Jan 1:
- Indexed pages and impressions/clicks/CTR/avg position per query (Search Console)
- Sessions by source, post-to-download conversion (`download_click` / sessions) in Mixpanel
- Installs attributed to web (App Store Connect campaigns, Play referrer)
- GEO prompt log: mentions and citations in LLM answers
- Backlinks and referring domains
Targets are unknowable for a new domain: set them after the first 2 weeks of data. Early indicator that it is working: impressions on long-tail queries within ~1-2 weeks.

## 11. Timeline

| When | What |
|---|---|
| Dec 12-14 | HTTPS live; verify GSC/Bing; submit sitemap; About + editorial pages; expert reviewer lined up |
| Dec 14-24 | Publish posts 1-8 (~1/day); build the drinks-per-week checker + 2-2-2-2 planner; outreach to newsletters/podcasts |
| Dec 24-Jan 3 | Peak ramp. NYE and "Dry January starts" posts; Product Hunt-style launch of tools; Reddit participation; daily GSC checks |
| Jan 3-31 | 2-3 posts/week; refresh best posts; "slip-up" and "week 2/3/4" content; first data-driven iteration |
| Feb | "What after Dry January" content peaks; convert January traffic into retained users; build the evergreen backlog |

## 12. Risks

- Unreviewed health claims (reputation, store policy). Mitigation: expert review, citations.
- Competing with strong incumbents on head terms. Mitigation: long-tail + tools + moderation angle.
- Thin or AI-sounding content gets demoted. Mitigation: original data, real expertise, first-hand product insights.
- Timing: if content lands after mid-January, most of the wave is gone. Publish first, polish second (but never skip fact-checks).
