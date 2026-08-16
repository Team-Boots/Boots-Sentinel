import type { Metadata } from "next"
import Link from "next/link"

import { CtaButton } from "@/components/CtaButton"
import { Wordmark } from "@/components/Wordmark"
import {
  buildMailto,
  CONTACT_EMAIL,
  CONTACT_SMS_DISPLAY,
  CONTACT_SMS_HREF,
} from "@/lib/site"

const TITLE = "Boots Sentinel — early access"
const DESCRIPTION = "Early access for laboratories, study teams, and partners."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  /**
   * Indexable, on Damara's call (2026-08-16). This route previously carried
   * `noindex` on the reasoning that the "You weren't supposed to find this yet"
   * conceit is undone by a search result, and that a thin page duplicative of
   * `/` would split the branded query. That trade is hers to make, and reach
   * won out.
   *
   * A canonical tag is now correct and required: with the page indexable,
   * `/invite` and `/invite#laboratories` must resolve to one URL rather than
   * competing. The route is also listed in `app/sitemap.ts`.
   */
  alternates: { canonical: "/invite" },
  openGraph: {
    type: "website",
    url: "/invite",
    siteName: "Boots Sentinel",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
}

/**
 * The intake fields a Supabase-backed form would have captured, carried in the
 * body of the mail instead. Keeping the two audiences on distinct subject lines
 * preserves the lab-vs-partner segmentation by hand until the table exists.
 */
const LAB_HREF = buildMailto("Boots Sentinel — laboratory early access", [
  "Organization:",
  "Your role (Study Director, QA, lab operations, other):",
  "Study types you run:",
  "",
  "Anything else worth knowing:",
])

const PARTNER_HREF = buildMailto("Boots Sentinel — partner introduction", [
  "Organization:",
  "Your role:",
  "What you would like to discuss:",
])

const LABEL = "font-label text-[12px] tracking-[0.25em] text-accent uppercase"

