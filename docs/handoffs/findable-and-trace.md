# Handoff — `/invite` findable, trace hardened, masthead added

**Branch:** `claude/invite-page-redirect-j7l18m` · **Date:** 2026-08-16
**Follows:** `invite-page.md`, `site-connection.md` (this reverses decisions in both)

Three fixes, all reported by Damara after `/invite` went live.

## 1. `/invite` is now indexable

Reversal of a decision documented twice. `robots` flips to `index, follow`,
`alternates.canonical` is added (now required — with the page indexable,
`/invite` and `/invite#laboratories` must resolve to one URL rather than
competing), and the route joins `app/sitemap.ts`.

Sitemap priority is **0.8 against the root's 1.0**, on purpose. Both pages
answer the branded query "Boots Sentinel" and `/` should keep winning it: `/`
carries the substance, `/invite` is the call to action. Indexing the teaser
should widen the funnel, not outrank the argument.

The original reasoning — that a search result undoes "You weren't supposed to
find this yet", and that a thin page splits the branded query — was a trade,
not a fact, and the trade was Damara's to make.

## 2. The trace animation stalling part-drawn

**Reported:** the line under the H1 "stops half way thru".

**Not reproduced in Chromium.** Measured across every path — cold load,
client-side navigation from `/`, and back/forward — the animation ran to
completion each time: `stroke-dashoffset` reached 0, the animation reported
`finished`, and a pixel scan of the rendered SVG found 800/840 columns painted
across the full span with **no internal gaps**. WebKit could not be tested;
`playwright install webkit` is blocked by the agent proxy in this environment,
and production is unreachable from here for the same reason.

**Fixed anyway, because the mechanism was identifiable.** The path carried both
`pathLength="1"` (to normalise dash maths to a 0–1 range) and
`vector-effect: non-scaling-stroke`. That pairing is the one part of this page
that cannot be trusted across engines: `pathLength` normalisation of
`stroke-dasharray` is applied inconsistently outside Blink, and
`non-scaling-stroke` compounds it by moving stroke geometry into screen space.
A dash length resolved against the wrong coordinate system is exactly how a
line-draw stalls short — which is the reported symptom.

Both are gone. `stroke-dasharray` / `stroke-dashoffset` are now the literal
geometric length in viewBox user units:

```
154 + √(7² + 12²) + √(7² + 12²) + 232 = 413.8  →  414
```

This is the ordinary SVG line-draw technique and every engine agrees on it.
Dropping `non-scaling-stroke` means the 1px stroke now scales with the SVG —
at 390px that is 0.855px instead of 1px, which is not perceptible and is a fair
trade for a line that actually finishes.

Remeasure `TRACE_LENGTH` in `globals.css` if the path `d` ever changes; the
comment in both files says so.

Reduced motion also had to change: `animation: none` alone would have left a
414-unit dash pattern in place, so the override now sets
`stroke-dasharray: none` as well as `stroke-dashoffset: 0`.

**Still open:** if the line still stalls for you, it is engine-specific and I
need the browser and OS to go further. Chromium here is clean.

## 3. No way back from `/invite`

`site-connection.md` added `Read what we're building →` below the columns, and
that was not enough — it sits at the bottom of a long page, and it reads as
"tell me more", not "go back". `/invite` had no masthead at all.

`components/Wordmark.tsx` is new and is now the logo-plus-name for both pages.
Pass `href` to make it navigate: `/` renders it inert (a link to the page you
are already on is noise), `/invite` points it home. The top-left mark is the
one navigation convention every visitor already knows.

The hero's `min-h` drops from `92svh` to `78svh` to make room, so it still
resolves to roughly one screen. The bottom text link stays — the masthead is
"go back", the text link is "tell me more", and they are different intents.

## Verified (Chromium, production build)

- `<meta name="robots" content="index, follow">` and
  `<link rel="canonical" href="https://www.bootssentinel.ai/invite">` in the
  served HTML; `/invite` present in `sitemap.xml`.
- Trace reaches `stroke-dashoffset: 0`, state `finished`, full span painted,
  no internal gaps.
- Reduced motion: `dasharray=none`, `offset=0`, ring visible, 0 animations.
- Masthead on `/invite` navigates to `/`; masthead on `/` contains no links.
- 390px: no horizontal overflow.

## Follow-ups

1. Submit the sitemap to Google Search Console and Bing Webmaster Tools. Now
   that `/invite` is indexable this is what actually converts it from
   "crawlable" to "indexed", and it still needs Damara's accounts.
2. A dedicated OG image for `/invite`; it still inherits the root card.
3. Cross-engine check of the trace on real Safari — cannot be done from this
   environment.
