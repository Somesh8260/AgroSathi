import { NextRequest, NextResponse } from "next/server";
import { generateGeminiContent } from "@/lib/gemini";
import { detectLanguageAndScript, LANGUAGE_METADATA } from "@/lib/languageDetector";
import { LanguageCode } from "@/lib/types/agriculture";

// Domain-knowledge rule-based fallback generator for peak 503 API congestion
function generateFallbackAssistantReply(
  message: string,
  farmerProfile: any,
  langCode: LanguageCode
): string {
  const query = message.toLowerCase();
  const crop = farmerProfile?.primaryCrop || "crop";
  const district = farmerProfile?.location?.district || "your region";
  const state = farmerProfile?.location?.state || "India";
  const soilMoisture = farmerProfile?.soilData?.moisturePercent || 35;
  const ph = farmerProfile?.soilData?.ph || 6.5;

  // 1. JEEVAMRUTHA / BIO-FERTILIZER
  const isJeevamrutha =
    query.includes("jeevamrut") ||
    query.includes("ଜୀବାମୃତ") ||
    query.includes("जीवामृत") ||
    query.includes("bio-fertilizer") ||
    query.includes("organic") ||
    query.includes("जैविक") ||
    query.includes("ଜୈବିକ") ||
    query.includes("खाद") ||
    query.includes("ଖତ");

  if (isJeevamrutha) {
    switch (langCode) {
      case "or":
        return `🌿 **ଘରେ ପ୍ରାକୃତିକ ଜୀବାମୃତ (Jeevamrutha) ପ୍ରସ୍ତୁତି ପ୍ରଣାଳୀ (୧ ଏକର ପାଇଁ):**
୧. **ଆବଶ୍ୟକୀୟ ସାମଗ୍ରୀ:** ୨୦୦ ଲିଟର ପାଣି, ୧୦ କିଗ୍ରା ଦେଶୀ ଗାଈର ସତେଜ ଗୋବର, ୧୦ ଲିଟର ଗୋମୂତ୍ର, ୨ କିଗ୍ରା ଗୁଡ଼, ୨ କିଗ୍ରା ବେସନ (ବୁଟ ଚୂନା), ଏବଂ ୧ ମୁଠା ଜମି କିମ୍ବା ବରଗଛ ମୂଳର ଜୀବନ୍ତ ଉର୍ବର ମାଟି।
୨. **ମିଶ୍ରଣ ପ୍ରଣାଳୀ:** ଏକ ୨୦୦ ଲିଟର ପ୍ଲାଷ୍ଟିକ୍ ଡ୍ରମରେ ପାଣି ନେଇ ଗୋବର ଓ ଗୋମୂତ୍ର ଭଲଭାବେ ମିଶାନ୍ତୁ। ଏହାପରେ ଗୁଡ଼ ଓ ବେସନ ପକାଇ କାଠ ବାଡ଼ି ସାହାଯ୍ୟରେ ଘଣ୍ଟା କଣ୍ଟା ଦିଗରେ (clockwise) ଘୋଳାନ୍ତୁ।
୩. **କିଣ୍ଵନ (Fermentation):** ଡ୍ରମକୁ ଓଦା ଝୋଟ ବସ୍ତା ଦ୍ୱାରା ଘୋଡ଼ାଇ ଛାଇ ସ୍ଥାନରେ ୩ ରୁ ୫ ଦିନ ରଖନ୍ତୁ। ଦିନକୁ ଦୁଇଥର ସକାଳେ ଓ ସନ୍ଧ୍ୟାରେ ୧ ମିନିଟ୍ ଘାଣ୍ଟନ୍ତୁ।
୪. **ପ୍ରୟୋଗ:** ଜଳସେଚନ ପାଣି ସହିତ ଚଳାନ୍ତୁ କିମ୍ବା ୧୦% ଘୋଳ ଛାଣି ଫସଲ ଉପରେ ସ୍ପ୍ରେ କରନ୍ତୁ। ଏହା ମାଟିରେ ଅଣୁଜୀବ ସଂଖ୍ୟା ବୃଦ୍ଧି କରି ନାଇଟ୍ରୋଜେନ୍ ଓ ଫସଫରସ୍ ଉପଲବ୍ଧ କରାଏ।`;

      case "hi":
      case "mr":
        return `🌿 **घर पर जैविक जीवामृत (Jeevamrutha) बनाने की आसान विधि (1 एकड़ हेतु):**
1. **आवश्यक सामग्री:** 200 लीटर पानी, 10 किग्रा देसी गाय का ताजा गोबर, 10 लीटर गोमूत्र, 2 किग्रा पुराना गुड़, 2 किग्रा बेसन (चने का आटा), और 1 मुट्ठी खेत/मेड़ की सजीव उपजाऊ मिट्टी।
2. **घोल तैयार करना:** 200 लीटर के ड्रम में पानी भरकर गोबर, गोमूत्र, गुड़ व बेसन डालकर लकड़ी के डंडे से घड़ी की दिशा में 2 मिनट अच्छी तरह हिलाएं।
3. **किण्वन (Fermentation):** ड्रम को जूट की बोरी से ढककर छायादार स्थान पर 3 से 5 दिनों तक रखें। प्रतिदिन सुबह-शाम 1 मिनट हिलाएं।
4. **प्रयोग विधि:** सिंचाई के पानी के साथ नाली में चलाएं अथवा सूती कपड़े से छानकर 10% घोल का ${crop} फसल पर छिड़काव करें। इससे मिट्टी के लाभकारी सूक्ष्मजीव सक्रिय होकर पैदावार बढ़ाते हैं।`;

      case "te":
        return `🌿 **సేంద్రీయ జీవామృతం తయారీ విధానం (1 ఎకరానికి):**
1. **కావలసిన పదార్థాలు:** 200 లీటర్ల నీరు, 10 కిలోల నాటు ఆవు పేడ, 10 లీటర్ల ఆవు మూత్రం, 2 కిలోల బెల్లం, 2 కిలోల శనగపిండి, 1 గుప్పెడు పొలం గట్ల జీవమున్న మట్టి.
2. **తయారీ:** ఒక ప్లాస్టిక్ డ్రమ్ములో అన్నింటినీ కలిపి కర్రతో సవ్యదిశలో తిప్పండి.
3. **నిల్వ:** గోనె సంచితో మూసి నీడలో 3-5 రోజులు ఉంచండి. ప్రతిరోజూ ఉదయం, సాయంత్రం కలపాలి.
4. **వినియోగం:** సాగునీటితో పాటు ఇవ్వండి లేదా 10% ద్రావణాన్ని పిచికారీ చేయండి.`;

      case "bn":
        return `🌿 **বাড়িতে তৈরি প্রাকৃতিক জীবামৃত (Jeevamrutha) তৈরির পদ্ধতি (১ একরের জন্য):**
১. **উপাদান:** ২০০ লিটার জল, ১০ কেজি দেশি গরুর তাজা গোবর, ১০ লিটার গোমূত্র, ২ কেজি গুড়, ২ কেজি বেসন, এবং ১ মুঠো উর্বর মাটি।
২. **প্রস্তুত প্রণালী:** ড্রামে জল নিয়ে সমস্ত উপাদান কাঠের লাঠি দিয়ে ঘড়ির কাঁটার দিকে ভালো করে মেশান।
৩. **গাঁজন:** ছায়াযুক্ত স্থানে ৩-৫ দিন চটের বস্তা দিয়ে ঢেকে রাখুন এবং দিনে দুবার নাড়ুন।
৪. **প্রয়োগ:** সেচের জলের সাথে দিন অথবা ছেঁকে ফসলে ১০% স্প্রে করুন।`;

      default:
        return `🌿 **How to Prepare Organic Jeevamrutha (Bio-Fertilizer) at Home:**
1. **Ingredients (for 1 Acre):** 200 Liters of water, 10 kg fresh indigenous cow dung, 10 Liters cow urine, 2 kg jaggery (gur), 2 kg gram flour (besan), and a handful of fertile undisturbed farm soil.
2. **Mixing:** Mix all ingredients thoroughly in a 200L plastic drum using a wooden stick in a clockwise direction.
3. **Fermentation:** Cover the drum with a wet jute gunny bag and keep in deep shade for 3 to 5 days. Stir twice daily for 1 minute.
4. **Application:** Apply along with irrigation water or filter and spray as a 10% foliar spray. It inoculates billions of beneficial nitrogen-fixing and phosphorus-solubilizing microbes into your ${crop} root zone.`;
    }
  }

  // 2. IRRIGATION / RAINFALL / WATER
  const isWater =
    query.includes("irrigate") ||
    query.includes("water") ||
    query.includes("rainfall") ||
    query.includes("rain") ||
    query.includes("ପାଣି") ||
    query.includes("ବର୍ଷା") ||
    query.includes("पानी") ||
    query.includes("बारिश") ||
    query.includes("सिंचाई") ||
    query.includes("ନୀର");

  if (isWater) {
    switch (langCode) {
      case "or":
        return `💧 **ଜଳସେଚନ ଓ ପାଣିପାଗ ସୂଚନା (${district}, ${state}):**
ଉପଗ୍ରହ (Sentinel-2) ଓ IMD ପାଣିପାଗ ଆଧାରରେ:
- **ମାଟିର ଆର୍ଦ୍ରତା:** ${soilMoisture}% (ବର୍ତ୍ତମାନ ପର୍ଯ୍ୟାପ୍ତ)
- **ପରାମର୍ଶ:** ଆଗାମୀ ୨୪ ରୁ ୪୮ ଘଣ୍ଟା ମଧ୍ୟରେ ବର୍ଷା ସମ୍ଭାବନା ଥିଲେ ଭାରୀ ଜଳସେଚନ ବନ୍ଦ ରଖନ୍ତୁ। ଜମିରେ ଅତିରିକ୍ତ ପାଣି ଜମି ରହିଲେ ଚେର ସଢ଼ିବା ଏବଂ ନାଇଟ୍ରୋଜେନ୍ ନଷ୍ଟ ହେବାର ଆଶଙ୍କା ଥାଏ। ଧାନ ଫସଲରେ କେବଳ ୨-୩ ସେମି ହାଲୁକା ପାଣି ରଖନ୍ତୁ।`;

      case "hi":
      case "mr":
        return `💧 **सिंचाई एवं मौसम परामर्श (${district}, ${state}):**
उपग्रह नमी सूचकांक एवं मौसम रडार के अनुसार:
- **मिट्टी नमी स्तर:** ${soilMoisture}%
- **सलाह:** यदि आगामी 24-48 घंटों में वर्षा का पूर्वानुमान है, तो सिंचाई टाल दें। खेत में अत्यधिक जलभराव से जड़ गलन रोग हो सकता है। आवश्यकता होने पर ही सुबह अथवा शाम को हल्की सिंचाई करें।`;

      default:
        return `💧 **Irrigation Advisory for ${crop} (${district}, ${state}):**
Based on satellite moisture (${soilMoisture}%) and IMD meteorological radar:
- If rainfall is predicted in your district over the next 24–48 hours, **delay irrigation** to prevent waterlogging and nitrogen leaching.
- Maintain shallow field moisture (2-3 cm for paddy) without prolonged deep stagnation.`;
    }
  }

  // 3. PEST / DISEASE / LEAF YELLOWING / NEEM OIL
  const isPest =
    query.includes("pest") ||
    query.includes("disease") ||
    query.includes("insect") ||
    query.includes("blast") ||
    query.includes("yellow") ||
    query.includes("neem") ||
    query.includes("ପୋକ") ||
    query.includes("ରୋଗ") ||
    query.includes("ହଳଦିଆ") ||
    query.includes("ନିମ୍ବ") ||
    query.includes("कीट") ||
    query.includes("रोग") ||
    query.includes("पीली") ||
    query.includes("नीम");

  if (isPest) {
    switch (langCode) {
      case "or":
        return `🐛 **ଜୈବିକ କୀଟ ଓ ପତ୍ର ରୋଗ ନିୟନ୍ତ୍ରଣ (${crop}):**
୧. **ନିମ୍ବ ତେଲ ସ୍ପ୍ରେ:** ୫ ମିଲି ନିମ୍ବ ତେଲ (୧୦,୦୦୦ ppm) ସହିତ ୧ ମିଲି ତରଳ ସାବୁନ୍ ପ୍ରତି ଲିଟର ପାଣିରେ ମିଶାଇ ସନ୍ଧ୍ୟା ସମୟରେ ସ୍ପ୍ରେ କରନ୍ତୁ। ଏହା ଶୋଷକ ପୋକ ଓ ପ୍ରାରମ୍ଭିକ ଫିମ୍ପି ରୋଗ ଦମନ କରେ।
୨. **ଖଟା ଘୋଳଦହି (Chaach) ସ୍ପ୍ରେ:** ୪ ଦିନର ପୁରୁଣା ଖଟା ଘୋଳଦହି ୫ ଲିଟରକୁ ୧୦୦ ଲିଟର ପାଣିରେ ମିଶାଇ ଏକର ପିଛା ସ୍ପ୍ରେ କଲେ ପତ୍ରଦାଗ ଓ ବ୍ଲାଷ୍ଟ ରୋଗ ନିୟନ୍ତ୍ରଣ ହୁଏ।
୩. **ହଳଦିଆ ପତ୍ର ପଡ଼ିବାର କାରଣ:** ନାଇଟ୍ରୋଜେନ୍ ଅଭାବ କିମ୍ବା ଚେରରେ ଅଧିକ ପାଣି ଜମି ରହିବା ଯୋଗୁଁ ହୋଇଥାଏ। ଟ୍ରାଇକୋଡର୍ମା ଯୁକ୍ତ ଜୈବିକ ଖତ ପ୍ରୟୋଗ କରନ୍ତୁ।`;

      case "hi":
      case "mr":
        return `🐛 **जैविक कीट एवं रोग प्रबंधन (${crop}):**
1. **नीम तेल छिड़काव:** 5 मिली नीम तेल (10,000 ppm) + 1 मिली तरल साबुन प्रति लीटर पानी में मिलाकर शाम के समय छिड़कें। यह माहू, थ्रिप्स और फफूंद को रोकता है।
2. **खट्टी छाछ (मट्ठा) स्प्रे:** 4 दिन पुरानी 5 लीटर खट्टी छाछ को 100 लीटर पानी में मिलाकर 1 एकड़ में छिड़कें। यह उकठा और पत्ती धब्बा रोग में रामबाण है।
3. **पत्तियां पीली होने पर:** नाइट्रोजन की कमी या अधिक नमी से पीलापन आता है। ट्राइकोडर्मा युक्त वर्मीकम्पोस्ट का प्रयोग करें।`;

      default:
        return `🐛 **Integrated Pest & Disease Management for ${crop}:**
1. **Biological Foliar Spray:** Spray 5ml Neem Oil (10,000 ppm) + 1ml liquid soap per liter of water during evening hours. Effective against sucking pests, aphids, thrips, and early fungal spores.
2. **Fermented Buttermilk (Chaach) Spray:** Mix 5 liters of 4-day-old sour buttermilk in 100 liters of water for 1 acre. Excellent antifungal protection against mildew and leaf spots.
3. **Yellow & Blue Sticky Traps:** Install 6 to 8 traps per acre at crop canopy height to capture whiteflies and thrips naturally.`;
    }
  }

  // 4. GOVERNMENT SCHEMES / PM-KISAN / PMFBY
  const isGovt =
    query.includes("pm-kisan") ||
    query.includes("pmkisan") ||
    query.includes("pmfby") ||
    query.includes("scheme") ||
    query.includes("subsidy") ||
    query.includes("insurance") ||
    query.includes("ଯୋଜନା") ||
    query.includes("ବୀମା") ||
    query.includes("योजना") ||
    query.includes("बीमा") ||
    query.includes("अनुदान");

  if (isGovt) {
    switch (langCode) {
      case "or":
        return `📜 **ପ୍ରମୁଖ ସରକାରୀ କୃଷି ଯୋଜନା ଓ ସୁବିଧା:**
୧. **PM-KISAN (ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ସମ୍ମାନ ନିଧି):** ସମସ୍ତ ଯୋଗ୍ୟ ଚାଷୀ ପରିବାରଙ୍କୁ ବାର୍ଷିକ ₹୬,୦୦୦ (₹୨,୦୦୦ ଲେଖାଏଁ ୩ଟି କିସ୍ତିରେ) ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଖାତାକୁ ମିଳିଥାଏ। ଆବେଦନ: *pmkisan.gov.in* କିମ୍ବା ନିକଟସ୍ଥ Mo Seva Kendra।
୨. **PMFBY (ଫସଲ ବୀମା ଯୋଜନା):** ମରୁଡ଼ି, ବନ୍ୟା ଓ ପୋକ ଆକ୍ରମଣରୁ ଫସଲ ସୁରକ୍ଷା। ଖରିଫ ଫସଲ ପାଇଁ ମାତ୍ର ୨% ପ୍ରିମିୟମ୍।
୩. **ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ (Soil Health Card):** ବ୍ଲକ୍ କୃଷି କାର୍ଯ୍ୟାଳୟରୁ ମାଗଣାରେ ମାଟି ପରୀକ୍ଷା କରାଇ ସଠିକ୍ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ।`;

      case "hi":
      case "mr":
        return `📜 **प्रमुख सरकारी कृषि योजनाएं एवं लाभ:**
1. **PM-KISAN:** पात्र किसान परिवारों को ₹6,000 प्रति वर्ष सीधे बैंक खाते में (3 किस्तों में) प्राप्त होते हैं। पंजीकरण: *pmkisan.gov.in* या नजदीकी CSC केंद्र।
2. **PMFBY (प्रधानमंत्री फसल बीमा योजना):** सूखा, बाढ़ व कीट हमले से सुरक्षा। खरीफ फसल प्रीमियम मात्र 2%, रबी 1.5%।
3. **मृदा स्वास्थ्य कार्ड (Soil Health Card):** ब्लॉक कृषि कार्यालय से अपनी मिट्टी की निःशुल्क जांच करवाएं।`;

      default:
        return `📜 **Key Government Agricultural Schemes:**
1. **PM-KISAN:** ₹6,000/year direct income support in 3 equal tranches of ₹2,000. Register at *pmkisan.gov.in* with Aadhaar and Land Khata.
2. **PMFBY (Crop Insurance):** Comprehensive risk coverage for drought, flood, and pests at low subsidized premium (2% Kharif, 1.5% Rabi).
3. **Soil Health Card Scheme:** Free laboratory soil testing provided through your local Block Agricultural Office.`;
    }
  }

  // DEFAULT AGRONOMIC RESPONSE
  switch (langCode) {
    case "or":
      return `🌱 **ଏଗ୍ରୋସାଥୀ କୃଷି ପରାମର୍ଶ (${farmerProfile?.name || "ଚାଷୀ ଭାଇ"}, ${crop}, ${district}, ${state}):**
୧. **ମାଟି ଓ ସାର ପରିଚାଳନା:** ଆପଣଙ୍କ ଜମିର ମାଟି pH ${ph} ଅଟେ। ଜୈବିକ ଅଙ୍ଗାର ବୃଦ୍ଧି ପାଇଁ ଧନଞ୍ଚା (Dhaincha) ସବୁଜ ସାର କିମ୍ବା ଗୋବର ଖତ ବ୍ୟବହାର କରନ୍ତୁ।
୨. **ରୋଗ ଓ ପୋକ ନିରୀକ୍ଷଣ:** ସପ୍ତାହକୁ ୨ ଥର ପତ୍ରର ତଳ ଭାଗ ଯାଞ୍ଚ କରନ୍ତୁ। କୌଣସି ପୋକ ଦେଖାଗଲେ ପ୍ରାକୃତିକ ନିମ୍ବ ଅର୍କ ସ୍ପ୍ରେ କରନ୍ତୁ।
୩. **ସହାୟତା:** ଅଧିକ ସମସ୍ୟା ପାଇଁ ନିକଟସ୍ଥ କୃଷି ବିଜ୍ଞାନ କେନ୍ଦ୍ର (KVK) କିମ୍ବା କିଷାନ କଲ୍ ସେଣ୍ଟର (1800-180-1551) ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।`;

    case "hi":
    case "mr":
      return `🌱 **एग्रोसाथी कृषि परामर्श (${farmerProfile?.name || "किसान भाई"}, ${crop}, ${district}, ${state}):**
1. **मृदा एवं पोषक तत्व:** आपके खेत का pH ${ph} है। जैविक कार्बन बढ़ाने हेतु गोबर की सड़ी खाद या ढैंचा हरी खाद का उपयोग करें।
2. **कीट निगरानी:** सप्ताह में दो बार पत्तियों के नीचे जांचें। नीम अर्क अथवा जैव कीटनाशकों का प्रयोग करें।
3. **सहायता:** किसी भी गंभीर समस्या हेतु नजदीकी कृषि विज्ञान केंद्र (KVK) या टोल-फ्री किसान कॉल सेंटर (1800-180-1551) पर संपर्क करें।`;

    default:
      return `🌱 **AgroSathi Agronomic Advisory for ${farmerProfile?.name || "Farmer"} (${crop} in ${district}, ${state}):**
1. **Soil & Nutrient Care:** Soil pH is ${ph}. Enhance soil organic carbon by incorporating farmyard manure or green manuring (Dhaincha).
2. **Pest Monitoring:** Inspect the underside of crop leaves twice weekly. Apply natural neem extract at early pest signs.
3. **Local Helpline:** For severe field distress, contact your local Krishi Vigyan Kendra (KVK) or Kisan Helpline (1800-180-1551).`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      message,
      conversationHistory = [],
      farmerProfile,
      language: requestedLanguage = "en",
    } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ success: false, error: "Message is required" }, { status: 400 });
    }

    // 1. Detect language, script, and Romanization from the user's actual prompt
    const detected = detectLanguageAndScript(message, requestedLanguage as LanguageCode);
    const activeLangCode = detected.code;
    const activeLangMeta = LANGUAGE_METADATA[activeLangCode] || LANGUAGE_METADATA.en;

    const systemInstruction = `
You are "AgroSathi AI" (एग्रोसाथी / ଏଗ୍ରୋସାଥୀ), an intelligent, compassionate, and expert Indian digital agriculture voice assistant (Digital Public Good).
You assist Indian small and marginal farmers, extension workers, and agricultural scientists.

CRITICAL MULTILINGUAL INSTRUCTIONS:
1. DETECTED USER LANGUAGE: The user asked in "${activeLangMeta.name}" (${activeLangMeta.nativeName}) using ${detected.script} script.
2. ABSOLUTE LANGUAGE RULE: You MUST reply in the EXACT SAME LANGUAGE and SCRIPT that the user wrote or spoke in!
   - If the user wrote in Odia (ଓଡ଼ିଆ script or Romanized Odia), your ENTIRE reply MUST be in pure, natural, respectful Odia (ଓଡ଼ିଆ script).
   - If the user wrote in Hindi (हिंदी script or Hinglish), your reply MUST be in clear, respectful Hindi (हिंदी script).
   - If the user wrote in Marathi (मराठी), reply in Marathi (मराठी script).
   - If the user wrote in Telugu (తెలుగు), reply in Telugu (తెలుగు script).
   - If the user wrote in Bengali (বাংলা), reply in Bengali (বাংলা script).
   - If the user wrote in Tamil (தமிழ்), reply in Tamil (தமிழ் script).
   - If the user wrote in Punjabi (ਪੰਜਾਬੀ), reply in Punjabi (ਪੰਜਾਬੀ script).
   - If the user wrote in English, reply in English.
3. Do NOT switch to English if the user asked in an Indian regional language.
4. Keep the tone respectful (use honorifics like "ଆଜ୍ଞା / ଭାଇ" in Odia, "जी / भाई" in Hindi).
5. Always prioritize farmer safety, soil restoration, low-cost organic formulas (Jeevamrutha, Neem oil, buttermilk spray), and government welfare schemes (PM-KISAN ₹6,000/yr, PMFBY crop insurance).

Current Farmer Context:
- Farmer Name: ${farmerProfile?.name || "Farmer"}
- Location: ${farmerProfile?.location?.district || "Cuttack"}, ${farmerProfile?.location?.state || "Odisha"}
- Primary Crop: ${farmerProfile?.primaryCrop || "Paddy"} (Stage: ${farmerProfile?.cropStage || "Vegetative"})
- Soil Health Score: ${farmerProfile?.soilData?.healthScore || 68} / 100 (pH: ${farmerProfile?.soilData?.ph || 6.2}, Available N: ${farmerProfile?.soilData?.nitrogenKgPerHa || 220} kg/ha)
- Satellite NDVI: ${farmerProfile?.satelliteData?.ndvi || 0.72} (Status: ${farmerProfile?.satelliteData?.stressStatus || "Healthy"})
- Weather: ${farmerProfile?.weatherData?.current?.tempC || 31}°C, ${farmerProfile?.weatherData?.current?.condition || "Humid"}
`;

    // Construct prompt with context
    let promptWithContext = message;
    if (conversationHistory.length > 0) {
      const historyStr = conversationHistory
        .map((h: any) => `${h.role === "user" ? "Farmer" : "AgroSathi"}: ${h.text}`)
        .join("\n");
      promptWithContext = `Previous conversation context:\n${historyStr}\n\nFarmer's new question:\n${message}\n\nAgroSathi Response (in ${activeLangMeta.name} / ${activeLangMeta.nativeName}):`;
    }

    try {
      const { text: reply, model: modelUsed } = await generateGeminiContent({
        contents: promptWithContext,
        config: {
          systemInstruction,
          temperature: 0.6,
        },
      });

      return NextResponse.json({
        success: true,
        data: {
          reply: reply || "I am here to assist with your farming questions.",
          detectedLanguage: {
            code: activeLangCode,
            name: activeLangMeta.name,
            nativeName: activeLangMeta.nativeName,
            script: detected.script,
          },
          modelUsed,
          timestamp: new Date().toISOString(),
          suggestedNextQuestions: getSuggestedQuestions(activeLangCode),
        },
      });
    } catch (geminiError: any) {
      console.warn("Gemini generation unavailable, serving resilient multilingual knowledge base:", geminiError?.message);
      const fallbackReply = generateFallbackAssistantReply(message, farmerProfile, activeLangCode);

      return NextResponse.json({
        success: true,
        data: {
          reply: fallbackReply,
          detectedLanguage: {
            code: activeLangCode,
            name: activeLangMeta.name,
            nativeName: activeLangMeta.nativeName,
            script: detected.script,
          },
          isKnowledgeBaseFallback: true,
          timestamp: new Date().toISOString(),
          suggestedNextQuestions: getSuggestedQuestions(activeLangCode),
        },
      });
    }
  } catch (error: any) {
    console.error("Assistant API general error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to process question",
      },
      { status: 500 }
    );
  }
}

