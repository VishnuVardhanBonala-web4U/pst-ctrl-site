import type { TranslatedText } from "@/translations/languages";

/** Which drawing (made in components/cards/EquipmentCard.tsx) belongs to the tool. */
export type EquipmentDrawing = "pump-sprayer" | "fogging-machine" | "pipe-roll" | "bait-station";

export type Equipment = {
  id: string;
  /** Flat drawing of the tool. Used when there is no photo. */
  drawing?: EquipmentDrawing;
  /** Real photo of the tool (file in public/images/equipment). Shown instead of the drawing. */
  imagePath?: string;
  name: TranslatedText;
  description: TranslatedText;
};

/** DUMMY DATA: change the names and texts to match the tools you really use. */
export const equipmentList: Equipment[] = [
  {
    id: "pump-sprayer",
    // AI-made illustration (see IMAGE-CREDITS.md). Replace it with a photo of your own tool when you have one.
    imagePath: "/images/equipment/pump-sprayer.jpg",
    name: {
      en: "Pressure Pump Sprayer",
      hi: "प्रेशर पंप स्प्रेयर",
      te: "ప్రెషర్ పంప్ స్ప్రేయర్",
    },
    description: {
      en: "Tank sprayer for even, controlled spraying on walls, floors and corners.",
      hi: "दीवारों, फर्श और कोनों पर समान और नियंत्रित स्प्रे के लिए टैंक स्प्रेयर।",
      te: "గోడలు, ఫ్లోర్లు, మూలల్లో సమానంగా, నియంత్రణతో స్ప్రే చేసే ట్యాంక్ స్ప్రేయర్.",
    },
  },
  {
    id: "fogging-machine",
    imagePath: "/images/equipment/fogging-machine.jpg",
    name: {
      en: "Portable Fogging Machine",
      hi: "पोर्टेबल फॉगिंग मशीन",
      te: "పోర్టబుల్ ఫాగింగ్ మెషిన్",
    },
    description: {
      en: "Turns medicine into a fine fog that reaches gardens, drains and hidden spaces. Best for mosquitoes and flying insects.",
      hi: "दवा को बारीक धुंध में बदलती है जो बगीचों, नालियों और छुपी जगहों तक पहुंचती है। मच्छरों और उड़ने वाले कीड़ों के लिए बेहतरीन।",
      te: "మందును సన్నని పొగమంచుగా మార్చి తోటలు, డ్రైన్లు, దాగిన ప్రదేశాలకు చేరుస్తుంది. దోమలు, ఎగిరే కీటకాలకు ఉత్తమం.",
    },
  },
  {
    id: "pipe-roll",
    imagePath: "/images/equipment/pipe-roll.jpg",
    name: {
      en: "Termite Pipe (Reticulation) Roll",
      hi: "टर्माइट पाइप (रेटिकुलेशन) रोल",
      te: "టెర్మైట్ పైప్ (రెటిక్యులేషన్) రోల్",
    },
    description: {
      en: "Perforated pipe laid under floors before concrete is poured, so termite medicine can be added later.",
      hi: "कंक्रीट डालने से पहले फर्श के नीचे बिछाया जाने वाला छेद वाला पाइप, ताकि बाद में दीमक की दवा डाली जा सके।",
      te: "కాంక్రీట్ వేయడానికి ముందు ఫ్లోర్ కింద వేసే రంధ్రాల పైపు; తర్వాత చెదల మందు పంపడానికి.",
    },
  },
  {
    id: "bait-station",
    imagePath: "/images/equipment/bait-station.jpg",
    name: {
      en: "Rodent Bait Station",
      hi: "चूहा बेट स्टेशन",
      te: "ఎలుకల బైట్ స్టేషన్",
    },
    description: {
      en: "Locked, child-safe box that keeps bait away from children and pets while rats feed inside.",
      hi: "बंद, बच्चों के लिए सुरक्षित बॉक्स जो चारे को बच्चों और पालतू जानवरों से दूर रखता है।",
      te: "పిల్లలు, పెంపుడు జంతువులకు దూరంగా ఎర ఉంచే, తాళం ఉన్న సురక్షిత పెట్టె.",
    },
  },
];
