import { LanguageCode } from '../types/agriculture';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  farmerFirst: string;
  roleFarmer: string;
  roleOfficer: string;
  roleResearcher: string;
  roleAdmin: string;
  tabFarmerAdvisory: string;
  tabSatellite: string;
  tabSoil: string;
  tabWeather: string;
  tabCropRecommend: string;
  tabDiseaseScanner: string;
  tabAgroChatbot: string;
  tabInteroperability: string;
  tabGovtDashboard: string;
  
  // Farmer view labels
  soilHealthScore: string;
  satelliteNdvi: string;
  weatherRisk: string;
  waterAdvice: string;
  fertilizerAdvice: string;
  pestAlert: string;
  regenerativeTip: string;
  askAssistant: string;
  diagnoseCrop: string;
  exploreCrops: string;
  kisanHelpline: string;
  
  // States & regions
  selectStateDistrict: string;
  currentCrop: string;
  farmSize: string;
  irrigationSource: string;
  soilStatus: string;
  
  // Action prompts
  tapToSpeak: string;
  listening: string;
  generatingAdvisory: string;
  whyThisAdvice: string;
  dataProvenance: string;
  offlineMode: string;
  onlineMode: string;
  cachedDataNotice: string;
  offlineSyncAlert: string;
  reconnectedAlert: string;
  offlineActionNotice: string;
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    appName: "AgroSathi AI",
    tagline: "Interoperable Digital Agriculture Network & Public Good",
    farmerFirst: "Farmer First • Data-Driven • Sustainable",
    roleFarmer: "Farmer Hub",
    roleOfficer: "Agriculture Officer",
    roleResearcher: "Researcher / State Portal",
    roleAdmin: "System Admin",
    tabFarmerAdvisory: "Farmer Advisory",
    tabSatellite: "Satellite Monitoring",
    tabSoil: "Soil Health Matrix",
    tabWeather: "Weather & Climate",
    tabCropRecommend: "Crop Recommendation",
    tabDiseaseScanner: "Leaf Disease Scanner",
    tabAgroChatbot: "AI Voice Assistant",
    tabInteroperability: "Interoperability & APIs",
    tabGovtDashboard: "State Command Center",
    
    soilHealthScore: "Soil Health Score",
    satelliteNdvi: "Satellite Crop Health",
    weatherRisk: "Weather Advisory",
    waterAdvice: "Irrigation Action",
    fertilizerAdvice: "Nutrient Management",
    pestAlert: "Pest & Disease Alert",
    regenerativeTip: "Regenerative Practice",
    askAssistant: "Ask AgroSathi Assistant",
    diagnoseCrop: "Scan Leaf for Disease",
    exploreCrops: "Find Suitable Crops",
    kisanHelpline: "Kisan Call Center: 1800-180-1551 (Toll-Free)",
    
    selectStateDistrict: "Select Region / Farm Preset",
    currentCrop: "Current Crop",
    farmSize: "Farm Size",
    irrigationSource: "Irrigation Type",
    soilStatus: "Soil Condition",
    
    tapToSpeak: "Tap to Speak (Voice)",
    listening: "Listening to your voice...",
    generatingAdvisory: "Generating data-grounded advisory...",
    whyThisAdvice: "Scientific Evidence & Why This Matters",
    dataProvenance: "Data Provenance: ISRO/Sentinel-2 + IMD + State Soil Portal",
    offlineMode: "Offline Mode",
    onlineMode: "Live Online",
    cachedDataNotice: "Cached Advisory",
    offlineSyncAlert: "No internet connection. Displaying your last saved farm advisory and field telemetry from offline cache.",
    reconnectedAlert: "Internet connection restored. Live multi-sensor sync enabled.",
    offlineActionNotice: "Saved to device storage for offline field use"
  },
  hi: {
    appName: "एग्रोसाथी AI",
    tagline: "डिजिटल कृषि नेटवर्क एवं डिजिटल पब्लिक गुड",
    farmerFirst: "किसान प्रथम • डेटा-आधारित • सतत कृषि",
    roleFarmer: "किसान सेवा केंद्र",
    roleOfficer: "कृषि अधिकारी",
    roleResearcher: "अनुसंधान व राज्य पोर्टल",
    roleAdmin: "सिस्टम एडमिन",
    tabFarmerAdvisory: "किसान सलाह",
    tabSatellite: "उपग्रह निगरानी (Satellite)",
    tabSoil: "मृदा स्वास्थ्य (Soil)",
    tabWeather: "मौसम व जलवायु",
    tabCropRecommend: "फसल सिफारिश",
    tabDiseaseScanner: "पत्ती रोग पहचान",
    tabAgroChatbot: "AI आवाज सहायक",
    tabInteroperability: "इंटरऑपरेबिलिटी व API",
    tabGovtDashboard: "राज्य कमांड सेंटर",
    
    soilHealthScore: "मृदा स्वास्थ्य स्कोर",
    satelliteNdvi: "उपग्रह फसल स्वास्थ्य",
    weatherRisk: "मौसम चेतावनी",
    waterAdvice: "सिंचाई सलाह",
    fertilizerAdvice: "पोषक तत्व प्रबंधन",
    pestAlert: "कीट व रोग चेतावनी",
    regenerativeTip: "पुनर्योजी कृषि सुझाव",
    askAssistant: "एग्रोसाथी से पूछें",
    diagnoseCrop: "रोग जांच के लिए पत्ती स्कैन करें",
    exploreCrops: "उपयुक्त फसल खोजें",
    kisanHelpline: "किसान कॉल सेंटर: 1800-180-1551 (निःशुल्क)",
    
    selectStateDistrict: "राज्य / जिला चुनें",
    currentCrop: "वर्तमान फसल",
    farmSize: "खेत का आकार",
    irrigationSource: "सिंचाई साधन",
    soilStatus: "मिट्टी की स्थिति",
    
    tapToSpeak: "बोलने के लिए दबाएं (आवाज)",
    listening: "आपकी आवाज सुन रहे हैं...",
    generatingAdvisory: "सटीक सलाह तैयार हो रही है...",
    whyThisAdvice: "वैज्ञानिक कारण व प्रमाण",
    dataProvenance: "डेटा स्रोत: इसरो/सेंटिनेल-2 + मौसम विभाग + मृदा पोर्टल",
    offlineMode: "ऑफलाइन मोड",
    onlineMode: "लाइव ऑनलाइन",
    cachedDataNotice: "सुरक्षित सहेजी गई सलाह",
    offlineSyncAlert: "इंटरनेट अनुपलब्ध है। पिछली सहेजी गई कृषि सलाह और उपग्रह डेटा ऑफलाइन दिखाई दे रहा है।",
    reconnectedAlert: "इंटरनेट वापस जुड़ गया है। लाइव डेटा अपडेट सक्रिय है।",
    offlineActionNotice: "ऑफलाइन उपयोग के लिए फोन में सुरक्षित"
  },
  or: {
    appName: "ଏଗ୍ରୋସାଥୀ AI",
    tagline: "ଡିଜିଟାଲ୍ କୃଷି ନେଟୱର୍କ ଏବଂ ଲୋକକଲ୍ୟାଣ ଭିତ୍ତିଭୂମି",
    farmerFirst: "କୃଷକ ପ୍ରଥମ • ତଥ୍ୟ-ଆଧାରିତ • ସ୍ଥାୟୀ ଚାଷ",
    roleFarmer: "କୃଷକ କେନ୍ଦ୍ର",
    roleOfficer: "କୃଷି ଅଧିକାରୀ",
    roleResearcher: "ଗବେଷକ ଓ ରାଜ୍ୟ ପୋର୍ଟାଲ୍",
    roleAdmin: "ସିଷ୍ଟମ ଆଡମିନ୍",
    tabFarmerAdvisory: "କୃଷି ପରାମର୍ଶ",
    tabSatellite: "ସାଟେଲାଇଟ୍ ତଦାରଖ",
    tabSoil: "ମାଟି ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ",
    tabWeather: "ପାଣିପାଗ ଓ ବର୍ଷା",
    tabCropRecommend: "ଉପଯୁକ୍ତ ଫସଲ ଚୟନ",
    tabDiseaseScanner: "ପତ୍ର ରୋଗ ଚିହ୍ନଟ",
    tabAgroChatbot: "AI ଭଏସ୍ ସହାୟକ",
    tabInteroperability: "ଇଣ୍ଟର-ଅପରେବିଲିଟି ଓ API",
    tabGovtDashboard: "ରାଜ୍ୟ କମାଣ୍ଡ ସେଣ୍ଟର",
    
    soilHealthScore: "ମାଟି ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର",
    satelliteNdvi: "ଉପଗ୍ରହ ଫସଲ ସ୍ଥିତି",
    weatherRisk: "ପାଣିପାଗ ସତର୍କତା",
    waterAdvice: "ଜଳସେଚନ ପରାମର୍ଶ",
    fertilizerAdvice: "ଖତ ଓ ସାର ପରିଚାଳନା",
    pestAlert: "ପୋକ ଓ ରୋଗ ସତର୍କତା",
    regenerativeTip: "ପ୍ରାକୃତିକ ପୁନର୍ଜନନ ଚାଷ",
    askAssistant: "ଏଗ୍ରୋସାଥୀଙ୍କୁ ପଚାରନ୍ତୁ",
    diagnoseCrop: "ପତ୍ର ସ୍କାନ କରନ୍ତୁ",
    exploreCrops: "ଲାଭଜନକ ଫସଲ ଖୋଜନ୍ତୁ",
    kisanHelpline: "କିଷାନ କଲ୍ ସେଣ୍ଟର: 1800-180-1551 (ଟୋଲ୍ ଫ୍ରି)",
    
    selectStateDistrict: "ଜିଲ୍ଲା / କ୍ଷେତ୍ର ବାଛନ୍ତୁ",
    currentCrop: "ବର୍ତ୍ତମାନର ଫସଲ",
    farmSize: "ଜମି ପରିମାଣ",
    irrigationSource: "ଜଳସେଚନ ଉତ୍ସ",
    soilStatus: "ମାଟିର ଅବସ୍ଥା",
    
    tapToSpeak: "କହିବା ପାଇଁ ଦବାନ୍ତୁ",
    listening: "ଆପଣଙ୍କ ସ୍ୱର ଶୁଣୁଛି...",
    generatingAdvisory: "ପରାମର୍ଶ ପ୍ରସ୍ତୁତ ହେଉଛି...",
    whyThisAdvice: "ବୈଜ୍ଞାନିକ ପ୍ରମାଣ ଓ କାରଣ",
    dataProvenance: "ତଥ୍ୟ ଉତ୍ସ: ISRO / IMD / ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ",
    offlineMode: "ଅଫଲାଇନ୍ ମୋଡ୍",
    onlineMode: "ଲାଇଭ୍ ଅନଲାଇନ୍",
    cachedDataNotice: "ସାଇତା ଯାଇଥିବା ପରାମର୍ଶ",
    offlineSyncAlert: "ଇଣ୍ଟରନେଟ୍ ନାହିଁ। ଆପଣଙ୍କର ପୂର୍ବରୁ ସାଇତା ହୋଇଥିବା କୃଷି ପରାମର୍ଶ ପ୍ରଦର୍ଶିତ ହେଉଛି।",
    reconnectedAlert: "ଇଣ୍ଟରନେଟ୍ ପୁନଃ ସଂଯୋଗ ହୋଇଛି।",
    offlineActionNotice: "ଫୋନରେ ଅଫଲାଇନ୍ ପାଇଁ ସାଇତା ହୋଇଛି"
  },
  mr: {
    appName: "एग्रोसाथी AI",
    tagline: "डिजिटल कृषी नेटवर्क आणि पब्लिक गुड",
    farmerFirst: "शेतकरी प्रथम • डेटा-आधारित • शाश्वत शेती",
    roleFarmer: "शेतकरी सेवा",
    roleOfficer: "कृषी अधिकारी",
    roleResearcher: "संशोधक पोर्टल",
    roleAdmin: "प्रशासक",
    tabFarmerAdvisory: "शेतकरी सल्ला",
    tabSatellite: "उपग्रह देखरेख",
    tabSoil: "मृदा आरोग्य",
    tabWeather: "हवामान अंदाज",
    tabCropRecommend: "पीक शिफारस",
    tabDiseaseScanner: "रोग निदान",
    tabAgroChatbot: "AI व्हॉइस असिस्टंट",
    tabInteroperability: "इंटरऑपरेबिलिटी API",
    tabGovtDashboard: "राज्य डॅशबोर्ड",
    
    soilHealthScore: "मृदा आरोग्य स्कोअर",
    satelliteNdvi: "उपग्रह पीक आरोग्य",
    weatherRisk: "हवामान इशारा",
    waterAdvice: "सिंचन सल्ला",
    fertilizerAdvice: "खत व्यवस्थापन",
    pestAlert: "कीड व रोग इशारा",
    regenerativeTip: "सेंद्रिय व पुनरुत्पादक शेती",
    askAssistant: "एग्रोसाथीला विचारा",
    diagnoseCrop: "पानाचे स्कॅन करा",
    exploreCrops: "योग्य पीक शोधा",
    kisanHelpline: "किसान कॉल सेंटर: 1800-180-1551 (टोल फ्री)",
    
    selectStateDistrict: "राज्य / जिल्हा निवडा",
    currentCrop: "सध्याचे पीक",
    farmSize: "शेताचे क्षेत्रफळ",
    irrigationSource: "सिंचन प्रकार",
    soilStatus: "मातीची स्थिती",
    
    tapToSpeak: "बोलण्यासाठी टॅप करा",
    listening: "ऐकत आहे...",
    generatingAdvisory: "सल्ला तयार होत आहे...",
    whyThisAdvice: "वैज्ञानिक पुरावा आणि कारण",
    dataProvenance: "डेटा स्रोत: इस्रो / हवामान विभाग / मृदा पोर्टल",
    offlineMode: "ऑफलाइन मोड",
    onlineMode: "ऑनलाइन लाइव्ह",
    cachedDataNotice: "साठवलेला सल्ला",
    offlineSyncAlert: "इंटरनेट उपलब्ध नाही. पूर्वी साठवलेला शेती सल्ला दाखवला जात आहे.",
    reconnectedAlert: "इंटरनेट पुन्हा कनेक्ट झाले.",
    offlineActionNotice: "ऑफलाइन वापरासाठी सुरक्षित"
  },
  te: {
    appName: "అగ్రోసాథి AI",
    tagline: "డిజిటల్ వ్యవసాయ నెట్‌వర్క్ & పబ్లిక్ ఇన్‌ఫ్రాస్ట్రక్చర్",
    farmerFirst: "రైతు ప్రాధాన్యం • డేటా ఆధారిత వ్యవసాయం",
    roleFarmer: "రైతు కేంద్రం",
    roleOfficer: "వ్యవసాయ అధికారి",
    roleResearcher: "పరిశోధన పోర్టల్",
    roleAdmin: "అడ్మిన్",
    tabFarmerAdvisory: "రైతు సలహా",
    tabSatellite: "శాటిలైట్ పర్యవేక్షణ",
    tabSoil: "నేల ఆరోగ్యం",
    tabWeather: "వాతావరణం",
    tabCropRecommend: "పంట సిఫార్సు",
    tabDiseaseScanner: "తెగులు గుర్తింపు",
    tabAgroChatbot: "AI వాయిస్ అసిస్టెంట్",
    tabInteroperability: "ఇంటర్‌ఆపరేబిలిటీ API",
    tabGovtDashboard: "రాష్ట్ర కమాండ్ సెంటర్",
    
    soilHealthScore: "నేల ఆరోగ్య స్కోరు",
    satelliteNdvi: "ఉపగ్రహ పంట ఆరోగ్యం",
    weatherRisk: "వాతావరణ హెచ్చరిక",
    waterAdvice: "నీటిపారుదల సలహా",
    fertilizerAdvice: "ఎరువుల నిర్వహణ",
    pestAlert: "తెగులు హెచ్చరిక",
    regenerativeTip: "సహజ సాగు చిట్కా",
    askAssistant: "అగ్రోసాథిని అడగండి",
    diagnoseCrop: "ఆకును స్కాన్ చేయండి",
    exploreCrops: "అనుకూల పంటలు",
    kisanHelpline: "కిసాన్ కాల్ సెంటర్: 1800-180-1551 (ఉచితం)",
    
    selectStateDistrict: "రాష్ట్రం / జిల్లా ఎంచుకోండి",
    currentCrop: "ప్రస్తుత పంట",
    farmSize: "పొలం విస్తీర్ణం",
    irrigationSource: "నీటిపారుదల రకం",
    soilStatus: "నేల స్థితి",
    
    tapToSpeak: "మాట్లాడటానికి నొక్కండి",
    listening: "వింటోంది...",
    generatingAdvisory: "సలహా రూపొందుతోంది...",
    whyThisAdvice: "శాస్త్రీయ ఆధారాలు",
    dataProvenance: "డేటా వనరు: ఇస్రో + భారత వాతావరణ శాఖ",
    offlineMode: "ఆఫ్‌లైన్ మోడ్",
    onlineMode: "లైవ్ ఆన్‌లైన్",
    cachedDataNotice: "సేవ్ చేయబడిన సలహా",
    offlineSyncAlert: "ఇంటర్నెట్ లేదు. మీ చివరి సలహా ఆఫ్‌లైన్‌లో చూపబడుతోంది.",
    reconnectedAlert: "ఇంటర్నెట్ తిరిగి కనెక్ట్ చేయబడింది.",
    offlineActionNotice: "ఆఫ్‌లైన్ కోసం సేవ్ చేయబడింది"
  },
  bn: {
    appName: "এগ্রোসাথী AI",
    tagline: "ডিজিটাল কৃষি নেটওয়ার্ক এবং ডিজিটাল পাবলিক গুড",
    farmerFirst: "কৃষক প্রথম • তথ্য-ভিত্তিক টেকসই কৃষি",
    roleFarmer: "কৃষক পরিষেবা",
    roleOfficer: "কৃষি আধিকারিক",
    roleResearcher: "গবেষক পোর্টাল",
    roleAdmin: "সিস্টেম অ্যাডমিন",
    tabFarmerAdvisory: "কৃষি পরামর্শ",
    tabSatellite: "স্যাটেলাইট নজরদারি",
    tabSoil: "মাটি স্বাস্থ্য কার্ড",
    tabWeather: "আবহাওয়া ও জলবায়ু",
    tabCropRecommend: "উপযুক্ত ফসল নির্বাচন",
    tabDiseaseScanner: "পাতা রোগ নির্ণয়",
    tabAgroChatbot: "AI ভয়েস সহকারী",
    tabInteroperability: "ইন্টারঅপারেবিলিটি API",
    tabGovtDashboard: "রাজ্য ড্যাশবোর্ড",
    
    soilHealthScore: "মাটি স্বাস্থ্য স্কোর",
    satelliteNdvi: "স্যাটেলাইট শস্য স্বাস্থ্য",
    weatherRisk: "আবহাওয়া সতর্কতা",
    waterAdvice: "সেচ পরামর্শ",
    fertilizerAdvice: "সার ব্যবস্থাপনা",
    pestAlert: "কীটপতঙ্গ ও রোগ সতর্কতা",
    regenerativeTip: "পুনর্জন্ম কৃষি পদ্ধতি",
    askAssistant: "এগ্রোসাথীকে জিজ্ঞাসা করুন",
    diagnoseCrop: "পাতার ছবি স্ক্যান করুন",
    exploreCrops: "উপযুক্ত ফসল খুঁজুন",
    kisanHelpline: "কিষাণ কল সেন্টার: 1800-180-1551 (টোল ফ্রি)",
    
    selectStateDistrict: "রাজ্য / জেলা নির্বাচন",
    currentCrop: "বর্তমান ফসল",
    farmSize: "জমির পরিমাণ",
    irrigationSource: "সেচ ব্যবস্থা",
    soilStatus: "মাটির অবস্থা",
    
    tapToSpeak: "বলার জন্য ট্যাপ করুন",
    listening: "শুনছি...",
    generatingAdvisory: "পরামর্শ তৈরি হচ্ছে...",
    whyThisAdvice: "বৈজ্ঞানিক প্রমাণ ও কারণ",
    dataProvenance: "উৎস: ইসরো স্যাটেলাইট + আবহাওয়া অধিদপ্তর",
    offlineMode: "অফলাইন মোড",
    onlineMode: "অনলাইন লাইভ",
    cachedDataNotice: "সংরক্ষিত পরামর্শ",
    offlineSyncAlert: "ইন্টারনেট নেই। আপনার পূর্বের সংরক্ষিত কৃষি পরামর্শ প্রদর্শিত হচ্ছে।",
    reconnectedAlert: "ইন্টারনেট পুনঃসংযোগ হয়েছে।",
    offlineActionNotice: "অফলাইনে ব্যবহারের জন্য সংরক্ষিত"
  },
  ta: {
    appName: "அக்ரோசாதி AI",
    tagline: "டிஜிட்டல் விவசாய நெட்வொர்க் & பொது உள்கட்டமைப்பு",
    farmerFirst: "விவசாயி முதல் • தரவு சார்ந்த நிலையான விவசாயம்",
    roleFarmer: "விவசாயி மையம்",
    roleOfficer: "வேளாண் அதிகாரி",
    roleResearcher: "ஆராய்ச்சியாளர் தளம்",
    roleAdmin: "நிர்வாகி",
    tabFarmerAdvisory: "விவசாய ஆலோசனை",
    tabSatellite: "செயற்கைக்கோள் கண்காணிப்பு",
    tabSoil: "மண் வளம்",
    tabWeather: "வானிலை அறிக்கை",
    tabCropRecommend: "பயிர் பரிந்துரை",
    tabDiseaseScanner: "நோய் கண்டறிதல்",
    tabAgroChatbot: "AI குரல் உதவியாளர்",
    tabInteroperability: "இடைஇயக்கத்தன்மை API",
    tabGovtDashboard: "மாநில கட்டுப்பாட்டு மையம்",
    
    soilHealthScore: "மண் ஆரோக்கிய குறியீடு",
    satelliteNdvi: "செயற்கைக்கோள் பயிர் ஆரோக்கியம்",
    weatherRisk: "வானிலை எச்சரிக்கை",
    waterAdvice: "நீர்ப்பாசன ஆலோசனை",
    fertilizerAdvice: "உர மேலாண்மை",
    pestAlert: "பூச்சி & நோய் எச்சரிக்கை",
    regenerativeTip: "இயற்கை விவசாய குறிப்பு",
    askAssistant: "அக்ரோசாதியிடம் கேளுங்கள்",
    diagnoseCrop: "இலையை ஸ்கேன் செய்க",
    exploreCrops: "பொருத்தமான பயிர்கள்",
    kisanHelpline: "கிசான் கால் சென்டர்: 1800-180-1551 (இலவசம்)",
    
    selectStateDistrict: "மாநிலம் / மாவட்டம் தேர்வு",
    currentCrop: "தற்போதைய பயிர்",
    farmSize: "நிலத்தின் அளவு",
    irrigationSource: "நீர்ப்பாசன வகை",
    soilStatus: "மண்ணின் நிலை",
    
    tapToSpeak: "பேச தட்டவும்",
    listening: "கேட்கிறது...",
    generatingAdvisory: "ஆலோசனை தயாராகிறது...",
    whyThisAdvice: "அறிவியல் ஆதாரங்கள்",
    dataProvenance: "தரவு ஆதாரம்: இஸ்ரோ + வானிலை ஆய்வு மையம்",
    offlineMode: "ஆஃப்லைன் முறை",
    onlineMode: "ஆன்லைன் நேரலை",
    cachedDataNotice: "சேமிக்கப்பட்ட ஆலோசனை",
    offlineSyncAlert: "இணைய இணைப்பு இல்லை. முன்பு சேமிக்கப்பட்ட விவசாய ஆலோசனை காட்டப்படுகிறது.",
    reconnectedAlert: "இணைய இணைப்பு மீண்டும் நிறுவப்பட்டது.",
    offlineActionNotice: "ஆஃப்லைனில் பயன்படுத்த சேமிக்கப்பட்டது"
  },
  pa: {
    appName: "ਐਗਰੋਸਾਥੀ AI",
    tagline: "ਡਿਜੀਟਲ ਖੇਤੀਬਾੜੀ ਨੈੱਟਵਰਕ ਅਤੇ ਡਿਜੀਟਲ ਪਬਲਿਕ ਗੁੱਡ",
    farmerFirst: "ਕਿਸਾਨ ਪਹਿਲਾਂ • ਡਾਟਾ ਅਧਾਰਤ ਖੇਤੀ",
    roleFarmer: "ਕਿਸਾਨ ਸੇਵਾ",
    roleOfficer: "ਖੇਤੀਬਾੜੀ ਅਧਿਕਾਰੀ",
    roleResearcher: "ਖੋਜਕਰਤਾ ਪੋਰਟਲ",
    roleAdmin: "ਐਡਮਿਨ",
    tabFarmerAdvisory: "ਕਿਸਾਨ ਸਲਾਹ",
    tabSatellite: "ਸੈਟੇਲਾਈਟ ਨਿਗਰਾਨੀ",
    tabSoil: "ਮਿੱਟੀ ਦੀ ਸਿਹਤ",
    tabWeather: "ਮੌਸਮ ਜਾਣਕਾਰੀ",
    tabCropRecommend: "ਫ਼ਸਲ ਸਿਫਾਰਸ਼",
    tabDiseaseScanner: "ਬਿਮਾਰੀ ਦੀ ਜਾਂਚ",
    tabAgroChatbot: "AI ਵੌਇਸ ਅਸਿਸਟੈਂਟ",
    tabInteroperability: "ਇੰਟਰਓਪਰੇਬਿਲਟੀ API",
    tabGovtDashboard: "ਸਟੇਟ ਡੈਸ਼ਬੋਰਡ",
    
    soilHealthScore: "ਮਿੱਟੀ ਸਿਹਤ ਸਕੋਰ",
    satelliteNdvi: "ਸੈਟੇਲਾਈਟ ਫ਼ਸਲ ਸਿਹਤ",
    weatherRisk: "ਮੌਸਮ ਚੇਤਾਵਨੀ",
    waterAdvice: "ਸਿੰਚਾਈ ਸਲਾਹ",
    fertilizerAdvice: "ਖਾਦ ਪ੍ਰਬੰਧਨ",
    pestAlert: "ਕੀੜੇ ਅਤੇ ਬਿਮਾਰੀ ਚੇਤਾਵਨੀ",
    regenerativeTip: "ਕੁਦਰਤੀ ਖੇਤੀ ਸੁਝਾਅ",
    askAssistant: "ਐਗਰੋਸਾਥੀ ਨੂੰ ਪੁੱਛੋ",
    diagnoseCrop: "ਪੱਤੇ ਦੀ ਜਾਂਚ ਕਰੋ",
    exploreCrops: "ਵਧੀਆ ਫ਼ਸਲਾਂ",
    kisanHelpline: "ਕਿਸਾਨ ਕਾਲ ਸੈਂਟਰ: 1800-180-1551 (ਮੁਫ਼ਤ)",
    
    selectStateDistrict: "ਰਾਜ / ਜ਼ਿਲ੍ਹਾ ਚੁਣੋ",
    currentCrop: "ਮੌਜੂਦਾ ਫ਼ਸਲ",
    farmSize: "ਖੇਤ ਦਾ ਆਕਾਰ",
    irrigationSource: "ਸਿੰਚਾਈ ਸਾਧਨ",
    soilStatus: "ਮਿੱਟੀ ਦੀ ਹਾਲਤ",
    
    tapToSpeak: "ਬੋਲਣ ਲਈ ਦਬਾਓ",
    listening: "ਸੁਣ ਰਿਹਾ ਹੈ...",
    generatingAdvisory: "ਸਲਾਹ ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ...",
    whyThisAdvice: "ਵਿਗਿਆਨਕ ਕਾਰਨ",
    dataProvenance: "ਡਾਟਾ ਸਰੋਤ: ਇਸਰੋ + ਮੌਸਮ ਵਿਭਾਗ",
    offlineMode: "ਆਫਲਾਈਨ ਮੋਡ",
    onlineMode: "ਲਾਈਵ ਆਨਲਾਈਨ",
    cachedDataNotice: "ਸੁਰੱਖਿਅਤ ਸਲਾਹ",
    offlineSyncAlert: "ਇੰਟਰਨੈਟ ਨਹੀਂ ਹੈ। ਆਖਰੀ ਸੁਰੱਖਿਅਤ ਕੀਤੀ ਖੇਤੀਬਾੜੀ ਸਲਾਹ ਦਿਖਾਈ ਜਾ ਰਹੀ ਹੈ।",
    reconnectedAlert: "ਇੰਟਰਨੈਟ ਦੁਬਾਰਾ ਜੁੜ ਗਿਆ ਹੈ।",
    offlineActionNotice: "ਆਫਲਾਈਨ ਵਰਤੋਂ ਲਈ ਸੁਰੱਖਿਅਤ"
  }
};
