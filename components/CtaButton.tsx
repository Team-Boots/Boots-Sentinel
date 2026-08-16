import Link from "next/link"

/**
 * The site's one button. Both pages draw from here so the credibility page and
 * the invite page cannot drift into two slightly different golds or two
 * slightly different tracking values.
 *
 * An anchor, never a `<button>`: every use is navigation — to another route,
 * to a `mailto:`, to an `sms:`. A `<button>` would take the wrong role, lose
 * middle-click and open-in-new-tab, and need JavaScript to do anything at all.
 */
export function CtaButton({
  href,
  children,
  className = "",
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const classes =
    "inline-flex items-center justify-center border border-accent px-6 py-3 " +
    "text-center font-label text-[13px] tracking-[0.22em] text-accent uppercase " +
    "transition-colors duration-150 hover:bg-accent hover:text-bg " +
    className

  /**
   * `mailto:` and `sms:` are not routes — handing them to `next/link` asks the
   * router to prefetch something it cannot fetch. Only in-app paths get `Link`.
   *
   * Measured before choosing: `Link` adds three chunks and ~6 KB uncompressed
   * against a ~612 KB App Router baseline that ships whether this site uses it
   * or not. That is roughly 1%, and it buys prefetch on the page's primary
   * conversion click, so the framework default wins over a hand-rolled `<a>`
   * and a lint suppression.
   */
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {children}
    </a>
  )
}
