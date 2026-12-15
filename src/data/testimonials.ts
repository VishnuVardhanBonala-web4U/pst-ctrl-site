import type { TranslatedText } from "@/translations/languages";

export type Testimonial = {
  id: string;
  customerName: string;
  location: string;
  /** Whole number from 1 to 5. */
  rating: number;
  /** Optional: which service the review is about (the `slug` in services.ts). Shown as a small tag on the card. */
  serviceSlug?: string;
  text: TranslatedText;
  /** Optional: YouTube link of a video review. */
  youTubeUrl?: string;
};

/** DUMMY DATA: replace with real customer reviews. */
export const testimonials: Testimonial[] = [
  {
    id: "ramesh-hyderabad",
    customerName: "Ramesh K.",
    location: "Hyderabad",
    rating: 5,
    serviceSlug: "termite-control",
    text: {
      en: "They removed termites from our whole house in one visit. Very professional and the staff was polite.",
      hi: "उन्होंने एक ही विज़िट में हमारे पूरे घर से दीमक हटा दी। बहुत प्रोफेशनल और स्टाफ विनम्र था।",
      te: "ఒకే సందర్శనలో మా ఇల్లంతా చెదలను తొలగించారు. చాలా ప్రొఫెషనల్, సిబ్బంది కూడా మర్యాదగా ఉన్నారు.",
    },
  },
  {
    id: "sunita-secunderabad",
    customerName: "Sunita M.",
    location: "Secunderabad",
    rating: 5,
    serviceSlug: "cockroach-control",
    text: {
      en: "No more cockroaches in my kitchen. Safe for my kids and they explained everything clearly.",
      hi: "मेरी रसोई में अब कॉकरोच नहीं हैं। बच्चों के लिए सुरक्षित और सब कुछ साफ़ समझाया।",
      te: "నా వంటగదిలో ఇప్పుడు బొద్దింకలు లేవు. పిల్లలకు సురక్షితం, అన్నీ స్పష్టంగా వివరించారు.",
    },
  },
  {
    id: "anil-warangal",
    customerName: "Anil R.",
    location: "Warangal",
    rating: 4,
    serviceSlug: "rodent-control",
    text: {
      en: "Good service at a fair price. They came on time and the rats have not returned.",
      hi: "सही दाम पर अच्छी सेवा। समय पर आए और चूहे दोबारा नहीं आए।",
      te: "సరైన ధరకు మంచి సేవ. సమయానికి వచ్చారు, ఎలుకలు మళ్లీ రాలేదు.",
    },
  },
  {
    id: "lakshmi-hyderabad-video",
    customerName: "Lakshmi P.",
    location: "Hyderabad",
    rating: 5,
    serviceSlug: "bed-bug-treatment",
    text: {
      en: "Our bed bug problem is gone. The team was careful with the kids' room.",
      hi: "हमारी खटमल की समस्या खत्म हो गई। टीम ने बच्चों के कमरे में बहुत सावधानी रखी।",
      te: "మా నల్లుల సమస్య పోయింది. పిల్లల గదిలో బృందం చాలా జాగ్రత్తగా పని చేసింది.",
    },
    youTubeUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
  },
  {
    id: "vikram-karimnagar-video",
    customerName: "Vikram S.",
    location: "Karimnagar",
    rating: 5,
    serviceSlug: "cockroach-control",
    text: {
      en: "As a restaurant owner I need quick and quiet service. They finished after closing time and the kitchen has been clean since.",
      hi: "रेस्टोरेंट मालिक के रूप में मुझे तेज़ और शांत सेवा चाहिए। उन्होंने बंद होने के बाद काम पूरा किया और रसोई तब से साफ़ है।",
      te: "రెస్టారెంట్ యజమానిగా నాకు వేగవంతమైన, నిశ్శబ్ద సేవ కావాలి. మూసివేసిన తర్వాత పని పూర్తి చేశారు, అప్పటి నుండి వంటగది శుభ్రంగా ఉంది.",
    },
    youTubeUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
  },
];
