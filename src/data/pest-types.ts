import type { TranslatedText } from "@/translations/languages";

export type PestType = {
  id: string;
  /** Photo location. Files live in the `public/images` folder. */
  imagePath: string;
  name: TranslatedText;
  /** One short line: what it looks like or why it is a problem. */
  note: TranslatedText;
};

/**
 * Every pest shown in "Pests We Remove" (home page and gallery page), in this order.
 * The photos are free public-domain pictures (see IMAGE-CREDITS.md). Swap them for your own photos when you have them.
 * Hindi and Telugu wording still needs a check by a native speaker.
 */
export const pestTypes: PestType[] = [
  {
    id: "german-cockroach",
    imagePath: "/images/pests/german-cockroach.jpg",
    name: { en: "German Cockroach", hi: "जर्मन कॉकरोच", te: "జర్మన్ బొద్దింక" },
    note: {
      en: "Small and light brown. Found in kitchens and near food.",
      hi: "छोटा और हल्का भूरा। रसोई और खाने के पास मिलता है।",
      te: "చిన్నది, లేత గోధుమ రంగు. వంటగదిలో, ఆహారం దగ్గర కనిపిస్తుంది.",
    },
  },
  {
    id: "american-cockroach",
    imagePath: "/images/pests/american-cockroach.jpg",
    name: { en: "American Cockroach", hi: "अमेरिकन कॉकरोच", te: "అమెరికన్ బొద్దింక" },
    note: {
      en: "Large and reddish-brown. Comes up from drains and damp areas.",
      hi: "बड़ा और लाल-भूरा। नालियों और नमी वाली जगहों से आता है।",
      te: "పెద్దది, ఎర్రటి గోధుమ రంగు. కాలువలు, తేమ ప్రదేశాల నుంచి వస్తుంది.",
    },
  },
  {
    id: "brown-banded-cockroach",
    imagePath: "/images/pests/brown-banded-cockroach.jpg",
    name: { en: "Brown-banded Cockroach", hi: "ब्राउन-बैंडेड कॉकरोच", te: "బ్రౌన్-బ్యాండెడ్ బొద్దింక" },
    note: {
      en: "Hides in cupboards, behind furniture and in warm spots.",
      hi: "अलमारियों, फर्नीचर के पीछे और गर्म जगहों में छिपता है।",
      te: "అలమారాలు, ఫర్నిచర్ వెనుక, వెచ్చని చోట్ల దాక్కుంటుంది.",
    },
  },
  {
    id: "oriental-cockroach",
    imagePath: "/images/services/cockroach-control.jpg",
    name: { en: "Oriental Cockroach", hi: "ओरिएंटल कॉकरोच", te: "ఓరియంటల్ బొద్దింక" },
    note: {
      en: "Dark and shiny. Likes cool, damp places like bathrooms.",
      hi: "गहरा और चमकदार। बाथरूम जैसी ठंडी, नम जगहें पसंद हैं।",
      te: "ముదురు రంగు, మెరుస్తుంది. బాత్రూమ్ లాంటి చల్లని, తేమ చోట్లు ఇష్టం.",
    },
  },
  {
    id: "house-fly",
    imagePath: "/images/pests/house-fly.jpg",
    name: { en: "House Fly", hi: "घरेलू मक्खी", te: "ఇంటి ఈగ" },
    note: {
      en: "Carries germs from garbage to your food.",
      hi: "कचरे से कीटाणु आपके खाने तक पहुँचाती है।",
      te: "చెత్త నుంచి క్రిములను మీ ఆహారానికి చేరుస్తుంది.",
    },
  },
  {
    id: "mosquito",
    imagePath: "/images/services/mosquito-control.jpg",
    name: { en: "Mosquito", hi: "मच्छर", te: "దోమ" },
    note: {
      en: "Breeds in standing water. Spreads dengue and malaria.",
      hi: "रुके हुए पानी में पनपता है। डेंगू और मलेरिया फैलाता है।",
      te: "నిలిచిన నీటిలో పెరుగుతుంది. డెంగ్యూ, మలేరియా వ్యాపింపజేస్తుంది.",
    },
  },
  {
    id: "ant",
    imagePath: "/images/services/ant-control.jpg",
    name: { en: "Ant", hi: "चींटी", te: "చీమ" },
    note: {
      en: "Marches into kitchens for sugar and food. Some ants damage wood.",
      hi: "मीठे और खाने के लिए रसोई में आती है। कुछ चींटियाँ लकड़ी खराब करती हैं।",
      te: "తీపి, ఆహారం కోసం వంటగదిలోకి వస్తాయి. కొన్ని చీమలు కలపను పాడు చేస్తాయి.",
    },
  },
  {
    id: "bed-bug",
    imagePath: "/images/services/bed-bug-treatment.jpg",
    name: { en: "Bed Bug", hi: "खटमल", te: "నల్లులు" },
    note: {
      en: "Hides in mattresses and bites at night.",
      hi: "गद्दों में छिपता है और रात में काटता है।",
      te: "పరుపుల్లో దాక్కుని రాత్రి కుడుతుంది.",
    },
  },
  {
    id: "termite",
    imagePath: "/images/services/termite-control.jpg",
    name: { en: "Termite", hi: "दीमक", te: "చెదలు" },
    note: {
      en: "Eats wood from the inside. Damages doors and furniture.",
      hi: "लकड़ी को अंदर से खाती है। दरवाज़े और फर्नीचर खराब करती है।",
      te: "కలపను లోపల నుంచి తింటాయి. తలుపులు, ఫర్నిచర్‌ను పాడు చేస్తాయి.",
    },
  },
  {
    id: "rat",
    imagePath: "/images/services/rodent-control.jpg",
    name: { en: "Rat & Mouse", hi: "चूहा", te: "ఎలుక" },
    note: {
      en: "Chews wires and food. Spreads disease.",
      hi: "तार और खाना कुतरता है। बीमारियाँ फैलाता है।",
      te: "వైర్లు, ఆహారం కొరుకుతుంది. వ్యాధులు వ్యాపింపజేస్తుంది.",
    },
  },
  {
    id: "flea",
    imagePath: "/images/pests/flea.jpg",
    name: { en: "Flea", hi: "पिस्सू", te: "ఫ్లీ (పిల్లి, కుక్క పురుగు)" },
    note: {
      en: "Lives on pets and in carpets. Bites cause itching.",
      hi: "पालतू जानवरों और कालीन में रहता है। काटने से खुजली होती है।",
      te: "పెంపుడు జంతువులు, కార్పెట్‌లలో ఉంటుంది. కుడితే దురద వస్తుంది.",
    },
  },
  {
    id: "tick",
    imagePath: "/images/pests/tick.jpg",
    name: { en: "Tick", hi: "किलनी", te: "పిడుదు" },
    note: {
      en: "Sticks to pets and bites. Can spread disease.",
      hi: "पालतू जानवरों से चिपककर काटती है। बीमारी फैला सकती है।",
      te: "పెంపుడు జంతువులకు అతుక్కుని కుడుతుంది. వ్యాధులు వ్యాపింపజేయవచ్చు.",
    },
  },
];
