import type { MetadataRoute } from "next";
import { businessInfo } from "@/config/business-info";
import { buildAbsoluteUrl } from "@/utils/seo";

// The website is built as plain files, so this file is created once, at build time.
export const dynamic = "force-static";

/**
 * Tells search engines what they may visit, and where the sitemap is. Available at /robots.txt
 * When isIndexingAllowed is off (NEXT_PUBLIC_ALLOW_INDEXING=false) every search engine is asked to stay away.
 */
export default function robots(): MetadataRoute.Robots {
  if (!businessInfo.isIndexingAllowed) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    // The preview page is only for us while building. Delete it before going live, then remove the "disallow" line.
    rules: { userAgent: "*", allow: "/", disallow: "/*/components-preview/" },
    sitemap: buildAbsoluteUrl("/sitemap.xml"),
  };
}
