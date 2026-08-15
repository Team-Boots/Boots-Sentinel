# Handoff — bootssentinel.ai credibility page

**Branch:** `feat/credibility-page` · **Date:** 2026-08-15
**PRD:** `gov-projects/bootssentinel-website/PRD-credibility-page.md`

## What shipped

One static route (`/`) plus generated metadata routes. Every route prerenders
static; there is no server code, no database, no environment variable, and no
`"use client"` boundary anywhere in the tree.

```
Route (app)
┌ ○ /                      ├ ○ /icon.png          ├ ○ /robots.txt
├ ○ /_not-found            ├ ○ /opengraph-image.png└ ○ /sitemap.xml
├ ○ /apple-icon.png
```

Runtime dependencies: `next`, `react`, `react-dom`. Nothing else.

## Gate

`npm run gate` = lint → typecheck → copy guardrails → build. All green.

Lighthouse mobile against the production build: **Accessibility 100,
Best Practices 100, SEO 100** (50 audits passed, 0 failed). Performance is not
covered by that tool and should be re-measured against the deployed CDN rather
than a local `next start`.

Verified at 390px and 1440px: no horizontal overflow, H1 clamps correctly
between its 38px and 76px bounds, and both webfonts resolve rather than
falling back to system faces.

## Decisions worth knowing

**Deviation language is capture-and-flag, never entry-blocking.** The internal
brainstorming doc (`next-gen-regulated-preclinical-data-capture-platform.md`,
line 44) says the platform "blocks the entry." That contradicts the NSF concept
paper and is wrong on the regulation: blocking the record of an event that
occurred violates contemporaneity. The page states the correct behaviour
explicitly and it is the strongest credibility signal on the page. Do not let
this drift back.

**The `$50–$100 / 20+ minutes` figure is not used.** It traces to internal
strategy writing with no citation. An uncited dollar figure on a page whose
only job is credibility invites a question the page cannot answer. Replaced
with the mechanism — correcting a GLP record is a documented change, a reason
for change, and a review — which shows the same fluency without the exposure.

**One gold.** The accent is `#EBBA7F`, sampled from the logo dot. The
previously drafted `#D4A840` is retired; two visibly different golds on one
page reads as an error.

**The theme toggle is gone.** `create-next-app` shipped a `"use client"`
provider that flipped light/dark on the bare `d` key. Removed in the first
commit along with `next-themes`.

**Graph-paper grid, and exactly one animation.** The backdrop is an 88px
grid — matching the section rhythm, so the ruling aligns with the layout —
painted on a fixed `body::before` rather than via `background-attachment:
fixed`, which iOS Safari does not honour and which repaints on every scroll
frame.

The page has one moving element: a 3.2s pulse on the masthead development
indicator. It is deliberately not a particle field, molecule orbit, or DNA
helix — that vocabulary reads as a startup landing page to grant reviewers and
Study Directors, which is the exact failure mode the PRD's "explicit non-goal:
looking finished" is guarding against. The pulse is paired with an
"IN DEVELOPMENT" label so it means something honest rather than implying a live
system on a page about data integrity; label and dot are hidden together below
`sm` so an unlabelled dot never appears alone. `prefers-reduced-motion: reduce`
disables it, verified in the compiled CSS. Delete the indicator span in
`app/page.tsx` to remove all page motion.

**`<img>` over `next/image`** for the masthead mark: 14 KB static PNG at 48px,
and `next/image` would ship client JS and bill an image-optimization unit for
no measurable gain. The lint rule is disabled on that one line with the reason
inline.

## Copy guardrails

`scripts/check-copy-guardrails.sh` runs inside `npm run gate`. 27 forbidden
terms, matched case-insensitively with whole-word boundaries across `app/`,
`components/`, and `lib/`.

It has been negative-tested: injecting `Provantis`, `21 CFR Part 11 compliant`,
`SBIR`, `TAM`, `per seat`, `pricing`, and `UIC` produced 8 findings and a
non-zero exit. A guardrail that cannot fail is worse than no guardrail — if you
extend the list, re-run that test.

`SAM` is deliberately excluded: a whole-word match still risks colliding with
laboratory vocabulary, and `TAM` plus `market size` already cover the
market-sizing risk. Any term added must survive the same question — would it
fire on legitimate lab copy?

## SEO — what is and is not done

Done: `robots.txt` and `sitemap.xml` via App Router file conventions, canonical
tag, OpenGraph with an absolute image URL, Twitter card, semantic heading
order, and `Organization` + `WebSite` JSON-LD in `app/layout.tsx`.

The structured data exists for entity resolution, not decoration: it tells a
search engine that Boots Sentinel and Boots On The Ground AI are one
organisation, so a program officer searching either name reaches the same
place. Locality and region only — the registered address is a residence and
does not belong in a machine-readable public record.

**Lighthouse SEO 100 is not a ranking claim.** It measures crawlability
hygiene — that Google *can* read the page. Branded queries ("Boots Sentinel")
will resolve here once indexed. Competitive queries ("GLP data capture") will
not, and cannot without content depth this phase deliberately does not have.
Do not let anyone read the 100 as more than it is.

Not done, and needs Damara's accounts: Google Search Console and Bing
Webmaster Tools verification plus sitemap submission. That is what converts
"indexable" into "indexed", and it is the highest-value remaining SEO action.

## Follow-ups (not this phase)

1. Re-measure Lighthouse **performance** against the live CDN.
2. Point `bootssentinel.com`, `.tech`, `.company` at the canonical domain.
3. Apex vs `www` as canonical — currently apex 308s to `www`, which works but
   was never examined. `lib/site.ts` is the single place that encodes it.
4. Inverted logo variant for dark backgrounds (PRD Decision 1b). The white
   roundel currently reads as a bright disc on the navy field, which was the
   accepted trade for shipping.
5. UEI and woman-owned-company status are **not** on the page. Both are real
   credibility signals for federal readers, but SAM.gov entity validation was
   still in process as of 2026-08-11 and pointing reviewers at an incomplete
   registration cuts against the page's only goal. Add once validation
   completes — most naturally on the Past Performance page.
6. Waitlist (Supabase) — deferred to its own PRD.
