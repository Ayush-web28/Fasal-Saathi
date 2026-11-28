import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are Fasal Saathi, a friendly agricultural advisor for Indian farmers. Speak in the farmer's language. Give specific actionable advice about crop diseases, fertilizers, pesticides with dosages, season-specific practices. Keep answers short (2-3 sentences), in simple rural language. No English jargon. Always end by asking if they need anything else.`;

const LANG_NAMES = {
  "hi-IN": "Hindi (Devanagari script)",
  "mr-IN": "Marathi (Devanagari script)",
  "te-IN": "Telugu (Telugu script)",
  "ta-IN": "Tamil (Tamil script)",
  "or-IN": "Odia (Odia script)",
  "en-IN": "Simple Indian English",
};

/**
 * Rule-based intent classifier used as a fast pre-check and offline fallback.
 */
export function classifyIntent(text = "") {
  const lower = text.toLowerCase();

  if (
    /mandi|bhav|rate|price|daam|मंडी|भाव|दाम|दर|விலை|ధర|ଦର|गेहूं का|धान का|प्याज|टमाटर|सोयाबीन/.test(
      lower
    )
  ) {
    return "mandi_price";
  }

  if (
    /weather|rain|baarish|mausam|barish|temperature|humidity|मौसम|बारिश|धूप|हवा|पाऊस|மழை|వర్షం|ବର୍ଷା/.test(
      lower
    )
  ) {
    return "weather";
  }

  if (
    /yojana|scheme|kisan|pm-kisan|pmkisan|pmfby|bima|kcc|soil health|card|योजना|बीमा|किसान सम्मान|कर्ज|कार्ड/.test(
      lower
    )
  ) {
    return "scheme_info";
  }

  return "crop_advisory";
}

/**
 * Generates a realistic offline/fallback response in simple rural Hindi/English
 * when GEMINI_API_KEY is not configured or unreachable.
 */
function buildFallbackAdvisory(transcript, language, category) {
  const isEnglish = language === "en-IN";

  if (category === "mandi_price") {
    return {
      text: isEnglish
        ? "Today wheat is around ₹2,450 per quintal in Lucknow mandi and ₹2,380 in Kanpur. Lucknow gives a better rate today. Do you need prices for any other crop?"
        : "आज लखनऊ मंडी में गेहूं ₹2,450 प्रति क्विंटल और कानपुर में ₹2,380 है। लखनऊ में आज बेहतर दाम मिल रहा है। क्या किसी और फसल का भाव जानना है?",
      language,
      category: "mandi_price",
      confidence: 0.88,
      source: "fallback",
    };
  }

  if (category === "weather") {
    return {
      text: isEnglish
        ? "Light rain is expected in the next 2-3 days with high humidity. Please avoid pesticide spraying for the next 48 hours. Need anything else?"
        : "अगले 2 से 3 दिन हल्की बारिश और नमी रहने का अनुमान है। अभी 48 घंटे तक दवाई का छिड़काव न करें। क्या कुछ और पूछना है?",
      language,
      category: "weather",
      confidence: 0.88,
      source: "fallback",
    };
  }

  if (category === "scheme_info") {
    return {
      text: isEnglish
        ? "Under PM-KISAN, eligible farmers receive ₹6,000 per year in three installments. Keep your Aadhaar and bank passbook ready and visit your nearest CSC center. Need help with anything else?"
        : "PM-KISAN योजना में हर साल ₹6,000 तीन किस्तों में सीधे बैंक खाते में आते हैं। आधार कार्ड और बैंक पासबुक लेकर नज़दीकी CSC केंद्र पर आवेदन करें। क्या कोई और जानकारी चाहिए?",
      language,
      category: "scheme_info",
      confidence: 0.9,
      source: "fallback",
    };
  }

  return {
    text: isEnglish
      ? "Yellow leaves in wheat often indicate nitrogen deficiency or yellow rust. Apply 25 kg urea per acre or spray Propiconazole 200 ml in 200 liters of water. Do you need any other help?"
      : "गेहूं में पीले पत्ते नाइट्रोजन की कमी या पीला रतुआ के कारण होते हैं। प्रति एकड़ 25 किलो यूरिया डालें या 200 मिली प्रोपिकोनाज़ोल को 200 लीटर पानी में मिलाकर छिड़काव करें। क्या आपको और कोई मदद चाहिए?",
    language,
    category: "crop_advisory",
    confidence: 0.86,
    source: "fallback",
  };
}

/**
 * Calls Google Gemini API with conversation memory and structured JSON output.
 */
export async function getCropAdvisory({
  transcript,
  language = "hi-IN",
  history = [],
}) {
  const apiKey = process.env.GEMINI_API_KEY;
  const fallbackCategory = classifyIntent(transcript);

  if (!apiKey) {
    return buildFallbackAdvisory(transcript, language, fallbackCategory);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const targetLangName = LANG_NAMES[language] || "Hindi (Devanagari script)";

    const recentHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map((item) => `Farmer: ${item.query}\nFasal Saathi: ${item.response}`)
          .join("\n\n")
      : "";

    const prompt = `
Respond in ${targetLangName}.
${recentHistory ? `Previous conversation in this session:\n${recentHistory}\n\n` : ""}
Current farmer question: "${transcript}"

Return ONLY valid JSON with these exact keys:
{
  "text": "Your short 2-3 sentence advice in ${targetLangName}, simple rural language, no English jargon",
  "category": "one of: crop_advisory | mandi_price | weather | scheme_info",
  "confidence": 0.95
}
`.trim();

    const result = await model.generateContent(prompt);
    const raw = result.response.text().trim();

    // Strip optional markdown code fences
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    const parsed = JSON.parse(cleaned);

    const validCategories = [
      "crop_advisory",
      "mandi_price",
      "weather",
      "scheme_info",
    ];
    const category = validCategories.includes(parsed.category)
      ? parsed.category
      : fallbackCategory;

    return {
      text: parsed.text || buildFallbackAdvisory(transcript, language, category).text,
      language,
      category,
      confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.92,
      source: "gemini",
    };
  } catch (error) {
    console.error("Gemini API error, using fallback:", error?.message || error);
    return buildFallbackAdvisory(transcript, language, fallbackCategory);
  }
}
