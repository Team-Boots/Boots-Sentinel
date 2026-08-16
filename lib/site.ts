/**
 * Canonical origin. The apex 308-redirects to www, so www is the target.
 *
 * Deliberately a hardcoded constant, not an env var: this phase ships with
 * zero environment variables, and a canonical URL that can differ per
 * environment is a canonical URL that will eventually be wrong in production.
 */
export const SITE_URL = "https://www.bootssentinel.ai"

/**
 * Where every call to action on the site lands. Until a waitlist table exists,
 * intake is a human reading an inbox — so the address is load-bearing and
 * belongs in exactly one place.
 */
export const CONTACT_EMAIL = "damara@bootsagentai.com"

/**
 * SMS, in two forms on purpose. The href is E.164 because that is the shape
 * dialers and messaging apps parse without guessing at a country; the display
 * string is the grouped form a US reader recognises at a glance.
 */
export const CONTACT_SMS_HREF = "sms:+16304499288"
export const CONTACT_SMS_DISPLAY = "630-449-9288"

/**
 * Build a `mailto:` that arrives pre-addressed with a subject and a short set
 * of field prompts — the segmentation and the intake fields a form would have
 * captured, carried by the subject line and the body instead of a database.
 *
 * `URLSearchParams` encodes a space as `+`, which is correct for form bodies
 * and wrong here: mail clients render it literally, so a subject line arrives
 * reading "Boots+Sentinel". RFC 6068 wants percent-encoding, hence the fixup.
 */
export function buildMailto(subject: string, bodyLines: readonly string[]): string {
  const query = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  })

  return `mailto:${CONTACT_EMAIL}?${query.toString().replace(/\+/g, "%20")}`
}
