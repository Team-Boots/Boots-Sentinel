import Link from "next/link"

import { CtaButton } from "@/components/CtaButton"
import { CONTACT_EMAIL } from "@/lib/site"

// Asymmetric on purpose: more space above the rule than below it, so the
// hairline reads as introducing the section beneath rather than floating in
// the gap between two. Both values stay tied to the 88px backdrop grid.
const SECTION = "mt-12 border-t border-hairline pt-8 md:mt-[88px] md:pt-[44px]"
const LABEL =
  "font-label text-[12px] tracking-[0.25em] text-accent uppercase"
const ITEM = "mt-7 first:mt-8"

export default function Page() {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-16 md:py-24">
      <header className="flex items-center gap-4">
        {/* Decorative: the wordmark beside it already carries the name. */}
        {/* Plain <img> on purpose. next/image ships client JS and bills an
            image-optimization unit; this mark is a 14 KB static PNG rendered
            at 48px. The page is required to ship zero client JS. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 shrink-0"
        />
        <span className="font-label text-[13px] tracking-[0.25em] uppercase">
          Boots Sentinel
        </span>

        {/* Honest status, not a fake liveness light: the pulse is labelled
            with what it actually means. Remove this whole span to kill the
            page's only animation. */}
        {/* Hidden entirely below sm rather than dropping just the label: an
            unlabelled pulsing dot reads as a liveness indicator, which is the
            one thing this must not imply. Label and dot travel together. */}
        <span className="ml-auto hidden items-center gap-2.5 sm:flex">
          <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
            <span className="capture-pulse absolute inline-flex size-full rounded-full bg-accent" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          <span className="font-label text-[10px] tracking-[0.2em] text-muted uppercase">
            In development
          </span>
        </span>
      </header>

      <main>
        <h1 className="mt-14 font-display text-[clamp(38px,6.5vw,76px)] leading-[1.06] font-semibold text-balance md:mt-20">
          An AI-native research execution platform for GLP preclinical studies.
        </h1>

        <p className="mt-8 text-[19px] leading-[1.55] text-pretty">
          Capture and check study work at the point of action — at the bench,
          before it becomes a permanent record.
        </p>

        {/* The buttons that matter live in Contact, at the foot of a page
            around 2900px tall — a reader who is convinced by the first screen
            should not have to read to the end to act on it. Deliberately a
            text link and not a second pair of buttons: the page's job is still
            to be read, and a gold button under the first paragraph would turn
            it into a landing page. No fragment, so the reader picks their own
            column rather than being sorted before they have said anything. */}
        <p className="mt-8">
          <Link
            href="/invite"
            className="border-b border-hairline pb-0.5 text-accent transition-colors hover:border-accent"
          >
            Request early access →
          </Link>
        </p>

        <section className={SECTION}>
          <h2 className={LABEL}>The problem</h2>
          <p className={ITEM}>
            Bench work gets recorded twice: once by hand, once into a database.
            Every transcription is an opportunity for error, and in a GLP
            environment correcting one is not an edit. It is a documented
            change, a reason for change, and a review.
          </p>
          <p className={ITEM}>
            Protocol deviations — a blood draw outside its window, a formulation
            past its stability limit — typically surface weeks later, during
            retrospective Quality Assurance review. By then the study is
            finished.
          </p>
          <p className={ITEM}>
            SEND dataset compilation runs on manual spreadsheet mapping and
            terminology translation, weeks of it, after the study is already
            done. Datasets that do not conform put a submission at risk of
            Refuse-to-File.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={LABEL}>The approach</h2>
          <p className={ITEM}>
            Hands-free capture at the bench, in the operator&apos;s own words,
            structured into protocol-bound fields as the work happens —
            preserving attribution and contemporaneity rather than
            reconstructing them afterward.
          </p>
          <p className={ITEM}>
            Deviation detection at the moment of entry. The event is always
            recorded as it occurred; the system annotates it with the deviation
            and the required reason for change. It flags and routes.{" "}
            <strong className="font-medium text-accent">
              It never blocks the record
            </strong>{" "}
            — blocking what actually happened would itself violate
            contemporaneity.
          </p>
          <p className={ITEM}>
            Audit-trail triage that classifies materiality across the complete
            change history, surfacing the consequential minority of events a
            reviewer needs to read. The full log is always preserved and
            available.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={LABEL}>Built for the record</h2>
          <p className={ITEM}>
            Built for 21 CFR Part 11 environments and designed for GLP
            workflows, with ALCOA+ at the point of action.
          </p>
          <p className={ITEM}>
            Every agent action is deterministically bound to an append-only
            audit record. The system may assert only what it can cite to the
            governing protocol or standard operating procedure. Models are
            frozen in production under formal change control, with complete
            decision logs.
          </p>
          <p className={ITEM}>
            No generated output enters the regulated record without human
            review. The Study Director signs. Always.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={LABEL}>Who it is for</h2>
          <p className={ITEM}>
            Small and mid-sized contract research organizations, academic
            toxicology centers, and government testing laboratories — the long
            tail that still runs on paper, spreadsheets, and disconnected
            instruments because the enterprise suites cost too much and take too
            long to stand up.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={LABEL}>Contact</h2>
          <p className={ITEM}>
            Boots Sentinel is early and in active development. If you run GLP
            studies and this maps to problems you have, we would like to hear
            from you.
          </p>
          {/* Two intents, two destinations. Each label is the exact heading of
              the column it lands on, so the button and the page agree word for
              word — a CTA that renames its destination makes the reader think
              they clicked the wrong thing. */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <CtaButton href="/invite#laboratories">
              Reserve your lab&apos;s spot
            </CtaButton>
            <CtaButton href="/invite#partners">Start a conversation</CtaButton>
          </div>

          {/* Kept below the buttons rather than replaced by them. A Study
              Director who would rather write a real email than click through
              a funnel is exactly the reader this page is for. */}
          <p className="mt-7 text-[15px] text-muted">
            Or write directly:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="border-b border-hairline pb-0.5 text-accent transition-colors hover:border-accent"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </main>

      <footer className="mt-12 border-t border-hairline pt-8 text-[14px] text-muted md:mt-[88px] md:pt-[44px]">
        <p>
          Boots Sentinel · A Boots On The Ground AI initiative ·{" "}
          <a
            href="https://bootsagentai.com"
            className="transition-colors hover:text-ink"
          >
            bootsagentai.com
          </a>
        </p>
        <p className="mt-2">Boots On The Ground AI, LLC · Aurora, Illinois</p>
        {/* Full --muted, no alpha: at 70% this drops to ~3.9:1 and fails AA. */}
        <p className="font-label mt-6 text-[11px] leading-[1.8] tracking-[0.18em] text-muted uppercase">
          Doc no. BSN-WEB-001 · Rev A · Effective 2026-08 · Uncontrolled when
          printed
        </p>
      </footer>
    </div>
  )
}
