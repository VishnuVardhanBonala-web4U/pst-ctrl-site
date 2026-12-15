import type { TranslatedText } from "@/translations/languages";

export type GalleryPhoto = {
  id: string;
  /** Photo location. Files live in the `public/images` folder. */
  imagePath: string;
  /** Short line under the photo. Describe what the photo shows. */
  caption: TranslatedText;
  /** true for a drawing or 3D illustration (not a real photo): it is shown whole on white instead of cropped. */
  isIllustration?: boolean;
};

/** DUMMY DATA: AI-made illustrations (isIllustration) and free stock photos. Replace with photos of your own team and work (keep the same names, or change the paths here). */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "scene-termite-pipes",
    imagePath: "/images/gallery/scene-termite-pipes.jpg",
    isIllustration: true,
    caption: {
      en: "Termite pipe system: protects your home from below",
      hi: "दीमक पाइप सिस्टम: घर को नीचे से सुरक्षा",
      te: "చెదల పైప్ సిస్టమ్: ఇంటిని కింది నుండి కాపాడుతుంది",
    },
  },
  {
    id: "scene-cockroach-kitchen",
    imagePath: "/images/gallery/scene-cockroach-kitchen.jpg",
    isIllustration: true,
    caption: {
      en: "Cockroach treatment in the kitchen",
      hi: "रसोई में कॉकरोच उपचार",
      te: "వంటగదిలో బొద్దింకల చికిత్స",
    },
  },
  {
    id: "scene-mosquito-fogging",
    imagePath: "/images/gallery/scene-mosquito-fogging.jpg",
    isIllustration: true,
    caption: {
      en: "Fogging the garden against mosquitoes",
      hi: "मच्छरों के लिए बगीचे में फॉगिंग",
      te: "దోమల కోసం తోటలో ఫాగింగ్",
    },
  },
  {
    id: "scene-rodent-sealing",
    imagePath: "/images/gallery/scene-rodent-sealing.jpg",
    isIllustration: true,
    caption: {
      en: "Sealing gaps and placing bait stations for rats",
      hi: "चूहों के लिए छेद बंद करना और बेट स्टेशन लगाना",
      te: "ఎలుకల కోసం రంధ్రాలు మూసి బైట్ స్టేషన్లు పెట్టడం",
    },
  },
  {
    id: "scene-bed-bug-bedroom",
    imagePath: "/images/gallery/scene-bed-bug-bedroom.jpg",
    isIllustration: true,
    caption: {
      en: "Bed bug treatment for the bed and mattress",
      hi: "बेड और गद्दे में खटमल का उपचार",
      te: "మంచం, పరుపులో నల్లుల చికిత్స",
    },
  },
  {
    id: "scene-safe-home",
    imagePath: "/images/gallery/scene-safe-home.jpg",
    isIllustration: true,
    caption: {
      en: "A safe, pest-free home for your family",
      hi: "आपके परिवार के लिए सुरक्षित, कीट-मुक्त घर",
      te: "మీ కుటుంబానికి సురక్షితమైన, పురుగులు లేని ఇల్లు",
    },
  },
  {
    id: "safe-spraying",
    imagePath: "/images/gallery/safe-spraying.jpg",
    caption: {
      en: "Safe, careful spraying with gloves and a hose sprayer",
      hi: "दस्ताने और होज़ स्प्रेयर के साथ सुरक्षित और सावधानी से स्प्रे",
      te: "గ్లవ్స్, హోస్ స్ప్రేయర్‌తో సురక్షితంగా, జాగ్రత్తగా స్ప్రే",
    },
  },
  {
    id: "protective-gear",
    imagePath: "/images/gallery/protective-gear.jpg",
    caption: {
      en: "Full protective gear for safe treatment",
      hi: "सुरक्षित उपचार के लिए पूरा सुरक्षा गियर",
      te: "సురక్షిత చికిత్స కోసం పూర్తి రక్షణ పరికరాలు",
    },
  },
  {
    id: "termite-wall-damage",
    imagePath: "/images/gallery/termite-wall-damage.jpg",
    caption: {
      en: "Termites inside a wall: the damage we find and treat",
      hi: "दीवार के अंदर दीमक: जो नुकसान हम खोजकर ठीक करते हैं",
      te: "గోడ లోపల చెదలు: మేము కనుగొని చికిత్స చేసే నష్టం",
    },
  },
  {
    id: "termite-damage",
    imagePath: "/images/gallery/termite-damage.jpg",
    caption: {
      en: "Termites inside damaged wood",
      hi: "क्षतिग्रस्त लकड़ी के अंदर दीमक",
      te: "దెబ్బతిన్న కలపలో చెదలు",
    },
  },
  {
    id: "termite-workers",
    imagePath: "/images/services/termite-control.jpg",
    caption: { en: "Termite workers", hi: "दीमक (वर्कर)", te: "చెదలు (వర్కర్లు)" },
  },
  {
    id: "cockroaches",
    imagePath: "/images/services/cockroach-control.jpg",
    caption: { en: "Cockroaches", hi: "कॉकरोच", te: "బొద్దింకలు" },
  },
  {
    id: "bed-bug",
    imagePath: "/images/services/bed-bug-treatment.jpg",
    caption: { en: "Bed bug", hi: "खटमल", te: "నల్లి" },
  },
  {
    id: "rat",
    imagePath: "/images/services/rodent-control.jpg",
    caption: { en: "Rat", hi: "चूहा", te: "ఎలుక" },
  },
  {
    id: "mosquito",
    imagePath: "/images/services/mosquito-control.jpg",
    caption: { en: "Mosquito", hi: "मच्छर", te: "దోమ" },
  },
  {
    id: "ants",
    imagePath: "/images/services/ant-control.jpg",
    caption: { en: "Ants", hi: "चींटियाँ", te: "చీమలు" },
  },
];
