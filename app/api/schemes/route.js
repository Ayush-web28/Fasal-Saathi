import { NextResponse } from "next/server";

const SCHEMES = [
  {
    id: "pm-kisan",
    nameHindi: "पीएम-किसान सम्मान निधि (PM-KISAN)",
    nameEnglish: "PM-KISAN Samman Nidhi",
    benefit: "₹6,000 प्रति वर्ष (3 किस्तों में)",
    summaryHindi:
      "PM-KISAN में हर साल ₹6,000 सीधे बैंक खाते में आते हैं। नज़दीकी CSC केंद्र या pmkisan.gov.in पर आवेदन करें।",
    eligibility: [
      "खेती योग्य ज़मीन का मालिक किसान होना चाहिए",
      "आधार कार्ड और बैंक खाता लिंक होना ज़रूरी है",
      "e-KYC पूरा होना चाहिए",
    ],
    howToApply: "आधार कार्ड, खतौनी और बैंक पासबुक लेकर नज़दीकी CSC केंद्र जाएं।",
  },
  {
    id: "pmfby",
    nameHindi: "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
    nameEnglish: "Pradhan Mantri Fasal Bima Yojana",
    benefit: "प्राकृतिक आपदा से फसल नुकसान पर पूरा मुआवज़ा",
    summaryHindi:
      "बाढ़, सूखा या ओलावृष्टि से फसल खराब होने पर कम प्रीमियम (रबी 1.5%, खरीफ 2%) में पूरा बीमा सुरक्षा।",
    eligibility: [
      "सभी किसान (बटाईदार और किराएदार किसान भी पात्र)",
      "बुवाई के 10 दिन के अंदर या अंतिम तिथि से पहले आवेदन",
      "फसल ऋण (KCC) लेने वाले किसानों के लिए आसान पंजीकरण",
    ],
    howToApply: "बैंक शाखा, CSC केंद्र या pmfby.gov.in पर फसल बीमा कराएं।",
  },
  {
    id: "soil-health-card",
    nameHindi: "मृदा स्वास्थ्य कार्ड (Soil Health Card)",
    nameEnglish: "Soil Health Card Scheme",
    benefit: "मुफ़्त मिट्टी जांच और सही खाद की मात्रा",
    summaryHindi:
      "हर 2 साल में खेत की मिट्टी की मुफ्त जांच होती है, जिससे पता चलता है कि किस खाद की कितनी जरूरत है।",
    eligibility: [
      "भारत के सभी किसान इस योजना के पात्र हैं",
      "खेत की मिट्टी का नमूना कृषि विज्ञान केंद्र या ब्लॉक ऑफिस में दें",
    ],
    howToApply: "अपने ब्लॉक के कृषि अधिकारी या कृषि विज्ञान केंद्र (KVK) से संपर्क करें।",
  },
  {
    id: "kcc",
    nameHindi: "किसान क्रेडिट कार्ड (KCC)",
    nameEnglish: "Kisan Credit Card",
    benefit: "सिर्फ 4% सालाना ब्याज पर खेती के लिए कर्ज",
    summaryHindi:
      "बीज, खाद और कृषि यंत्र के लिए कम ब्याज दर (समय पर चुकाने पर 4%) पर तुरंत ऋण सुविधा।",
    eligibility: [
      "जमीन मालिक किसान, पट्टेदार या पशुपालक किसान",
      "आयु 18 से 75 वर्ष के बीच",
      "कोई पुराना बैंक डिफ़ॉल्ट न हो",
    ],
    howToApply: "अपनी नज़दीकी सरकारी बैंक या सहकारी बैंक शाखा में फॉर्म जमा करें।",
  },
];

const PROACTIVE_ALERTS = [
  {
    id: "alert-1",
    type: "scheme",
    icon: "🏛️",
    titleHindi: "PM-KISAN e-KYC अंतिम तिथि नज़दीक",
    messageHindi:
      "अगली किस्त पाने के लिए अपना e-KYC और बैंक-आधार लिंक 30 नवंबर से पहले पूरा करें।",
  },
  {
    id: "alert-2",
    type: "weather",
    icon: "🌧️",
    titleHindi: "मौसम चेतावनी: अगले 48 घंटे बारिश के आसार",
    messageHindi:
      "उत्तर भारत के कई जिलों में हल्की बारिश हो सकती है। कटी हुई फसल को ढककर रखें और छिड़काव रोकें।",
  },
  {
    id: "alert-3",
    type: "pest",
    icon: "🐛",
    titleHindi: "गेहूं में पीला रतुआ (Yellow Rust) सतर्कता",
    messageHindi:
      "सुबह की नमी के कारण पत्तों पर पीला पाउडर दिख सकता है। लक्षण दिखते ही प्रोपिकोनाज़ोल का छिड़काव करें।",
  },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "").toLowerCase();

  let matched = SCHEMES;
  if (query.includes("bima") || query.includes("pmfby") || query.includes("बीमा")) {
    matched = [SCHEMES[1], SCHEMES[0]];
  } else if (query.includes("soil") || query.includes("मिट्टी") || query.includes("मृदा")) {
    matched = [SCHEMES[2], SCHEMES[0]];
  } else if (query.includes("kcc") || query.includes("credit") || query.includes("कर्ज")) {
    matched = [SCHEMES[3], SCHEMES[0]];
  } else if (query.includes("kisan") || query.includes("pm-kisan") || query.includes("किसान")) {
    matched = [SCHEMES[0], SCHEMES[1]];
  }

  return NextResponse.json({
    schemes: matched,
    alerts: PROACTIVE_ALERTS,
  });
}
