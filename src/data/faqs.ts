import type { TranslatedText } from "@/translations/languages";

export type Faq = {
  question: TranslatedText;
  answer: TranslatedText;
};

/** DUMMY DATA: replace with the questions your customers really ask. */
export const faqs: Faq[] = [
  {
    question: {
      en: "How do I book a pest control visit?",
      hi: "पेस्ट कंट्रोल विज़िट कैसे बुक करूं?",
      te: "పెస్ట్ కంట్రోల్ సందర్శనను ఎలా బుక్ చేయాలి?",
    },
    answer: {
      en: "Call us or send a WhatsApp message with your location and the pest problem. We will confirm a time, usually the same or next day.",
      hi: "हमें कॉल करें या अपनी लोकेशन और कीट की समस्या के साथ WhatsApp संदेश भेजें। हम समय की पुष्टि करेंगे, आमतौर पर उसी दिन या अगले दिन।",
      te: "మాకు కాల్ చేయండి లేదా మీ లొకేషన్, కీటకాల సమస్యతో WhatsApp మెసేజ్ పంపండి. మేము సమయాన్ని నిర్ధారిస్తాం, సాధారణంగా అదే రోజు లేదా మరుసటి రోజు.",
    },
  },
  {
    question: {
      en: "How much does pest control cost?",
      hi: "पेस्ट कंट्रोल की कीमत कितनी होती है?",
      te: "పెస్ట్ కంట్రోల్‌కు ఎంత ఖర్చవుతుంది?",
    },
    answer: {
      en: "The price depends on the pest, the size of the place and the treatment needed. We give a clear quote before we start.",
      hi: "कीमत कीट, जगह के आकार और ज़रूरी उपचार पर निर्भर करती है। काम शुरू करने से पहले हम साफ़ कोटेशन देते हैं।",
      te: "ధర కీటకం, స్థలం పరిమాణం మరియు అవసరమైన చికిత్సపై ఆధారపడి ఉంటుంది. పని మొదలుపెట్టే ముందు స్పష్టమైన కోట్ ఇస్తాం.",
    },
  },
  {
    question: {
      en: "Is the treatment safe for children, pets and pregnant women?",
      hi: "क्या उपचार बच्चों, पालतू जानवरों और गर्भवती महिलाओं के लिए सुरक्षित है?",
      te: "చికిత్స పిల్లలు, పెంపుడు జంతువులు మరియు గర్భిణీలకు సురక్షితమేనా?",
    },
    answer: {
      en: "We use approved products and give you clear safety instructions. In most cases you only need to keep the treated area empty for a few hours.",
      hi: "हम मान्य उत्पाद इस्तेमाल करते हैं और साफ़ सुरक्षा निर्देश देते हैं। ज़्यादातर मामलों में उपचारित जगह को कुछ घंटे खाली रखना होता है।",
      te: "ఆమోదిత ఉత్పత్తులు వాడతాం, స్పష్టమైన భద్రతా సూచనలు ఇస్తాం. చాలా సందర్భాల్లో చికిత్స చేసిన ప్రాంతాన్ని కొన్ని గంటలు ఖాళీగా ఉంచాలి.",
    },
  },
  {
    question: {
      en: "Do I need to leave the house during treatment?",
      hi: "क्या उपचार के दौरान घर छोड़ना पड़ेगा?",
      te: "చికిత్స సమయంలో ఇల్లు వదిలి వెళ్లాలా?",
    },
    answer: {
      en: "For most treatments you do not. For some, like fogging or bed bug treatment, we will ask you to step out for a short time and tell you exactly how long.",
      hi: "ज़्यादातर उपचारों में नहीं। फॉगिंग या खटमल उपचार जैसे कुछ में हम थोड़ी देर बाहर रहने को कहेंगे और सही समय बताएंगे।",
      te: "చాలా చికిత్సలకు అవసరం లేదు. ఫాగింగ్ లేదా నల్లుల చికిత్స వంటి కొన్నింటికి కొద్దిసేపు బయట ఉండమని అడుగుతాం, ఎంతసేపో ఖచ్చితంగా చెబుతాం.",
    },
  },
  {
    question: {
      en: "How soon will I see results?",
      hi: "नतीजे कितनी जल्दी दिखते हैं?",
      te: "ఫలితాలు ఎంత త్వరగా కనిపిస్తాయి?",
    },
    answer: {
      en: "Many pests reduce within a day or two. Some, like termites and bed bugs, can take a few days to a few weeks to fully clear.",
      hi: "कई कीट एक-दो दिन में कम हो जाते हैं। दीमक और खटमल जैसे कीटों को पूरी तरह खत्म होने में कुछ दिन से कुछ हफ्ते लग सकते हैं।",
      te: "చాలా కీటకాలు ఒకటి రెండు రోజుల్లో తగ్గుతాయి. చెదలు, నల్లులు వంటివి పూర్తిగా పోవడానికి కొన్ని రోజుల నుండి కొన్ని వారాలు పట్టవచ్చు.",
    },
  },
  {
    question: {
      en: "What if the pests come back?",
      hi: "अगर कीट वापस आ जाएं तो?",
      te: "కీటకాలు తిరిగి వస్తే ఏమిటి?",
    },
    answer: {
      en: "If the pests return during the guarantee period, call us and we will treat again for free.",
      hi: "गारंटी अवधि में कीट वापस आएं तो हमें कॉल करें, हम मुफ़्त में दोबारा उपचार करेंगे।",
      te: "గ్యారంటీ కాలంలో కీటకాలు తిరిగి వస్తే మాకు కాల్ చేయండి, ఉచితంగా మళ్లీ చికిత్స చేస్తాం.",
    },
  },
];