function Channel({
  id,
  label,
  heading,
  body,
  ctaLabel,
  ctaHref,
  className,
}: {
  id: string
  label: string
  heading: string
  body: string
  ctaLabel: string
  ctaHref: string
  className: string
}) {
  return (
    // `scroll-mt-16` so a deep link from the credibility page lands with the
    // column heading clear of the viewport edge rather than jammed against it.
    <section id={id} className={`flex scroll-mt-16 flex-col ${className}`}>
      <h2 className={LABEL}>{label}</h2>
      <p className="mt-6 font-display text-[30px] leading-[1.15] font-semibold">
        {heading}
      </p>
      <p className="mt-4 text-[16px] leading-[1.6] text-pretty text-muted">
        {body}
      </p>

      {/* `mt-auto` against a stretched grid row: the two bodies wrap to
          different heights, and two gold buttons sitting a line apart reads as
          a layout bug. Pinning both to the bottom of the row aligns them. */}
      <div className="mt-auto pt-8">
        <CtaButton href={ctaHref}>{ctaLabel}</CtaButton>

        {/* The digits are rendered as text rather than hidden behind the verb:
            `sms:` does nothing on most desktops, so a reader on a laptop needs
            to be able to read the number and pick up their phone. */}
        <p className="mt-5 text-[14px] text-muted">
          Or text{" "}
          <a
            href={CONTACT_SMS_HREF}
            className="border-b border-hairline pb-0.5 text-accent transition-colors hover:border-accent"
          >
            {CONTACT_SMS_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  )
}

export default function InvitePage() {
  return (
    <div className="mx-auto max-w-[960px] px-6 pb-16 md:pb-24">
      {/* The way out. This page opens on a teaser that says almost nothing
          about the product, so a reader arriving on a shared link needs a
          route to the page that does — and the top-left mark is the one
          navigation convention every visitor already knows. The text link
          below the columns stays as well: this one is "go back", that one is
          "tell me more", and they are not the same intent. */}
      <header className="pt-10">
        <Wordmark href="/" />
      </header>

      <main>
        {/* Was `min-h-[92svh]`; trimmed to leave room for the masthead so the
            hero still resolves to roughly one screen. */}
        <div className="flex min-h-[78svh] flex-col justify-center py-16 text-center">
          <p className="reveal font-label text-[11px] tracking-[0.3em] text-muted uppercase">
            Restricted access · Controlled document
          </p>

          <div className="reveal mt-12 [animation-delay:140ms]">
            <p className="font-display text-[17px] italic text-muted">
              You weren&apos;t supposed to find this yet.
            </p>
            <p className="mt-1 font-display text-[17px] italic text-muted">
              But since you&apos;re here — let&apos;s put it on the record…
            </p>
          </div>

          <h1 className="reveal mt-9 font-display text-[clamp(44px,7.5vw,92px)] leading-[1.05] font-semibold text-balance [animation-delay:280ms]">
            Something vigilant is entering{" "}
            <em className="text-accent italic">the record.</em>
          </h1>

          {/* Signature motif: a flat trace runs left to right, throws one
              upward deviation, and takes a ring on it — Sentinel catching the
              deviation. Decorative, so it is hidden from assistive tech; the
              headline above already says the thing this is illustrating. */}
          <div className="mt-10 flex justify-center" aria-hidden="true">
            <svg
              viewBox="0 0 400 24"
              fill="none"
              className="h-6 w-full max-w-[400px] overflow-visible"
            >
              {/* No `pathLength`, and no `vector-effect` on the dashed path.
                  Both were here, and the combination is the one thing on this
                  page that cannot be trusted across engines: `pathLength`
                  normalisation of `stroke-dasharray` is applied inconsistently
                  outside Blink, and `non-scaling-stroke` compounds it by moving
                  stroke geometry into screen space. Between them the line can
                  stall part-drawn. The dash lengths in globals.css are plain
                  user units measured off this exact `d`, which every engine
                  agrees on.

                  If `d` changes, remeasure:
                  154 + √(7²+12²) + √(7²+12²) + 232 = 413.8, rounded to 414. */}
              <path
                d="M0 17 H154 L161 5 L168 17 H400"
                stroke="var(--color-hairline)"
                strokeWidth={1}
                className="trace-line"
              />
              <circle
                cx={161}
                cy={5}
                r={3.5}
                stroke="var(--color-accent)"
                strokeWidth={1}
                className="trace-ring"
              />
            </svg>
          </div>

          <p className="reveal mt-10 font-display text-[19px] italic text-muted [animation-delay:420ms]">
            Early access for laboratories, study teams, and partners.
          </p>
        </div>

        <div className="grid border-t border-hairline pt-12 md:grid-cols-2 md:pt-16">
          <Channel
            id="laboratories"
            label="For laboratories"
            heading="Reserve your lab's spot."
            body="A limited pilot cohort begins with select GLP toxicology labs. Get your studies in queue."
            ctaLabel="Join the queue"
            ctaHref={LAB_HREF}
            className="md:pr-16"
          />
          <Channel
            id="partners"
            label="For partners & investors"
            heading="Start a conversation."
            body="Introductions with the founder, by request."
            ctaLabel="Send request"
            ctaHref={PARTNER_HREF}
            className="mt-12 border-t border-hairline pt-12 md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-16"
          />
        </div>

        {/* Says what the buttons do before they are pressed, and carries the
            plain address for anyone whose browser has no mail client wired up.
            A dead `mailto:` is the one way this page can fail silently, and it
            costs one line to make that impossible. */}
        <p className="mt-14 text-center text-[15px] text-muted">
          Both buttons open a message to{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="border-b border-hairline pb-0.5 text-accent transition-colors hover:border-accent"
          >
            {CONTACT_EMAIL}
          </a>
        </p>

        {/* The way back. This page is a teaser and says almost nothing about
            what the product does; a reader who arrives on a shared link and
            wants the substance needs somewhere to go that is not the back
            button. */}
        <p className="mt-6 text-center text-[15px]">
          <Link
            href="/"
            className="border-b border-hairline pb-0.5 text-accent transition-colors hover:border-accent"
          >
            Read what we&apos;re building →
          </Link>
        </p>
      </main>

      <footer className="mt-16 border-t border-hairline pt-10 text-center text-[14px] text-muted md:mt-24">
        <p className="font-label text-[13px] tracking-[0.25em] text-ink uppercase">
          Boots Sentinel
        </p>
        <p className="mt-4">
          A Boots On The Ground AI initiative ·{" "}
          <a
            href="https://bootsagentai.com"
            className="transition-colors hover:text-ink"
          >
            bootsagentai.com
          </a>
        </p>
        {/* Full --muted, no alpha: at 70% this drops to ~3.9:1 and fails AA. */}
        <p className="font-label mt-8 text-[11px] leading-[1.8] tracking-[0.18em] text-muted uppercase">
          Doc no. BSN-CS-001 · Rev A · Effective 2026 · Uncontrolled when
          printed
        </p>
      </footer>
    </div>
  )
}
