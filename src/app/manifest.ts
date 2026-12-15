import type { MetadataRoute } from "next";
import { businessInfo } from "@/config/business-info";

// The website is built as plain files, so this file is created once, at build time.
export const dynamic = "force-static";

const SHORT_NAME_WORD_COUNT = 2;

/** "Safe Home Pest Control" becomes "Safe Home": the short name under the icon on a phone's home screen. */
function buildShortName(): string {
  return businessInfo.name.split(" ").slice(0, SHORT_NAME_WORD_COUNT).join(" ");
}

/**
 * Lets visitors add the website to their phone's home screen like an app,
 * and makes the browser bar match our colour. Available at /manifest.webmanifest
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: businessInfo.name,
    short_name: buildShortName(),
    description: `${businessInfo.seo.businessCategory} across India`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f766e",
    lang: "en-IN",
    categories: ["business", "home", "services"],
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
