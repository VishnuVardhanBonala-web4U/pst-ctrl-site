"use client";

import { useEffect } from "react";
import Script from "next/script";
import { businessInfo } from "@/config/business-info";

type GoogleAnalyticsFunction = (command: string, eventName: string, details?: Record<string, string>) => void;

declare global {
  interface Window {
    gtag?: GoogleAnalyticsFunction;
  }
}

/** Which links we count, and the name each one gets in the Google Analytics report. */
const COUNTED_LINKS = [
  { startOfLink: "tel:", eventName: "call_click" },
  { startOfLink: "https://wa.me/", eventName: "whatsapp_click" },
];

/** Finds out which counted link (if any) was clicked. Works for clicks on the icon or text inside the link too. */
function findCountedLink(clickedElement: EventTarget | null) {
  if (!(clickedElement instanceof Element)) return null;

  const linkElement = clickedElement.closest("a");
  const link = linkElement?.getAttribute("href");
  if (!linkElement || !link) return null;

  const countedLink = COUNTED_LINKS.find(({ startOfLink }) => link.startsWith(startOfLink));
  return countedLink ? { eventName: countedLink.eventName } : null;
}

/**
 * Free visitor counting with Google Analytics. It also counts every tap on a Call or WhatsApp link
 * ("call_click", "whatsapp_click") with the page it happened on, so you can see which pages bring enquiries.
 * It does nothing until the Analytics ID is filled in (googleAnalyticsId in business-info.ts).
 */
export default function AnalyticsTracker() {
  const analyticsId = businessInfo.seo.googleAnalyticsId;

  useEffect(() => {
    if (!analyticsId) return;

    function countClick(event: MouseEvent) {
      const countedLink = findCountedLink(event.target);
      if (!countedLink || typeof window.gtag !== "function") return;

      window.gtag("event", countedLink.eventName, { page_path: window.location.pathname });
    }

    document.addEventListener("click", countClick);
    return () => document.removeEventListener("click", countClick);
  }, [analyticsId]);

  if (!analyticsId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} strategy="afterInteractive" />
      <Script id="google-analytics-setup" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${analyticsId}');`}
      </Script>
    </>
  );
}
