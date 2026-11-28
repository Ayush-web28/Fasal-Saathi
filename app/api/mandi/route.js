import { NextResponse } from "next/server";

const MANDI_DATA = {
  wheat: {
    cropHindi: "गेहूं",
    cropEnglish: "Wheat",
    unit: "₹ / क्विंटल",
    mandis: [
      { name: "लखनऊ मंडी", city: "Lucknow", price: 2450, min: 2380, max: 2510, trend: "+40" },
      { name: "कानपुर मंडी", city: "Kanpur", price: 2380, min: 2310, max: 2430, trend: "+15" },
      { name: "बाराबंकी मंडी", city: "Barabanki", price: 2410, min: 2350, max: 2460, trend: "+25" },
      { name: "सीतापुर मंडी", city: "Sitapur", price: 2340, min: 2290, max: 2390, trend: "-10" },
    ],
  },
  paddy: {
    cropHindi: "धान",
    cropEnglish: "Paddy (Rice)",
    unit: "₹ / क्विंटल",
    mandis: [
      { name: "करनाल मंडी", city: "Karnal", price: 2320, min: 2260, max: 2380, trend: "+55" },
      { name: "लखनऊ मंडी", city: "Lucknow", price: 2260, min: 2200, max: 2310, trend: "+20" },
      { name: "वाराणसी मंडी", city: "Varanasi", price: 2215, min: 2170, max: 2260, trend: "+10" },
      { name: "गोरखपुर मंडी", city: "Gorakhpur", price: 2190, min: 2140, max: 2230, trend: "0" },
    ],
  },
  onion: {
    cropHindi: "प्याज",
    cropEnglish: "Onion",
    unit: "₹ / क्विंटल",
    mandis: [
      { name: "लासलगांव मंडी", city: "Lasalgaon", price: 2850, min: 2600, max: 3050, trend: "+120" },
      { name: "पुणे मंडी", city: "Pune", price: 2740, min: 2550, max: 2900, trend: "+80" },
      { name: "इंदौर मंडी", city: "Indore", price: 2620, min: 2450, max: 2780, trend: "+45" },
      { name: "लखनऊ मंडी", city: "Lucknow", price: 2690, min: 2500, max: 2820, trend: "+60" },
    ],
  },
  potato: {
    cropHindi: "आलू",
    cropEnglish: "Potato",
    unit: "₹ / क्विंटल",
    mandis: [
      { name: "आगरा मंडी", city: "Agra", price: 1480, min: 1390, max: 1560, trend: "+35" },
      { name: "कानपुर मंडी", city: "Kanpur", price: 1420, min: 1350, max: 1490, trend: "+20" },
      { name: "लखनऊ मंडी", city: "Lucknow", price: 1450, min: 1380, max: 1520, trend: "+30" },
      { name: "इंदौर मंडी", city: "Indore", price: 1390, min: 1310, max: 1460, trend: "-15" },
    ],
  },
  mustard: {
    cropHindi: "सरसों",
    cropEnglish: "Mustard",
    unit: "₹ / क्विंटल",
    mandis: [
      { name: "जयपुर मंडी", city: "Jaipur", price: 5680, min: 5520, max: 5800, trend: "+90" },
      { name: "अलवर मंडी", city: "Alwar", price: 5620, min: 5480, max: 5750, trend: "+70" },
      { name: "आगरा मंडी", city: "Agra", price: 5590, min: 5450, max: 5710, trend: "+40" },
      { name: "कानपुर मंडी", city: "Kanpur", price: 5510, min: 5390, max: 5620, trend: "+15" },
    ],
  },
};

function detectCrop(query = "") {
  const q = query.toLowerCase();
  if (/धान|paddy|rice|chawal|चावल/.test(q)) return "paddy";
  if (/प्याज|onion|kanda|कांदा/.test(q)) return "onion";
  if (/आलू|potato|aloo/.test(q)) return "potato";
  if (/सरसों|mustard|sarson/.test(q)) return "mustard";
  return "wheat";
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("crop") || searchParams.get("q") || "wheat";
  const cropKey = detectCrop(query);
  const data = MANDI_DATA[cropKey] || MANDI_DATA.wheat;

  const sorted = [...data.mandis].sort((a, b) => b.price - a.price);
  const bestMandi = sorted[0];

  return NextResponse.json({
    cropKey,
    cropHindi: data.cropHindi,
    cropEnglish: data.cropEnglish,
    unit: data.unit,
    mandis: sorted,
    bestMandi,
    summaryHindi: `आज ${bestMandi.name} में ${data.cropHindi} का सबसे अच्छा भाव ₹${bestMandi.price.toLocaleString("en-IN")}/क्विंटल है।`,
    updatedAt: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  });
}
