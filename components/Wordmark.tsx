import Link from "next/link"

/**
 * Logo mark plus name, shared by both mastheads so they cannot drift.
 *
 * Pass `href` to make it navigate. On `/` it is inert — a link to the page you
 * are already on is noise. On `/invite` it points home, and it is the reason
 * that page now has a way out: a reader who arrives on a shared link and wants
 * to know what the product actually does had nothing but the back button, and
 * a logo in the top-left is the one navigation convention every visitor
 * already knows.
 *
 * Plain <img> on purpose, matching the credibility page: next/image ships
 * client JS and bills an image-optimization unit, and this mark is a 14 KB
 * static PNG rendered at 48px.
 */
export function Wordmark({ href }: { href?: string }) {
  const content = (
    <>
      {/* Decorative: the wordmark beside it already carries the name. */}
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
    </>
  )

  if (!href) {
    return <div className="flex items-center gap-4">{content}</div>
  }

  return (
    <Link
      href={href}
      className="flex items-center gap-4 transition-colors hover:text-accent"
    >
      {content}
    </Link>
  )
}
