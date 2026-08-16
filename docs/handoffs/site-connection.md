# Handoff — connecting `/` and `/invite`

**Branch:** `claude/invite-page-redirect-j7l18m` · **Date:** 2026-08-16
**Follows:** `invite-page.md` (which shipped `/invite` with nothing linking to it)

## What shipped

Three routes out of the credibility page into the invite page, and one back.

| Where | Label | Destination |
| --- | --- | --- |
| `/` hero, above the fold | `Request early access →` | `/invite` |
| `/` Contact section | `Reserve your lab's spot` | `/invite#laboratories` |
| `/` Contact section | `Start a conversation` | `/invite#partners` |
| `/invite`, below the columns | `Read what we're building →` | `/` |

`components/CtaButton.tsx` is new and is now the only definition of the site's
button. Both pages draw from it, so they cannot drift into two slightly
different golds.

`npm run gate` green. Both routes still prerender static.

## Decisions worth knowing

**Two entry points, only one of them loud.** The buttons live in Contact, at
the foot of a page ~3065px tall — a reader convinced by the first screen should
not have to read to the end to act. But a gold button under the opening
paragraph turns a document into a landing page, which is the exact failure mode
the credibility page was built to avoid. So the hero gets a plain text link and
Contact gets the buttons.

**The hero link carries no fragment.** A reader two sentences into the page has
not said whether they are a lab or an investor; sorting them before they choose
is a guess that lands half of them in the wrong column. The Contact buttons do
carry fragments, because by then the reader has read the page and the button
they press *is* the answer.

**Button labels are the exact headings of the columns they land on.** A CTA
that renames its destination makes the reader think they clicked the wrong
thing. This is why the second button says "Start a conversation" rather than
"Schedule a consult" — same intent, but it matches the words that greet them on
arrival.

**`next/link` for internal routes, plain `<a>` for `mailto:`/`sms:`.**
`CtaButton` switches on `href.startsWith("/")`; handing a `mailto:` to the
router asks it to prefetch something it cannot fetch.

The first attempt used a plain `<a>` everywhere and suppressed the
`@next/next/no-html-link-for-pages` lint rule, on the reasoning that this site
ships zero client JavaScript. **That reasoning was false and the measurement
disproved it**: App Router already ships six chunks / ~612 KB uncompressed to
`/invite` regardless, and `next/link` adds three chunks / ~6 KB — about 1%, in
exchange for prefetch on the page's primary conversion click. There was no
zero-JS property to protect. Do not re-introduce the suppression without
re-running the measurement.

**The reveal stagger is now scoped to the `/invite` hero only.** This started as
a deep-link bug: `/invite#laboratories` jumps to a column whose 560ms reveal
delay has not elapsed, so the reader arrives at blank space and waits for
content that is already there.

The first fix was `.reveal:has(:target) { animation: none }`. It works on a cold
load and **does not work at all on the CTA click**, which is the case that
actually matters — `:target` does not re-evaluate during Next's client-side
navigation, verified in Chromium (`document.querySelector('.reveal:has(:target)')`
returns null after the router transition, and the column measured 0.08 opacity
on arrival).

Rather than patch harder, the animation came off everything below the hero. The
delays were buying nothing there anyway: on a cold landing the hero is 92svh, so
the columns are off-screen until the reader scrolls, and by then the stagger has
long finished playing to an empty room. Both failure modes disappear, and the
`:has()` rule was deleted rather than left as dead CSS.

**`scroll-mt-16` on both columns** so a fragment link lands with the column
heading clear of the viewport edge instead of jammed against it.

**~~`/invite` stays `noindex` and out of the sitemap.~~ REVERSED 2026-08-16 —
see `findable-and-trace.md`.** The argument here was that being linked from an
indexed page does not change that the page is thin and duplicative of `/`.
Damara's call went the other way: findable beats the conceit. Sitemap priority
0.8 against the root's 1.0 keeps `/` winning the branded query.

## Verified

Chromium, against the production build:

- Both Contact CTAs navigate and land with the target column at **opacity 1**
  (was 0.08 before the reveal was rescoped) and scrolled into view.
- Cold deep-link to `/invite#partners` renders fully painted.
- Return link lands on `/` with the credibility H1.
- Three exits from `/` at y≈671 (above the fold at 900px), y≈2640, y≈2640.
- Desktop: buttons side by side on one baseline. Mobile 390px: stacked,
  full-width, no horizontal overflow.

## Follow-ups

1. If a third audience or a third page appears, the Contact block becomes a
   list rather than a row — two buttons is the most that layout holds.
2. The `/invite` hero reveal still plays on client-side arrival from `/`. It
   reads as a page transition and looks fine, but if it ever feels slow, the
   delays are four inline `[animation-delay:*]` values in `app/invite/page.tsx`.