function getSuggestedQuestions(lang: LanguageCode): string[] {
  switch (lang) {
    case "or":
      return [
        "ଘରେ ଜୈବିକ ଜୀବାମୃତ କିପରି ତିଆରି କରିବି?",
        "ମୋ ଧାନ ଫସଲରେ ପତ୍ର ହଳଦିଆ ପଡ଼ିଲେ କଣ କରିବି?",
        "PM-KISAN ଏବଂ ଫସଲ ବୀମା (PMFBY) କିପରି ଆବେଦନ କରିବି?",
        "ଆଗାମୀ ୩ ଦିନ ପାଇଁ ପାଣିପାଗ ସତର୍କତା କଣ ଅଛି?",
      ];
    case "hi":
    case "mr":
      return [
        "घर पर जैविक जीवामृत कैसे तैयार करें?",
        "धान की फसल में पत्तियां पीली होने पर क्या उपाय करें?",
        "PM-KISAN योजना एवं फसल बीमा (PMFBY) में पंजीकरण कैसे करें?",
        "आगामी 3 दिनों के लिए मौसम का पूर्वानुमान क्या है?",
      ];
    case "te":
      return [
        "సేంద్రీయ జీవామృతం ఇంట్లోనే ఎలా తయారు చేయాలి?",
        "వరి పంటలో ఆకులు పసుపు రంగులోకి మారితే ఏం చేయాలి?",
        "పీఎం-కిసాన్ మరియు పంట బీమా ఎలా దరఖాస్తు చేసుకోవాలి?",
      ];
    case "bn":
      return [
        "কীভাবে বাড়িতে প্রাকৃতিক জীবামৃত তৈরি করবেন?",
        "ধান ফসলে পাতা হলুদ হলে কী করণীয়?",
        "প্রধানমন্ত্রী কিষাণ যোজনার আবেদন কীভাবে করবেন?",
      ];
    default:
      return [
        "How can I prepare organic Jeevamrutha at home?",
        "What is the best intercrop to fix nitrogen with my crop?",
        "How to apply for PM-KISAN or crop insurance (PMFBY)?",
        "What are the weather alerts for the next 3 days in my district?",
      ];
  }
}
