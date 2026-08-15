import type { Metadata } from "next"
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google"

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

const SITE_URL = "https://www.bootssentinel.ai"
const TITLE = "Boots Sentinel — research execution for GLP preclinical studies"
const DESCRIPTION =
  "An AI-native research execution platform for GLP preclinical studies. " +
  "Capture and check study work at the point of action — at the bench, " +
  "before it becomes a permanent record."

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
      <body>{children}</body>
    </html>
  )
}
