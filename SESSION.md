# all-calculators-pfm — session log

Dated entry per session, newest at the bottom. `CLAUDE.md` holds the standing rules.

---

## 2026-10-20 — read and documented

No code changed. The repo had a 110-line `CLAUDE.md` but no session log and no playbook,
while being **live at planner.goalfi.app** and the estate's main top-of-funnel surface.

### State as found

Live via a Cloudflare Worker proxy → Cloud Run `pfm-calculators` (asia-south1). Registry-
driven landing that renders from `calculators.js` so it cannot go stale, a `/learn` hub with
five long-form guides, shareable result links, FAQ/Article JSON-LD, an auto-generated
64-URL sitemap, and code-splitting that took initial JS from ~970 KB to ~370 KB.

### ⚠️ `CLAUDE.md` contradicts itself on a headline number

The state section says **"57 calculators"**; the heading further down says
**"## Calculators (22 total)"**. Both are in the same file. The 57 is almost certainly
current — it comes with the detailed, later description — and the 22 looks like a list that
was never updated as calculators were added.

**Not resolved here**, because guessing which is right is how a wrong number gets propagated.
Count the registry in `calculators.js` — it is the authority, since the landing page renders
from it — and correct the heading to match.

Worth noting as a pattern rather than a typo: this is a public-facing count. `goalfi-sites`
already quotes **57**, so the stale 22 is now the odd one out in two places.

### The analytics layer is wired but inert

GA4, Clarity and PostHog are instrumented — `calculator_view`, `share`, `journey_open/step`,
signup and CTA clicks — and all of it is **no-op until the IDs are added**. So the funnel is
built and measuring nothing. That is the cheapest open item here.

### Open, in the order `CLAUDE.md` sets

1. **Add the analytics IDs.** Everything else is guesswork without them.
2. **SEO push** — Search Console, Bing, and **backlinks from sibling GoalFi sites**, which
   `CLAUDE.md` calls the highest lever.
3. **Build the funnel into existing products** — hand off to the existing `goalfi-platform`
   backend (`POST /api/sip-intents`, `/api/subscriptions/create`, the `leads` table). **Do
   not build a new backend**; SSO is near-free because planner shares the `.goalfi.app`
   registrable domain with `app.goalfi.app`.
4. Resolve the calculator-count contradiction above.

⚠️ Note against item 3: `GoalFi_Research_Server`'s lead model currently only creates a lead
**by failing a login**, so a campaign cannot produce one yet. Check that before wiring a
funnel into it.

### Not verified

The calculators' mathematics was not reviewed.

## 22 Dec 2026: waitlist links to GoalFi Baskets prepared, NOT deployed
- Branch `feat/baskets-waitlist-link`: two footer links, "GoalFi Baskets waitlist" and "How baskets of shares work", tagged `utm_source=planner` (constants in `pfm-calculators/src/calculators.js`). Build passes.
- Waiting on: a wording and entity check by compliance, then Robin's yes to deploy.
- Found while here: the footer's "Markets · Pulse" link (pulse.goalfi.app) did not answer; the local build makes a 63-address sitemap while the live one has 64, so check what the live build was made from before deploying.

## 23 Dec 2026: LIVE on planner.goalfi.app: visit counting, Baskets waitlist band and links, corrected legal line
Robin's words: "yes remove the distributor sentence, it is only free tools" and "point the band to baskets waitlist".

| What | Value |
|---|---|
| Live revision | `pfm-calculators-00029-tav` (tag waitlist1) at 100%, project goalfi-platform, asia-south1 |
| Image | `gcr.io/goalfi-platform/pfm-calculators:6fecad6-waitlist` |
| Code | branch `feat/footer-b` 6fecad6 = `feat/baskets-waitlist-link` + `feat/visit-counting` + two commits; `main` fast-forwarded to it |
| Rollback | `pfm-calculators-00028-fwf` (the build of 4 Jun 2026) |

What a visitor now sees:
- The band above the footer and the note under a calculator result invite people to the GoalFi Baskets waitlist (tagged `utm_content=band` and `nudge`). They no longer offer funds, SIPs or research.
- The legal line says the site is run by Goalzen Innovative Solutions Private Limited, offers free tools only and does not sell or distribute mutual funds. The "AMFI-registered mutual fund distributor" sentence is gone.
- "Other GoalFi platforms" block with the two Baskets links; "Explore Portfolios" removed; the home page link reads "See GoalFi Research".
- Visit counting (PostHog, EU) is on, with the notice and the off switch in the footer. The clause about figures typed into a calculator was removed from the notice because the network test for shared links was not run.

Compliance: `goalfi-compliance/reviews/2026-12-22-planner-footer-links-and-counting.md` (FIX), `2026-12-23-planner-footer-second.md` (STOP), `2026-12-23-planner-footer-third.md` (PASS).

Open: the header buttons "Explore GoalFi" (`App.jsx`, `LearnPage.jsx`) still open GoalFi Research on smallcase; compliance suggests "See GoalFi Research" (low). The "Markets · Pulse" footer link still points to a site that does not answer. Who is the data controller, and whether the band's market-risk sentence should be the official SEBI text, are for Robin and the compliance officer.

### Later on 23 Dec: header buttons too
Robin: "point the header button to baskets waitlist also". The two header buttons (`App.jsx`, `LearnPage.jsx`) now read "Baskets waitlist" and open the waitlist (tagged `utm_content=header`). Compliance PASS (`goalfi-compliance/reviews/2026-12-23-planner-header-button.md`). Live: `pfm-calculators-00031-kiw` (image `b1220bf-header`) at 100%; rollback `00029-tav`. This closes the header-button item in the open list above. Only the footer link "GoalFi Research" and the home page link "See GoalFi Research" still open the research page on smallcase.
