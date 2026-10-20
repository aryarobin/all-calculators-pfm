# all-calculators-pfm — agent playbook

Which model, which approach, what to check. Estate standard (Robin, 2026-07-10).
Read `CLAUDE.md` first.

**The governing fact: this is public, it is top-of-funnel, and it does maths in front of
strangers.** A calculator that returns a confidently wrong number is worse than one that is
down — the visitor acts on it and never knows.

---

## The maths is the product

- **Every formula needs a stated convention.** Compounding frequency, whether a SIP is
  start- or end-of-period, day-count, whether inflation is applied before or after tax. Two
  defensible conventions give different answers, and the one you did not state is the one
  the user assumed.
- **Show the assumptions on the screen**, not just in the code. A result without its
  assumptions is not checkable by the person relying on it.
- **Test against a worked example**, not against the previous output. "It matches what it
  said yesterday" is not verification.
- No projection may be presented as a prediction. This is a planning tool, and GoalFi is a
  SEBI RA — **no guaranteed, assured, risk-free or multibagger language**, and no implied
  returns, anywhere near a result.

## The registry is the authority

The landing page renders from **`calculators.js`**, which is why it cannot go stale. Add a
calculator there; never hand-add it to a page. If a count elsewhere disagrees with the
registry, **the registry is right** — and `CLAUDE.md` currently contradicts itself on exactly
that (57 in one place, 22 in another).

## Funnel work: hand off, do not build

When wiring the funnel, **hand off to the existing `goalfi-platform` backend** —
`POST /api/sip-intents`, `/api/subscriptions/create`, the `leads` table. Do not build a new
one. SSO is near-free because planner shares the `.goalfi.app` registrable domain with
`app.goalfi.app`: a cookie-domain change and a `/api/me`.

⚠️ Before relying on leads: `GoalFi_Research_Server` only creates a lead **by failing a
login**, so no campaign can produce one yet. That is a blocker on the other side.

## Performance and SEO are features here

Initial JS was taken from ~970 KB to ~370 KB by code-splitting, with recharts lazy. **Do not
regress that** — this is the page Google measures and a visitor meets first. Per-calculator
FAQ blocks, JSON-LD, canonicals and the auto-generated sitemap are all load-bearing for the
SEO push, which is the stated next priority.

---

## Model guidance

| Job | Model | Why |
|---|---|---|
| any formula, convention or result | **the strongest available** | silently wrong, public, and acted on |
| funnel wiring and auth | strongest available | crosses into the platform's data |
| UI, layout, copy | mid-tier | visible on inspection |
| build, bundle, SEO plumbing | mid-tier | measurable |

**Do not spawn sub-agents.** One registry, one shared result-rendering path — parallel agents
produce calculators with inconsistent conventions, which is the defect hardest to spot.

---

## Definition of done

- the formula's conventions are stated, on screen as well as in code
- verified against a worked example, not against yesterday's output
- added via `calculators.js`, never hand-wired into a page
- no prohibited language and nothing presented as a prediction
- bundle size did not regress
- `SESSION.md` updated; estate-level items in `all_project_summary_git/JOURNAL.md`
