import type { TranslatedText } from "@/translations/languages";

export type ServiceArea = {
  id: string;
  /** State or union territory. */
  stateName: TranslatedText;
  /** Cities and well-known areas we cover in that state, written as one line separated by commas. */
  majorCities: TranslatedText;
};

/**
 * We serve all of India: every state, plus the main union territories (Delhi, Jammu & Kashmir, Ladakh, Chandigarh, Puducherry).
 * Order: South first, then West, Central, East, North and North-East. To add or remove a city, just edit the "majorCities" line. Keep the three languages in the same order.
 */
export const serviceAreas: ServiceArea[] = [
  {
    id: "telangana",
    stateName: { en: "Telangana", hi: "तेलंगाना", te: "తెలంగాణ" },
    majorCities: {
      en: "Hyderabad, Secunderabad, Gachibowli, Madhapur, Kukatpally, Uppal, LB Nagar, Warangal, Hanamkonda, Karimnagar, Khammam, Nizamabad, Mahbubnagar, Nalgonda, Adilabad, Siddipet, Sangareddy, Medchal",
      hi: "हैदराबाद, सिकंदराबाद, गचीबोवली, माधापुर, कूकटपल्ली, उप्पल, एलबी नगर, वारंगल, हनमकोंडा, करीमनगर, खम्मम, निज़ामाबाद, महबूबनगर, नलगोंडा, आदिलाबाद, सिद्दीपेट, संगारेड्डी, मेडचल",
      te: "హైదరాబాద్, సికింద్రాబాద్, గచ్చిబౌలి, మాదాపూర్, కూకట్‌పల్లి, ఉప్పల్, ఎల్బీ నగర్, వరంగల్, హనుమకొండ, కరీంనగర్, ఖమ్మం, నిజామాబాద్, మహబూబ్‌నగర్, నల్గొండ, ఆదిలాబాద్, సిద్దిపేట, సంగారెడ్డి, మేడ్చల్",
    },
  },
  {
    id: "andhra-pradesh",
    stateName: { en: "Andhra Pradesh", hi: "आंध्र प्रदेश", te: "ఆంధ్రప్రదేశ్" },
    majorCities: {
      en: "Visakhapatnam, Vijayawada, Guntur, Tirupati, Nellore, Kakinada, Rajahmundry, Kurnool, Anantapur, Kadapa, Eluru, Ongole, Amaravati, Srikakulam, Vizianagaram, Machilipatnam",
      hi: "विशाखापत्तनम, विजयवाड़ा, गुंटूर, तिरुपति, नेल्लोर, काकीनाडा, राजमहेंद्रवरम, कुरनूल, अनंतपुर, कडपा, एलुरु, ओंगोल, अमरावती, श्रीकाकुलम, विजयनगरम, मछलीपट्टनम",
      te: "విశాఖపట్నం, విజయవాడ, గుంటూరు, తిరుపతి, నెల్లూరు, కాకినాడ, రాజమండ్రి, కర్నూలు, అనంతపురం, కడప, ఏలూరు, ఒంగోలు, అమరావతి, శ్రీకాకుళం, విజయనగరం, మచిలీపట్నం",
    },
  },
  {
    id: "karnataka",
    stateName: { en: "Karnataka", hi: "कर्नाटक", te: "కర్ణాటక" },
    majorCities: {
      en: "Bengaluru, Whitefield, Electronic City, Koramangala, Mysuru, Mangaluru, Hubballi, Dharwad, Belagavi, Kalaburagi, Ballari, Davanagere, Shivamogga, Tumakuru, Udupi, Hassan",
      hi: "बेंगलुरु, व्हाइटफ़ील्ड, इलेक्ट्रॉनिक सिटी, कोरमंगला, मैसूरु, मंगलुरु, हुबली, धारवाड़, बेलगावी, कलबुर्गी, बल्लारी, दावणगेरे, शिवमोगा, तुमकुरु, उडुपी, हासन",
      te: "బెంగళూరు, వైట్‌ఫీల్డ్, ఎలక్ట్రానిక్ సిటీ, కోరమంగళ, మైసూరు, మంగళూరు, హుబ్బళ్లి, ధార్వాడ్, బెళగావి, కలబురగి, బళ్లారి, దావణగెరె, శివమొగ్గ, తుమకూరు, ఉడుపి, హాసన్",
    },
  },
  {
    id: "tamil-nadu",
    stateName: { en: "Tamil Nadu", hi: "तमिलनाडु", te: "తమిళనాడు" },
    majorCities: {
      en: "Chennai, T. Nagar, Anna Nagar, Velachery, Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur, Erode, Vellore, Tirunelveli, Thoothukudi, Thanjavur, Hosur, Kanchipuram",
      hi: "चेन्नई, टी. नगर, अन्ना नगर, वेलाचेरी, कोयंबटूर, मदुरै, तिरुचिरापल्ली, सेलम, तिरुप्पुर, इरोड, वेल्लोर, तिरुनेलवेली, तूतुकुड़ी, तंजावुर, होसुर, कांचीपुरम",
      te: "చెన్నై, టి. నగర్, అన్నా నగర్, వేళచ్చేరి, కోయంబత్తూరు, మదురై, తిరుచిరాపల్లి, సేలం, తిరుప్పూర్, ఈరోడ్, వెల్లూరు, తిరునెల్వేలి, తూత్తుకుడి, తంజావూరు, హోసూర్, కాంచీపురం",
    },
  },
  {
    id: "kerala",
    stateName: { en: "Kerala", hi: "केरल", te: "కేరళ" },
    majorCities: {
      en: "Kochi, Ernakulam, Thiruvananthapuram, Kozhikode, Thrissur, Kollam, Kannur, Alappuzha, Palakkad, Kottayam, Malappuram, Kasaragod, Pathanamthitta, Idukki",
      hi: "कोच्चि, एर्नाकुलम, तिरुवनंतपुरम, कोझिकोड, त्रिशूर, कोल्लम, कन्नूर, अलप्पुझा, पलक्कड़, कोट्टायम, मलप्पुरम, कासरगोड, पथनमथिट्टा, इडुक्की",
      te: "కొచ్చి, ఎర్నాకులం, తిరువనంతపురం, కోజికోడ్, త్రిశూర్, కొల్లం, కన్నూర్, అలప్పుళ, పాలక్కాడ్, కొట్టాయం, మలప్పురం, కాసరగోడ్, పతనంతిట్ట, ఇడుక్కి",
    },
  },
  {
    id: "puducherry",
    stateName: { en: "Puducherry", hi: "पुदुचेरी", te: "పుదుచ్చేరి" },
    majorCities: {
      en: "Puducherry, Karaikal, Mahe, Yanam, Auroville",
      hi: "पुडुचेरी, कराईकल, माहे, यानम, ऑरोविल",
      te: "పుదుచ్చేరి, కారైకల్, మాహె, యానాం, ఆరోవిల్",
    },
  },
  {
    id: "maharashtra",
    stateName: { en: "Maharashtra", hi: "महाराष्ट्र", te: "మహారాష్ట్ర" },
    majorCities: {
      en: "Mumbai, Thane, Navi Mumbai, Pune, Pimpri-Chinchwad, Nagpur, Nashik, Aurangabad, Kolhapur, Solapur, Amravati, Nanded, Sangli, Jalgaon",
      hi: "मुंबई, ठाणे, नवी मुंबई, पुणे, पिंपरी-चिंचवड, नागपुर, नासिक, औरंगाबाद, कोल्हापुर, सोलापुर, अमरावती, नांदेड़, सांगली, जलगांव",
      te: "ముంబై, థానే, నవీ ముంబై, పూణే, పింప్రి-చించ్వడ్, నాగ్‌పూర్, నాసిక్, ఔరంగాబాద్, కొల్హాపూర్, షోలాపూర్, అమరావతి, నాందేడ్, సాంగ్లీ, జల్గావ్",
    },
  },
  {
    id: "goa",
    stateName: { en: "Goa", hi: "गोवा", te: "గోవా" },
    majorCities: {
      en: "Panaji, Margao, Vasco da Gama, Mapusa, Ponda, Bicholim, Calangute, Canacona",
      hi: "पणजी, मडगांव, वास्को द गामा, मापुसा, पोंडा, बिचोलिम, कलंगुट, कानाकोना",
      te: "పణజి, మార్గావ్, వాస్కో డా గామా, మపూసా, పోండా, బిచోలిం, కలంగుట్, కానాకోనా",
    },
  },
  {
    id: "gujarat",
    stateName: { en: "Gujarat", hi: "गुजरात", te: "గుజరాత్" },
    majorCities: {
      en: "Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot, Bhavnagar, Jamnagar, Junagadh, Anand, Bharuch, Vapi, Morbi",
      hi: "अहमदाबाद, गांधीनगर, सूरत, वडोदरा, राजकोट, भावनगर, जामनगर, जूनागढ़, आणंद, भरूच, वापी, मोरबी",
      te: "అహ్మదాబాద్, గాంధీనగర్, సూరత్, వడోదర, రాజ్‌కోట్, భావనగర్, జామ్‌నగర్, జునాగఢ్, ఆనంద్, భరూచ్, వాపి, మోర్బి",
    },
  },
  {
    id: "madhya-pradesh",
    stateName: { en: "Madhya Pradesh", hi: "मध्य प्रदेश", te: "మధ్యప్రదేశ్" },
    majorCities: {
      en: "Bhopal, Indore, Gwalior, Jabalpur, Ujjain, Sagar, Rewa, Satna, Ratlam, Dewas, Chhindwara, Khandwa",
      hi: "भोपाल, इंदौर, ग्वालियर, जबलपुर, उज्जैन, सागर, रीवा, सतना, रतलाम, देवास, छिंदवाड़ा, खंडवा",
      te: "భోపాల్, ఇండోర్, గ్వాలియర్, జబల్‌పూర్, ఉజ్జయిని, సాగర్, రేవా, సత్నా, రత్లాం, దేవాస్, ఛింద్వారా, ఖండ్వా",
    },
  },
  {
    id: "chhattisgarh",
    stateName: { en: "Chhattisgarh", hi: "छत्तीसगढ़", te: "ఛత్తీస్‌గఢ్" },
    majorCities: {
      en: "Raipur, Bhilai, Durg, Bilaspur, Korba, Raigarh, Jagdalpur, Ambikapur, Rajnandgaon, Dhamtari",
      hi: "रायपुर, भिलाई, दुर्ग, बिलासपुर, कोरबा, रायगढ़, जगदलपुर, अंबिकापुर, राजनांदगांव, धमतरी",
      te: "రాయ్‌పూర్, భిలాయ్, దుర్గ్, బిలాస్‌పూర్, కోర్బా, రాయ్‌గఢ్, జగదల్‌పూర్, అంబికాపూర్, రాజ్‌నంద్‌గావ్, ధమ్తరి",
    },
  },
  {
    id: "odisha",
    stateName: { en: "Odisha", hi: "ओडिशा", te: "ఒడిశా" },
    majorCities: {
      en: "Bhubaneswar, Cuttack, Puri, Rourkela, Berhampur, Sambalpur, Balasore, Bhadrak, Baripada, Jharsuguda",
      hi: "भुवनेश्वर, कटक, पुरी, राउरकेला, बरहमपुर, संबलपुर, बालासोर, भद्रक, बारीपदा, झारसुगुड़ा",
      te: "భువనేశ్వర్, కటక్, పూరి, రూర్కెలా, బరంపురం, సంబల్‌పూర్, బాలాసోర్, భద్రక్, బారిపద, ఝార్సుగుడ",
    },
  },
  {
    id: "west-bengal",
    stateName: { en: "West Bengal", hi: "पश्चिम बंगाल", te: "పశ్చిమ బెంగాల్" },
    majorCities: {
      en: "Kolkata, Howrah, Salt Lake, New Town, Durgapur, Asansol, Siliguri, Bardhaman, Kharagpur, Haldia, Darjeeling, Malda",
      hi: "कोलकाता, हावड़ा, साल्ट लेक, न्यू टाउन, दुर्गापुर, आसनसोल, सिलीगुड़ी, बर्धमान, खड़गपुर, हल्दिया, दार्जिलिंग, मालदा",
      te: "కోల్‌కతా, హౌరా, సాల్ట్ లేక్, న్యూ టౌన్, దుర్గాపూర్, అసన్‌సోల్, సిలిగురి, బర్ధమాన్, ఖరగ్‌పూర్, హల్దియా, డార్జిలింగ్, మాల్డా",
    },
  },
  {
    id: "bihar",
    stateName: { en: "Bihar", hi: "बिहार", te: "బీహార్" },
    majorCities: {
      en: "Patna, Gaya, Muzaffarpur, Bhagalpur, Darbhanga, Purnia, Arrah, Begusarai, Bihar Sharif, Katihar",
      hi: "पटना, गया, मुज़फ़्फ़रपुर, भागलपुर, दरभंगा, पूर्णिया, आरा, बेगूसराय, बिहार शरीफ़, कटिहार",
      te: "పాట్నా, గయ, ముజఫర్‌పూర్, భాగల్పూర్, దర్భంగా, పూర్ణియా, ఆరా, బెగుసరాయ్, బిహార్ షరీఫ్, కటిహార్",
    },
  },
  {
    id: "jharkhand",
    stateName: { en: "Jharkhand", hi: "झारखंड", te: "జార్ఖండ్" },
    majorCities: {
      en: "Ranchi, Jamshedpur, Dhanbad, Bokaro, Hazaribagh, Deoghar, Giridih, Ramgarh, Mango",
      hi: "रांची, जमशेदपुर, धनबाद, बोकारो, हज़ारीबाग, देवघर, गिरिडीह, रामगढ़, मानगो",
      te: "రాంచీ, జంషెడ్‌పూర్, ధన్‌బాద్, బొకారో, హజారీబాగ్, దేవ్‌ఘర్, గిరిడీహ్, రామ్‌గఢ్, మాంగో",
    },
  },
  {
    id: "delhi",
    stateName: { en: "Delhi", hi: "दिल्ली", te: "ఢిల్లీ" },
    majorCities: {
      en: "New Delhi, Connaught Place, Dwarka, Rohini, Saket, Karol Bagh, Lajpat Nagar, Janakpuri, Pitampura, Vasant Kunj",
      hi: "नई दिल्ली, कनॉट प्लेस, द्वारका, रोहिणी, साकेत, करोल बाग, लाजपत नगर, जनकपुरी, पीतमपुरा, वसंत कुंज",
      te: "న్యూ ఢిల్లీ, కన్నాట్ ప్లేస్, ద్వారక, రోహిణి, సాకేత్, కరోల్ బాగ్, లజపత్ నగర్, జనక్‌పురి, పీతంపుర, వసంత్ కుంజ్",
    },
  },
  {
    id: "haryana",
    stateName: { en: "Haryana", hi: "हरियाणा", te: "హర్యానా" },
    majorCities: {
      en: "Gurugram, Faridabad, Panipat, Ambala, Karnal, Rohtak, Hisar, Sonipat, Yamunanagar, Panchkula, Bhiwani, Sirsa",
      hi: "गुरुग्राम, फरीदाबाद, पानीपत, अंबाला, करनाल, रोहतक, हिसार, सोनीपत, यमुनानगर, पंचकूला, भिवानी, सिरसा",
      te: "గురుగ్రామ్, ఫరీదాబాద్, పానిపట్, అంబాలా, కర్నాల్, రోహ్‌తక్, హిసార్, సోనిపట్, యమునానగర్, పంచకుల, భివానీ, సిర్సా",
    },
  },
  {
    id: "chandigarh",
    stateName: { en: "Chandigarh", hi: "चंडीगढ़", te: "చండీగఢ్" },
    majorCities: {
      en: "Chandigarh, Mohali, Panchkula, Zirakpur, Kharar, Dera Bassi",
      hi: "चंडीगढ़, मोहाली, पंचकूला, ज़ीरकपुर, खरड़, डेराबस्सी",
      te: "చండీగఢ్, మొహాలీ, పంచకుల, జిరక్‌పూర్, ఖరార్, డేరా బస్సీ",
    },
  },
  {
    id: "punjab",
    stateName: { en: "Punjab", hi: "पंजाब", te: "పంజాబ్" },
    majorCities: {
      en: "Ludhiana, Amritsar, Jalandhar, Patiala, Bathinda, Mohali, Pathankot, Hoshiarpur, Moga, Ferozepur, Phagwara, Kapurthala",
      hi: "लुधियाना, अमृतसर, जालंधर, पटियाला, बठिंडा, मोहाली, पठानकोट, होशियारपुर, मोगा, फ़िरोज़पुर, फगवाड़ा, कपूरथला",
      te: "లుధియానా, అమృత్‌సర్, జలంధర్, పటియాలా, భటిండా, మొహాలీ, పఠాన్‌కోట్, హోషియార్‌పూర్, మోగా, ఫిరోజ్‌పూర్, ఫగ్వారా, కపుర్తలా",
    },
  },
  {
    id: "himachal-pradesh",
    stateName: { en: "Himachal Pradesh", hi: "हिमाचल प्रदेश", te: "హిమాచల్ ప్రదేశ్" },
    majorCities: {
      en: "Shimla, Dharamshala, Solan, Mandi, Kullu, Manali, Palampur, Baddi, Una, Hamirpur",
      hi: "शिमला, धर्मशाला, सोलन, मंडी, कुल्लू, मनाली, पालमपुर, बद्दी, ऊना, हमीरपुर",
      te: "సిమ్లా, ధర్మశాల, సోలన్, మండి, కులు, మనాలి, పాలంపూర్, బద్ది, ఊనా, హమీర్‌పూర్",
    },
  },
  {
    id: "uttarakhand",
    stateName: { en: "Uttarakhand", hi: "उत्तराखंड", te: "ఉత్తరాఖండ్" },
    majorCities: {
      en: "Dehradun, Haridwar, Rishikesh, Haldwani, Roorkee, Rudrapur, Kashipur, Nainital, Mussoorie, Almora",
      hi: "देहरादून, हरिद्वार, ऋषिकेश, हल्द्वानी, रुड़की, रुद्रपुर, काशीपुर, नैनीताल, मसूरी, अल्मोड़ा",
      te: "డెహ్రాడూన్, హరిద్వార్, రిషికేశ్, హల్ద్వానీ, రూర్కీ, రుద్రపూర్, కాశీపూర్, నైనిటాల్, ముస్సోరీ, అల్మోరా",
    },
  },
  {
    id: "uttar-pradesh",
    stateName: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश", te: "ఉత్తరప్రదేశ్" },
    majorCities: {
      en: "Lucknow, Kanpur, Noida, Greater Noida, Ghaziabad, Varanasi, Agra, Prayagraj, Meerut, Bareilly, Aligarh, Mathura, Gorakhpur, Jhansi",
      hi: "लखनऊ, कानपुर, नोएडा, ग्रेटर नोएडा, गाज़ियाबाद, वाराणसी, आगरा, प्रयागराज, मेरठ, बरेली, अलीगढ़, मथुरा, गोरखपुर, झांसी",
      te: "లక్నో, కాన్పూర్, నోయిడా, గ్రేటర్ నోయిడా, ఘజియాబాద్, వారణాసి, ఆగ్రా, ప్రయాగ్‌రాజ్, మీరట్, బరేలీ, అలీగఢ్, మథుర, గోరఖ్‌పూర్, ఝాన్సీ",
    },
  },
  {
    id: "rajasthan",
    stateName: { en: "Rajasthan", hi: "राजस्थान", te: "రాజస్థాన్" },
    majorCities: {
      en: "Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar, Bhilwara, Sikar, Sri Ganganagar, Pali, Jaisalmer",
      hi: "जयपुर, जोधपुर, उदयपुर, कोटा, अजमेर, बीकानेर, अलवर, भीलवाड़ा, सीकर, श्रीगंगानगर, पाली, जैसलमेर",
      te: "జైపూర్, జోధ్‌పూర్, ఉదయపూర్, కోటా, అజ్మీర్, బికనీర్, అల్వార్, భిల్వారా, సికర్, శ్రీగంగానగర్, పాలి, జైసల్మేర్",
    },
  },
  {
    id: "jammu-and-kashmir",
    stateName: { en: "Jammu & Kashmir", hi: "जम्मू और कश्मीर", te: "జమ్మూ కాశ్మీర్" },
    majorCities: {
      en: "Srinagar, Jammu, Anantnag, Baramulla, Udhampur, Kathua, Sopore, Katra",
      hi: "श्रीनगर, जम्मू, अनंतनाग, बारामूला, उधमपुर, कठुआ, सोपोर, कटरा",
      te: "శ్రీనగర్, జమ్మూ, అనంతనాగ్, బారాముల్లా, ఉధంపూర్, కథువా, సోపోర్, కత్రా",
    },
  },
  {
    id: "ladakh",
    stateName: { en: "Ladakh", hi: "लद्दाख", te: "లడఖ్" },
    majorCities: {
      en: "Leh, Kargil, Nubra, Diskit",
      hi: "लेह, कारगिल, नुब्रा, डिस्किट",
      te: "లేహ్, కార్గిల్, నుబ్రా, డిస్కిట్",
    },
  },
  {
    id: "assam",
    stateName: { en: "Assam", hi: "असम", te: "అస్సాం" },
    majorCities: {
      en: "Guwahati, Dispur, Dibrugarh, Silchar, Jorhat, Tezpur, Nagaon, Tinsukia, Bongaigaon, Sivasagar",
      hi: "गुवाहाटी, दिसपुर, डिब्रूगढ़, सिलचर, जोरहाट, तेजपुर, नगांव, तिनसुकिया, बोंगाईगांव, शिवसागर",
      te: "గువాహటి, దిస్పూర్, డిబ్రూగఢ్, సిల్చార్, జోర్హాట్, తేజ్‌పూర్, నాగావ్, టిన్సుకియా, బొంగైగావ్, శివసాగర్",
    },
  },
  {
    id: "arunachal-pradesh",
    stateName: { en: "Arunachal Pradesh", hi: "अरुणाचल प्रदेश", te: "అరుణాచల్ ప్రదేశ్" },
    majorCities: {
      en: "Itanagar, Naharlagun, Pasighat, Tawang, Ziro, Bomdila, Tezu, Along",
      hi: "ईटानगर, नाहरलगुन, पासीघाट, तवांग, ज़ीरो, बोमडिला, तेज़ू, अलोंग",
      te: "ఇటానగర్, నహర్లగున్, పాసిఘాట్, తవాంగ్, జీరో, బొమ్డిలా, తేజు, అలోంగ్",
    },
  },
  {
    id: "manipur",
    stateName: { en: "Manipur", hi: "मणिपुर", te: "మణిపూర్" },
    majorCities: {
      en: "Imphal, Thoubal, Bishnupur, Churachandpur, Kakching, Ukhrul",
      hi: "इंफाल, थौबल, बिष्णुपुर, चुराचांदपुर, काकचिंग, उखरुल",
      te: "ఇంఫాల్, థౌబల్, బిష్ణుపూర్, చురాచాంద్‌పూర్, కాక్చింగ్, ఉఖ్రుల్",
    },
  },
  {
    id: "meghalaya",
    stateName: { en: "Meghalaya", hi: "मेघालय", te: "మేఘాలయ" },
    majorCities: {
      en: "Shillong, Tura, Jowai, Nongstoin, Williamnagar, Baghmara",
      hi: "शिलांग, तुरा, जोवाई, नोंगस्टोइन, विलियमनगर, बाघमारा",
      te: "షిల్లాంగ్, తురా, జోవాయ్, నాంగ్‌స్టోయిన్, విలియమ్‌నగర్, బాగ్‌మారా",
    },
  },
  {
    id: "mizoram",
    stateName: { en: "Mizoram", hi: "मिज़ोरम", te: "మిజోరం" },
    majorCities: {
      en: "Aizawl, Lunglei, Champhai, Serchhip, Kolasib, Saiha",
      hi: "आइज़ोल, लुंगलेई, चम्फाई, सेरछिप, कोलासिब, सैहा",
      te: "ఐజ్వాల్, లుంగ్లీ, చంపై, సెర్చిప్, కొలాసిబ్, సైహా",
    },
  },
  {
    id: "nagaland",
    stateName: { en: "Nagaland", hi: "नागालैंड", te: "నాగాలాండ్" },
    majorCities: {
      en: "Kohima, Dimapur, Mokokchung, Tuensang, Wokha, Zunheboto",
      hi: "कोहिमा, दीमापुर, मोकोकचुंग, तुएनसांग, वोखा, ज़ुन्हेबोटो",
      te: "కోహిమా, దిమాపూర్, మోకోక్‌చుంగ్, తుయెన్సాంగ్, వోఖా, జునెబోటో",
    },
  },
  {
    id: "sikkim",
    stateName: { en: "Sikkim", hi: "सिक्किम", te: "సిక్కిం" },
    majorCities: {
      en: "Gangtok, Namchi, Gyalshing, Mangan, Rangpo, Jorethang",
      hi: "गंगटोक, नामची, ग्यालशिंग, मंगन, रंगपो, जोरेथांग",
      te: "గ్యాంగ్‌టక్, నామ్చి, గ్యాల్షింగ్, మంగన్, రంగ్పో, జోరేతాంగ్",
    },
  },
  {
    id: "tripura",
    stateName: { en: "Tripura", hi: "त्रिपुरा", te: "త్రిపుర" },
    majorCities: {
      en: "Agartala, Udaipur, Dharmanagar, Kailashahar, Belonia, Ambassa",
      hi: "अगरतला, उदयपुर, धर्मनगर, कैलाशहर, बेलोनिया, अंबासा",
      te: "అగర్తలా, ఉదయ్‌పూర్, ధర్మనగర్, కైలాషహర్, బెలోనియా, అంబస్సా",
    },
  },
];
