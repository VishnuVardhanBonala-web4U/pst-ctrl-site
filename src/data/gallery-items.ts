import type { TranslatedText } from "@/translations/languages";

export type GalleryItem = {
  id: string;
  title: TranslatedText;
  description: TranslatedText;
  /**
   * Photo locations, e.g. "/images/gallery/kitchen-before.webp"
   * (put the photo files inside the `public/images/gallery` folder).
   * Leave empty to show a grey placeholder box.
   */
  beforeImagePath?: string;
  afterImagePath?: string;
};

/** DUMMY DATA: replace with real before and after photos. */
export const galleryItems: GalleryItem[] = [
  {
    id: "kitchen-cockroach",
    title: {
      en: "Kitchen cockroach treatment",
      hi: "रसोई में कॉकरोच उपचार",
      te: "వంటగదిలో బొద్దింకల చికిత్స",
    },
    description: {
      en: "A kitchen with a heavy cockroach problem, cleared in one visit.",
      hi: "भारी कॉकरोच समस्या वाली रसोई, एक ही विज़िट में साफ़।",
      te: "తీవ్రమైన బొద్దింకల సమస్య ఉన్న వంటగది, ఒకే సందర్శనలో శుభ్రం.",
    },
  },
  {
    id: "wood-termite",
    title: {
      en: "Termite damage on a wooden door frame",
      hi: "लकड़ी के दरवाज़े के फ्रेम पर दीमक का नुकसान",
      te: "చెక్క తలుపు ఫ్రేమ్‌పై చెదల నష్టం",
    },
    description: {
      en: "Termites treated and the wood protected from further damage.",
      hi: "दीमक का उपचार किया गया और लकड़ी को आगे के नुकसान से बचाया गया।",
      te: "చెదలకు చికిత్స చేసి, కలపను మరింత నష్టం నుండి రక్షించాం.",
    },
  },
  {
    id: "bedroom-bedbug",
    title: {
      en: "Bed bug treatment in a bedroom",
      hi: "बेडरूम में खटमल उपचार",
      te: "బెడ్‌రూమ్‌లో నల్లుల చికిత్స",
    },
    description: {
      en: "Mattress and bed frame treated, with no bites after the visit.",
      hi: "गद्दे और बेड फ्रेम का उपचार, विज़िट के बाद कोई काटना नहीं।",
      te: "పరుపు మరియు మంచం ఫ్రేమ్‌కు చికిత్స, సందర్శన తర్వాత కాట్లు లేవు.",
    },
  },
  {
    id: "storeroom-rodent",
    title: {
      en: "Rodent control in a storage room",
      hi: "स्टोर रूम में चूहा नियंत्रण",
      te: "స్టోర్ రూమ్‌లో ఎలుకల నియంత్రణ",
    },
    description: {
      en: "Entry points sealed and rats removed from a food storage room.",
      hi: "प्रवेश रास्ते बंद किए और खाने के स्टोर रूम से चूहे हटाए।",
      te: "ప్రవేశ మార్గాలు మూసివేసి, ఆహార స్టోర్ రూమ్ నుండి ఎలుకలను తొలగించాం.",
    },
  },
];
