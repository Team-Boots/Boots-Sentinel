import type { Metadata } from "next"
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google"

import { SITE_URL } from "@/lib/site"

import "./globals.css"

const fontDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
})

const fontBody = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

const fontLabel = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

const TITLE = "Boots Sentinel — research execution for GLP preclinical studies"
const DESCRIPTION =
  "An AI-native research execution platform for GLP preclinical studies. " +
  "Capture and check study work at the point of action — at the bench, " +
  "before it becomes a permanent record."

/**
 * Structured data. The job here is entity resolution, not decoration: it tells
 * a search engine that Boots Sentinel and Boots On The Ground AI are one
 * organisation, so a program officer who searches either name reaches the same
 * place.
 *
 * Locality and region only — no street address. The registered address is a
 * residence, and it does not belong in a machine-readable public record.
 */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Boots Sentinel",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: "damara@bootsagentai.com",
      description: DESCRIPTION,
      parentOrganization: {
        "@type": "Organization",
        name: "Boots On The Ground AI, LLC",
        url: "https://bootsagentai.com",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Aurora",
        addressRegion: "IL",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Boots Sentinel",
      description: DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Boots Sentinel",
  alternates: { canonical: "/" },
  authors: [{ name: "Boots On The Ground AI, LLC", url: "https://bootsagentai.com" }],
  creator: "Boots On The Ground AI, LLC",
  publisher: "Boots On The Ground AI, LLC",
  keywords: [
    "GLP",
    "preclinical",
    "toxicology",
    "research execution platform",
    "21 CFR Part 11",
    "ALCOA+",
    "SEND",
    "CDISC",
    "audit trail",
    "electronic data capture",
  ],
  openGraph: {
    type: "website",
    url: "/",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontLabel.variable}`}
    >
      <body>
        {children}
        {/* Escaping "<" is not paranoia about this literal — it is a habit
            worth keeping, so a future edit that interpolates anything cannot
            terminate the script tag early. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  )
}
