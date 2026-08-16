# Handoff — /invite (early-access page)

**Branch:** `claude/invite-page-redirect-j7l18m` · **Date:** 2026-08-16
**PRD:** `PRD_boots_sentinel_coming_soon.md`

## What shipped

One new static route, `/invite`. The credibility page at `/` is untouched.

```
Route (app)
┌ ○ /                      ├ ○ /icon.png            ├ ○ /robots.txt
├ ○ /_not-found            ├ ○ /invite              └ ○ /sitemap.xml
├ ○ /apple-icon.png        ├ ○ /opengraph-image.png
```

Still zero runtime dependencies beyond `next`, `react`, `react-dom`; still no
`"use client"` anywhere in the tree, no server code, no environment variable.

> **Amended 2026-08-16** (see `site-connection.md`): the tree now imports
> `next/link`, which is itself a client component, so "no `"use client"`
> anywhere in the tree" is true of what we author and no longer true of what we
> import. Measured cost: three chunks, ~6 KB uncompressed. Note also that this
> site was never "zero client JS" in the first place — App Router ships a
> ~612 KB uncompressed baseline whether or not anything opts in.

`npm run gate` = lint → typecheck → copy guardrails (27 terms, 0 violations) →
build. Green.

## The deliberate departure from the PRD: no form

The PRD specifies a Supabase-backed waitlist — `POST /api/waitlist`, a
`waitlist_signups` table, service-role key, duplicate handling, honeypot. None
of that is here, by decision: intake volume does not yet justify a database,
and a table nobody reads is worse than an inbox somebody does.

Both calls to action are `mailto:` links, with SMS offered alongside each.

The **segmentation survives the substitution**, which is the part worth
protecting. The two audiences get distinct subject lines —
`Boots Sentinel — laboratory early access` and
`Boots Sentinel — partner introduction` — so lab and partner traffic can still
be told apart, by mail filter now and by backfill later. The body arrives
pre-seeded with the same fields the form would have collected (organization,
role, study types), so the shape of the data does not change when the table
lands; only where it is written down does.

## Decisions worth knowing

**~~The page is `noindex, nofollow` and absent from the sitemap.~~ REVERSED
2026-08-16 — see `findable-and-trace.md`.** The original reasoning: the page
opens with "You weren't supposed to find this yet", which a search result
undoes in one line, and it is thin enough that indexing it would split the
branded query rather than strengthen it. Damara chose reach over the conceit.
It is now `index, follow`, carries a canonical tag, and is listed in the
sitemap.

**`buildMailto()` percent-encodes spaces.** `URLSearchParams` renders a space
as `+`, which is correct for a form body and wrong in a `mailto:` — RFC 6068
wants percent-encoding, and mail clients render the `+` literally, so the
subject arrives reading "Boots+Sentinel". The fixup lives in `lib/site.ts`
with the reason inline. If you add a third audience, go through that helper.

**The phone number exists in two forms.** `CONTACT_SMS_HREF` is E.164
(`sms:+16304499288`) because that is what dialers parse without guessing at a
country; `CONTACT_SMS_DISPLAY` is the grouped US form. The digits are rendered
as visible text rather than hidden behind the word "text", because `sms:` does
nothing on most desktops and a reader on a laptop needs to be able to read the
number and pick up their phone.

**One line names the destination before it is clicked.** "Both buttons open a
message to damara@bootsagentai.com" sets the expectation that a mail client is
about to open, and doubles as the fallback for a browser with no mail client
wired up — a dead `mailto:` is the only way this page can fail silently.

**Two animations, both one-shot, neither on `/`.** A staggered reveal on the
hero and column block, and the signature trace under the H1: a flat line runs
left to right, throws one upward deviation, and takes a gold ring on it. It
draws once and never loops — a looping deviation reads as an alarm nobody
clears. This is a different register from the credibility page, which keeps its
single 3.2s pulse and gains nothing here.

Under `prefers-reduced-motion: reduce` all three are cancelled outright rather
than left to the global catch-all. The catch-all collapses `animation-duration`
but not `animation-delay`, so a 1.8s-delayed element would have sat invisible
for 1.8s and then popped — motion removed, content withheld. Verified in
Chromium with reduced motion forced: `document.getAnimations().length === 0` on
first paint, trace fully drawn, ring visible, every `.reveal` at opacity 1.

**~~`pathLength={1}` on the trace path~~ REVERSED 2026-08-16 — see
`findable-and-trace.md`.** It normalised the dash maths to a 0–1 range so the
geometry could be retuned without touching the keyframes. Elegant, and not
portable: paired with `vector-effect: non-scaling-stroke` it produced a line
that stalls part-drawn outside Blink. The dash lengths are now literal user
units. The ring's 1.8s delay is unchanged and still derived: the blip sits ~40%
along the path, and 0.7s + (2.4s × 0.4) ≈ 1.66s. Move the blip, move the
delay.

**One gold, still.** `#EBBA7F` from the existing token. The PRD's `#D4A840`
stays retired — the reasoning in the credibility-page handoff has not changed.

**The mobile divider is a full-width hairline, not the PRD's 48px rule.** Every
other section break on this site is a full-width hairline; a short centered
rule on one page would read as an inconsistency rather than a detail.

## Verified

- 1440px and 390px: no horizontal overflow at either width.
- Keyboard-only pass: six focus stops in reading order (lab CTA → lab SMS →
  partner CTA → partner SMS → email → footer link), 2px gold ring on each.
- Rendered `mailto:` hrefs decode to the intended subject and body, `%20` for
  spaces and `%0A` for newlines.
- `<meta name="robots" content="noindex, nofollow">` present in the HTML.
  *(No longer true as of 2026-08-16 — the page is now `index, follow`.)*

## Follow-ups (not this phase)

1. **Supabase waitlist**, when volume earns it. The PRD's schema, honeypot, and
   duplicate-as-success UX are still the right design; keep the two subject
   lines as the `audience` discriminator so existing replies can be backfilled.
2. ~~Decide whether `/invite` ever becomes the root.~~ Partly settled in
   `site-connection.md`: the two pages are now linked in both directions, with
   `/` leading. Whether `/invite` should ever *become* the root is still open.
3. A dedicated OG image for `/invite`. It currently inherits the root card,
   which is correct but generic for a link shared into a DM.
4. ~~Nothing links here.~~ Resolved — see `site-connection.md`.
