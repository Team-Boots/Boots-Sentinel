import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-08-15"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      // Lower priority than `/`, deliberately. Both pages answer the branded
      // query, and `/` is the one that should win it — it carries the
      // substance, while this is the call to action.
      url: `${SITE_URL}/invite`,
      lastModified: new Date("2026-08-16"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]
}
