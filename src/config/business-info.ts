/**
 * Live website address, used for canonical links, the sitemap, language links, share previews and Google data.
 * It is found automatically on every build, in this order:
 *   1. NEXT_PUBLIC_SITE_URL: set it yourself in Netlify (Site settings > Environment variables) if you ever want to force an address.
 *   2. URL: Netlify fills this in by itself on every build. It is always the MAIN address of the site:
 *      the free "xxxx.netlify.app" address now, and your own domain automatically after you connect one.
 *   3. The placeholder below, only when running on your own computer.
 * So when the address changes, just build again (one click in Netlify) and every SEO link updates by itself.
 */
const websiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "https://www.example.com"
).replace(/\/$/, "");

/**
 * Search engines (Google, Bing) may list the website only when this is on.
 * It is ON by default (changed 2026-12-13), so no Netlify setting is needed.
 * To hide the website from search again, build with NEXT_PUBLIC_ALLOW_INDEXING=false
 * (in Netlify: Site configuration > Environment variables, then deploy again).
 */
const isIndexingAllowed = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

/**
 * Google may show star ratings ONLY when they come from real customers. Made-up ratings can get the website punished.
 * Keep this "false" while the reviews in src/data/testimonials.ts are dummy. Turn it to "true" after replacing them with real ones.
 */
const areReviewsReal = false;

/**
 * All business details in ONE place.
 * DUMMY DATA: replace with the real details once collected.
 */
export const businessInfo = {
  name: "Safe Home Pest Control",

  websiteUrl,
  isIndexingAllowed,
  areReviewsReal,

  contact: {
    // Digits only, with country code (no "+" or spaces). Used in call and WhatsApp links.
    phoneNumber: "919347275892",
    phoneNumberForDisplay: "+91 93472 75892",
    whatsAppNumber: "919347275892",
    email: "info@example.com",
    instagramUsername: "safehomepestcontrol",
    facebookPageUrl: "https://facebook.com/example",
    youTubeChannelUrl: "https://youtube.com/@example",
    // Free key from web3forms.com: enter your email address there and they send you the key.
    // It is meant to be public, so it is safe to keep in the website code.
    enquiryFormAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  },

  address: {
    street: "12-3-456, Main Road",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500001",
    countryCode: "IN",
    // Region code Google uses for local search: country-state, e.g. IN-TG (Telangana), IN-AP, IN-MH, IN-KA.
    regionCode: "IN-TG",
    // From Google Maps: Share > Embed a map > copy only the "src" link
    googleMapEmbedUrl: "https://www.google.com/maps?q=Hyderabad&output=embed",
    googleMapUrl: "https://maps.google.com/?q=Hyderabad",
  },

  // Exact spot of the office, so Google can show you in "near me" searches.
  // Get it from Google Maps: right-click your office > the first line shows the two numbers. DUMMY DATA.
  geo: { latitude: 17.385, longitude: 78.4867 },

  // Price level shown by Google: "₹" cheap, "₹₹" medium, "₹₹₹" expensive.
  priceRange: "₹₹",

  // One block for each group of days. Inside it, add one slot for each time the office is open that day
  // (for example a morning slot and an evening slot). They are shown in this order on the website.
  // "googleFormat" is the same slot in the way Google understands (e.g. "Mo-Fr 09:00-18:00"). Keep both the same.
  // DUMMY DATA: replace with the real hours.
  workingHours: [
    {
      days: "Mon – Fri",
      slots: [
        { time: "8:00 AM – 1:00 PM", googleFormat: "Mo-Fr 08:00-13:00" },
        { time: "3:00 PM – 9:00 PM", googleFormat: "Mo-Fr 15:00-21:00" },
      ],
    },
    {
      days: "Saturday",
      slots: [
        { time: "8:00 AM – 2:00 PM", googleFormat: "Sa 08:00-14:00" },
        { time: "4:00 PM – 8:00 PM", googleFormat: "Sa 16:00-20:00" },
      ],
    },
    {
      days: "Sunday",
      slots: [{ time: "8:00 AM – 6:00 PM", googleFormat: "Su 08:00-18:00" }],
    },
  ],

  // Picture shown when a page link is shared on WhatsApp or Instagram.
  // Add the image file (1200 x 630 pixels) to the `public/images` folder with this name.
  shareImagePath: "/images/share-image.jpg",
  startedInYear: 2015,

  // Extra details for search engines.
  seo: {
    // Free codes from Google Search Console and Bing Webmaster Tools (see SEO-CHECKLIST.md). Leave empty until you have them.
    googleSiteVerification: "",
    bingSiteVerification: "",
    // Free visitor counting: analytics.google.com > Admin > Data streams > your website > "Measurement ID" (looks like G-XXXXXXXXXX).
    // Leave empty until you have it: nothing is counted and nothing is loaded.
    googleAnalyticsId: "G-9KNC5EMNC5",
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
    languagesSpoken: ["English", "Hindi", "Telugu"],
    businessCategory: "Pest Control Service",
    // Other ways people write or say our name. Search engines use them to know it is the same business.
    // Only real variants here (no spelling mistakes): Google fixes spelling mistakes in searches by itself.
    alternateNames: ["SafeHome Pest Control", "Safe Home Pest Control Services", "Safe Home Pest Control India"],
  },

  // Numbers shown on the home page. DUMMY DATA: replace with real numbers.
  stats: {
    happyCustomers: 5000,
    trainedTechnicians: 25,
    averageRating: 4.8,
  },
} as const;
