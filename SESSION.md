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
