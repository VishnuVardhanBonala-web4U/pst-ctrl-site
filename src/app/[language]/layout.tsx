import type { Metadata, Viewport } from "next";
import { Noto_Sans_Telugu, Poppins } from "next/font/google";
import AnalyticsTracker from "@/components/layout/AnalyticsTracker";
import BackToTopButton from "@/components/layout/BackToTopButton";
import FloatingContactButtons from "@/components/layout/FloatingContactButtons";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ScrollReveal from "@/components/layout/ScrollReveal";
import JsonLd from "@/components/seo/JsonLd";
import { businessInfo } from "@/config/business-info";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { buildBusinessSchema, buildWebsiteSchema } from "@/utils/structured-data";
import { supportedLanguages } from "@/translations/languages";
import "../globals.css";

// English and Hindi letters. Poppins is a friendly, clear font that many Indian business websites use, and it has both.
// To try another font, change the name here and in the import at the top (any Google font works).
const englishFont = Poppins({
  variable: "--font-english",
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Telugu letters. Downloaded only when a page really shows Telugu text.
const teluguFont = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  preload: false,
});

/** Tells Next.js which languages to build as separate pages (/en/, /hi/, /te/). */
export function generateStaticParams() {
  return supportedLanguages.map((language) => ({ language }));
}

/** Website address that short paths (like the share picture) are added to. Each page sets its own title and description. */
export const metadata: Metadata = {
  metadataBase: new URL(businessInfo.websiteUrl),
  applicationName: businessInfo.name,
  authors: [{ name: businessInfo.name, url: businessInfo.websiteUrl }],
  creator: businessInfo.name,
  publisher: businessInfo.name,
  category: businessInfo.seo.businessCategory,
  referrer: "origin-when-cross-origin",
  // Lets phones turn the phone number, email and address on our pages into tap-to-use links.
  formatDetection: { telephone: true, email: true, address: true },
  // Proves to Google and Bing that this website is ours (codes are set in business-info.ts).
  verification: {
    google: businessInfo.seo.googleSiteVerification || undefined,
    other: businessInfo.seo.bingSiteVerification
      ? { "msvalidate.01": businessInfo.seo.bingSiteVerification }
      : undefined,
  },
};

/** Makes phones show the page at real size, and lets the bottom bar sit above the iPhone home line. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f766e",
};

export default async function LanguageLayout({ children }: LayoutProps<"/[language]">) {
  const currentLanguage = await getCurrentLanguage();
  const translations = await getTranslations();
  const fontClassNames = `${englishFont.variable} ${teluguFont.variable}`;

  return (
    <html lang={currentLanguage} className={`${fontClassNames} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip">
        {/* Hidden until a keyboard user presses Tab. Jumps over the menu straight to the page content. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand-800 focus:shadow-lg"
        >
          {translations.common.skipToContent}
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        <JsonLd data={buildBusinessSchema(currentLanguage, translations.pageInfo.description)} />
        <JsonLd data={buildWebsiteSchema(currentLanguage)} />
        <Header />
        <div id="main-content" className="flex flex-1 flex-col">
          {children}
        </div>
        <Footer />
        <FloatingContactButtons />
        <ScrollReveal />
        <BackToTopButton label={translations.common.backToTop} />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
