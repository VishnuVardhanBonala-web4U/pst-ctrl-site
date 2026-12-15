import type { TranslatedText } from "@/translations/languages";

export type Product = {
  id: string;
  /** Product name as written on the packet. Not translated. */
  name: string;
  /** Emoji used as a simple picture until real photos are added. */
  icon: string;
  description: TranslatedText;
  /** The pest this product is used against. */
  usedFor: TranslatedText;
};

/** DUMMY DATA: replace with the real products you use. */
export const products: Product[] = [
  {
    id: "termiguard-pro",
    name: "TermiGuard Pro",
    icon: "🪵",
    description: {
      en: "Long-lasting liquid treatment that protects soil and wood from termites.",
      hi: "लकड़ी और मिट्टी को दीमक से बचाने वाला लंबे समय तक असर करने वाला लिक्विड उपचार।",
      te: "కలప మరియు నేలను చెదల నుండి కాపాడే దీర్ఘకాలం పనిచేసే ద్రవ చికిత్స.",
    },
    usedFor: { en: "Termites", hi: "दीमक", te: "చెదలు" },
  },
  {
    id: "roachgel-plus",
    name: "RoachGel Plus",
    icon: "🪳",
    description: {
      en: "Odourless gel bait that cockroaches carry back to their nest.",
      hi: "बिना गंध वाला जेल बेट, जिसे कॉकरोच अपने घोंसले तक ले जाते हैं।",
      te: "వాసన లేని జెల్ బైట్, బొద్దింకలు దీన్ని తమ గూడుకు తీసుకెళ్తాయి.",
    },
    usedFor: { en: "Cockroaches", hi: "कॉकरोच", te: "బొద్దింకలు" },
  },
  {
    id: "bedbug-shield",
    name: "BedBug Shield",
    icon: "🛏️",
    description: {
      en: "Safe spray for mattresses, beds and sofas.",
      hi: "गद्दों, बिस्तर और सोफे के लिए सुरक्षित स्प्रे।",
      te: "పరుపులు, మంచాలు మరియు సోఫాల కోసం సురక్షితమైన స్ప్రే.",
    },
    usedFor: { en: "Bed bugs", hi: "खटमल", te: "నల్లులు" },
  },
  {
    id: "ratstop-station",
    name: "RatStop Bait Station",
    icon: "🐀",
    description: {
      en: "Sealed bait stations that keep children and pets away from the bait.",
      hi: "सीलबंद बेट स्टेशन, जो बच्चों और पालतू जानवरों को चारे से दूर रखते हैं।",
      te: "పిల్లలు మరియు పెంపుడు జంతువులు ఎరను అందుకోకుండా చేసే సీల్ చేసిన బైట్ స్టేషన్లు.",
    },
    usedFor: { en: "Rats and mice", hi: "चूहे", te: "ఎలుకలు" },
  },
  {
    id: "mozzoff-fog",
    name: "MozzOff Fog",
    icon: "🦟",
    description: {
      en: "Fogging solution for gardens, drains and apartment compounds.",
      hi: "बगीचों, नालियों और अपार्टमेंट परिसरों के लिए फॉगिंग घोल।",
      te: "తోటలు, డ్రైనేజీలు మరియు అపార్ట్‌మెంట్ ప్రాంగణాల కోసం ఫాగింగ్ ద్రావణం.",
    },
    usedFor: { en: "Mosquitoes", hi: "मच्छर", te: "దోమలు" },
  },
  {
    id: "antaway-dust",
    name: "AntAway Dust",
    icon: "🐜",
    description: {
      en: "Fine dust for cracks and gaps where ant trails begin.",
      hi: "दरारों और जोड़ों के लिए बारीक पाउडर, जहां से चींटियों की कतार शुरू होती है।",
      te: "చీమల వరుస మొదలయ్యే పగుళ్లు, ఖాళీల కోసం సన్నని పొడి.",
    },
    usedFor: { en: "Ants", hi: "चींटियां", te: "చీమలు" },
  },
];
