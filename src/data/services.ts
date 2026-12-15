import type { TranslatedText } from "@/translations/languages";

export type Service = {
  /** Used in the page address, e.g. "termite-control" gives /en/services/termite-control/ */
  slug: string;
  /** Emoji used as a small icon (and as the picture if there is no photo). */
  icon: string;
  /** Photo shown on the cards and the service page, e.g. "/images/services/termite-control.jpg". Leave out to show only the emoji. */
  imagePath?: string;
  name: TranslatedText;
  /** One line, shown on cards. */
  shortDescription: TranslatedText;
  /** One paragraph, shown on the service's own page. */
  overview: TranslatedText;
  /** The ways we do this work. Shown as cards on the service's own page. Leave out to hide that block. */
  methods?: ServiceMethod[];
  /** true shows the drawing "How the termite pipe system works" on the service's own page. */
  hasPipeSystemDiagram?: boolean;
};

export type ServiceMethod = {
  title: TranslatedText;
  description: TranslatedText;
};

/** DUMMY DATA: replace with the real services. */
export const services: Service[] = [
  {
    slug: "termite-control",
    imagePath: "/images/services/termite-control.jpg",
    icon: "🪵",
    name: {
      en: "Termite Control",
      hi: "दीमक नियंत्रण",
      te: "చెదల నియంత్రణ",
    },
    shortDescription: {
      en: "Long-lasting protection for wood, walls and furniture.",
      hi: "लकड़ी, दीवारों और फर्नीचर के लिए लंबे समय तक सुरक्षा।",
      te: "కలప, గోడలు మరియు ఫర్నిచర్‌కు దీర్ఘకాల రక్షణ.",
    },
    overview: {
      en: "Termites quietly damage wood, doors, cupboards and even walls. We find the infested areas, treat the soil and wood, and protect your home so the damage stops and does not return.",
      hi: "दीमक चुपचाप लकड़ी, दरवाज़ों, अलमारियों और दीवारों को नुकसान पहुंचाती है। हम प्रभावित जगहें ढूंढते हैं, मिट्टी और लकड़ी का उपचार करते हैं और आपके घर को सुरक्षित करते हैं ताकि नुकसान रुके और दोबारा न हो।",
      te: "చెదలు నిశ్శబ్దంగా కలప, తలుపులు, అల్మారాలు మరియు గోడలను కూడా పాడు చేస్తాయి. మేము ప్రభావిత ప్రాంతాలను కనుగొని, నేల మరియు కలపకు చికిత్స చేసి, నష్టం ఆగిపోయి మళ్లీ రాకుండా మీ ఇంటిని రక్షిస్తాం.",
    },
    hasPipeSystemDiagram: true,
    methods: [
      {
        title: {
          en: "Termite Pipe System (Pre-Construction)",
          hi: "टर्माइट पाइप सिस्टम (निर्माण से पहले)",
          te: "టెర్మైట్ పైప్ సిస్టమ్ (నిర్మాణానికి ముందు)",
        },
        description: {
          en: "Special pipes are laid under the floor before concrete is poured. Later, we inject safe termite medicine through them, so the whole floor stays protected for years without breaking anything.",
          hi: "फर्श का कंक्रीट डालने से पहले उसके नीचे खास पाइप बिछाए जाते हैं। बाद में इन्हीं पाइपों से हम सुरक्षित दीमक दवा डालते हैं, जिससे बिना कुछ तोड़े पूरा फर्श सालों तक सुरक्षित रहता है।",
          te: "ఫ్లోర్ కాంక్రీట్ వేయడానికి ముందు దాని కింద ప్రత్యేక పైపులు వేస్తాం. తర్వాత ఆ పైపుల ద్వారా సురక్షితమైన చెదల మందు పంపుతాం, దీనివల్ల ఏమీ పగలగొట్టకుండానే ఫ్లోర్ మొత్తం ఏళ్ల తరబడి రక్షణలో ఉంటుంది.",
        },
      },
      {
        title: {
          en: "Soil Barrier Treatment",
          hi: "मिट्टी में सुरक्षा घेरा",
          te: "నేలలో రక్షణ వలయం",
        },
        description: {
          en: "We treat the soil around the foundation with approved medicine. It forms a barrier that termites cannot cross to enter your home.",
          hi: "हम नींव के आसपास की मिट्टी में मान्य दवा डालते हैं, जो एक ऐसा घेरा बनाती है जिसे दीमक पार करके आपके घर में नहीं आ सकती।",
          te: "పునాది చుట్టూ ఉన్న నేలకు ఆమోదించిన మందుతో చికిత్స చేస్తాం. ఇది చెదలు దాటి మీ ఇంట్లోకి రాలేని అడ్డుగోడలా పనిచేస్తుంది.",
        },
      },
      {
        title: {
          en: "Drill & Inject for Existing Homes",
          hi: "बने हुए घरों के लिए ड्रिल और इंजेक्ट",
          te: "ఇప్పటికే కట్టిన ఇళ్లకు డ్రిల్ & ఇంజెక్ట్",
        },
        description: {
          en: "For homes already built, we drill tiny holes along floors and walls and inject medicine, which kills termites hiding inside.",
          hi: "जो घर पहले से बने हैं, उनमें हम फर्श और दीवारों में छोटे छेद करके दवा भरते हैं, जिससे अंदर छुपी दीमक खत्म होती है।",
          te: "ఇప్పటికే నిర్మించిన ఇళ్లలో ఫ్లోర్లు, గోడలకు చిన్న రంధ్రాలు చేసి మందు పంపుతాం; దీనివల్ల లోపల దాగిన చెదలు నశిస్తాయి.",
        },
      },
      {
        title: {
          en: "Wood & Furniture Treatment",
          hi: "लकड़ी और फर्नीचर का उपचार",
          te: "కలప & ఫర్నిచర్ చికిత్స",
        },
        description: {
          en: "Doors, frames, cupboards and wooden furniture are treated so termites stop eating them and do not come back.",
          hi: "दरवाज़े, चौखट, अलमारियां और लकड़ी का फर्नीचर उपचारित किए जाते हैं, ताकि दीमक उन्हें खाना बंद करे और दोबारा न आए।",
          te: "తలుపులు, ఫ్రేములు, అల్మారాలు, కలప ఫర్నిచర్‌కు చికిత్స చేస్తాం, దీనివల్ల చెదలు వాటిని తినడం ఆగి మళ్లీ రావు.",
        },
      },
    ],
  },
  {
    slug: "cockroach-control",
    imagePath: "/images/services/cockroach-control.jpg",
    icon: "🪳",
    name: {
      en: "Cockroach Control",
      hi: "कॉकरोच नियंत्रण",
      te: "బొద్దింకల నియంత్రణ",
    },
    shortDescription: {
      en: "Gel and spray treatment that removes cockroaches from kitchens and drains.",
      hi: "रसोई और नालियों से कॉकरोच हटाने वाला जेल और स्प्रे उपचार।",
      te: "వంటగదులు మరియు డ్రైనేజీల నుండి బొద్దింకలను తొలగించే జెల్ మరియు స్ప్రే చికిత్స.",
    },
    overview: {
      en: "Cockroaches spread germs in kitchens, bathrooms and drains. We use gel baits and targeted spray that reach their hiding places, so they are gone and stay gone.",
      hi: "कॉकरोच रसोई, बाथरूम और नालियों में कीटाणु फैलाते हैं। हम जेल बेट और लक्षित स्प्रे इस्तेमाल करते हैं जो उनके छिपने की जगहों तक पहुंचते हैं, ताकि वे खत्म हों और वापस न आएं।",
      te: "బొద్దింకలు వంటగదులు, బాత్రూంలు మరియు డ్రైనేజీలలో క్రిములను వ్యాపింపజేస్తాయి. అవి దాక్కునే చోట్లకు చేరే జెల్ బైట్లు మరియు లక్ష్యిత స్ప్రేను వాడతాం, దీనివల్ల అవి పోయి మళ్లీ రావు.",
    },
  },
  {
    slug: "bed-bug-treatment",
    imagePath: "/images/services/bed-bug-treatment.jpg",
    icon: "🛏️",
    name: {
      en: "Bed Bug Treatment",
      hi: "खटमल उपचार",
      te: "నల్లుల చికిత్స",
    },
    shortDescription: {
      en: "Safe treatment for mattresses, beds and sofas.",
      hi: "गद्दों, बिस्तर और सोफे के लिए सुरक्षित उपचार।",
      te: "పరుపులు, మంచాలు మరియు సోఫాల కోసం సురక్షితమైన చికిత్స.",
    },
    overview: {
      en: "Bed bugs hide in mattresses, bed frames and sofas and bite at night. We treat every hiding spot with a safe method, so you can sleep without itching or worry.",
      hi: "खटमल गद्दों, बेड फ्रेम और सोफे में छिपते हैं और रात में काटते हैं। हम हर छिपने की जगह का सुरक्षित तरीके से उपचार करते हैं, ताकि आप बिना खुजली और चिंता के सो सकें।",
      te: "నల్లులు పరుపులు, మంచం ఫ్రేమ్‌లు మరియు సోఫాలలో దాక్కుని రాత్రిపూట కుడతాయి. ప్రతి దాక్కునే చోటుకు సురక్షితమైన పద్ధతిలో చికిత్స చేస్తాం, దీనివల్ల మీరు దురద, ఆందోళన లేకుండా నిద్రపోవచ్చు.",
    },
  },
  {
    slug: "rodent-control",
    imagePath: "/images/services/rodent-control.jpg",
    icon: "🐀",
    name: {
      en: "Rodent Control",
      hi: "चूहा नियंत्रण",
      te: "ఎలుకల నియంత్రణ",
    },
    shortDescription: {
      en: "Trapping and blocking entry points so rats and mice stay away.",
      hi: "चूहों को दूर रखने के लिए पकड़ना और प्रवेश रास्ते बंद करना।",
      te: "ఎలుకలు రాకుండా పట్టుకోవడం మరియు ప్రవేశ మార్గాలను మూసివేయడం.",
    },
    overview: {
      en: "Rats and mice damage wires, food and furniture, and carry disease. We trap them, find and block how they get in, and help you keep the place clean so they do not come back.",
      hi: "चूहे तारों, खाने और फर्नीचर को नुकसान पहुंचाते हैं और बीमारियां फैलाते हैं। हम उन्हें पकड़ते हैं, उनके घुसने के रास्ते ढूंढकर बंद करते हैं और जगह साफ रखने में मदद करते हैं ताकि वे वापस न आएं।",
      te: "ఎలుకలు వైర్లు, ఆహారం మరియు ఫర్నిచర్‌ను పాడు చేసి వ్యాధులను వ్యాపింపజేస్తాయి. వాటిని పట్టుకుని, అవి లోపలికి వచ్చే మార్గాలను కనుగొని మూసివేస్తాం, అవి తిరిగి రాకుండా స్థలాన్ని శుభ్రంగా ఉంచడంలో సహాయం చేస్తాం.",
    },
  },
  {
    slug: "mosquito-control",
    imagePath: "/images/services/mosquito-control.jpg",
    icon: "🦟",
    name: {
      en: "Mosquito Control",
      hi: "मच्छर नियंत्रण",
      te: "దోమల నియంత్రణ",
    },
    shortDescription: {
      en: "Fogging and spraying for homes, gardens and apartments.",
      hi: "घरों, बगीचों और अपार्टमेंट के लिए फॉगिंग और स्प्रे।",
      te: "ఇళ్లు, తోటలు మరియు అపార్ట్‌మెంట్ల కోసం ఫాగింగ్ మరియు స్ప్రే.",
    },
    overview: {
      en: "Mosquitoes can spread dengue and malaria. We treat standing water, fog the area and spray resting spots to cut down mosquitoes around your home, garden or apartment.",
      hi: "मच्छर डेंगू और मलेरिया फैला सकते हैं। हम रुके हुए पानी का उपचार करते हैं, फॉगिंग करते हैं और उनके बैठने की जगहों पर स्प्रे करते हैं, ताकि आपके घर, बगीचे या अपार्टमेंट के आसपास मच्छर कम हों।",
      te: "దోమలు డెంగ్యూ మరియు మలేరియాను వ్యాపింపజేయగలవు. నిలిచిన నీటికి చికిత్స చేసి, ఫాగింగ్ చేసి, అవి వాలే చోట్ల స్ప్రే చేస్తాం, దీనివల్ల మీ ఇల్లు, తోట లేదా అపార్ట్‌మెంట్ చుట్టూ దోమలు తగ్గుతాయి.",
    },
  },
  {
    slug: "ant-control",
    imagePath: "/images/services/ant-control.jpg",
    icon: "🐜",
    name: {
      en: "Ant Control",
      hi: "चींटी नियंत्रण",
      te: "చీమల నియంత్రణ",
    },
    shortDescription: {
      en: "Removes ant colonies at the source, not just the ones you see.",
      hi: "सिर्फ दिखने वाली नहीं, चींटियों की पूरी कॉलोनी को जड़ से हटाना।",
      te: "కనిపించే చీమలనే కాకుండా, వాటి కాలనీని మూలం నుండి తొలగించడం.",
    },
    overview: {
      en: "Ants come back if the colony is not removed. We follow the trail to the nest, treat it at the source, and seal the gaps so new ants cannot walk in.",
      hi: "कॉलोनी न हटे तो चींटियां वापस आ जाती हैं। हम उनके रास्ते से घोंसले तक पहुंचते हैं, जड़ में उपचार करते हैं और दरारें बंद करते हैं ताकि नई चींटियां अंदर न आ सकें।",
      te: "కాలనీని తొలగించకపోతే చీమలు తిరిగి వస్తాయి. వాటి దారిని అనుసరించి గూడును చేరుకుని, మూలంలో చికిత్స చేసి, కొత్త చీమలు లోపలికి రాకుండా ఖాళీలను మూసివేస్తాం.",
    },
  },
];
