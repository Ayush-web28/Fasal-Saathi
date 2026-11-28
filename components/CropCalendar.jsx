"use client";

import { useState } from "react";

const CROP_TASKS = {
  wheat: {
    name: "गेहूं (Wheat)",
    icon: "🌾",
    tasks: {
      north: [
        "बुवाई के 21 दिन बाद पहली सिंचाई (CRI अवस्था) ज़रूर करें।",
        "यूरिया की पहली टॉप ड्रेसिंग (25-30 किलो/एकड़) सिंचाई के बाद दें।",
        "पीला रतुआ (Yellow Rust) से बचाव के लिए पत्तों की जांच करें।",
      ],
      central: [
        "हल्की सिंचाई करें और खरपतवार नियंत्रण के लिए निराई करें।",
        "जिंक की कमी दिखने पर जिंक सल्फेट का छिड़काव करें।",
      ],
      west: [
        "सुबह-शाम तापमान के अनुसार 15 दिन के अंतराल पर सिंचाई करें।",
        "दीमक से बचाव के लिए खेत की मेड़ साफ रखें।",
      ],
    },
  },
  paddy: {
    name: "धान (Paddy)",
    icon: "🌱",
    tasks: {
      north: [
        "नर्सरी की तैयारी और बीज उपचार (कार्बेन्डाजिम 2 ग्राम/किलो) करें।",
        "खेत में 2-3 सेमी पानी का स्तर बनाए रखें।",
      ],
      central: [
        "कल्ले फूटने की अवस्था में यूरिया की दूसरी किस्त दें।",
        "तना छेदक कीट के लिए फेरोमोन ट्रैप लगाएं।",
      ],
      west: [
        "जैविक खाद और हरी खाद का उपयोग बढ़ाएं।",
        "जल निकासी की उचित व्यवस्था रखें।",
      ],
    },
  },
  mustard: {
    name: "सरसों (Mustard)",
    icon: "🌼",
    tasks: {
      north: [
        "माहू (Aphids) कीट से बचाव के लिए पीले चिपचिपे ट्रैप लगाएं।",
        "फूल आने पर हल्की सिंचाई करें, अधिक पानी न भरें।",
      ],
      central: [
        "सल्फर (गंधक) 10 किलो/एकड़ डालने से तेल की मात्रा बढ़ती है।",
        "पाला पड़ने पर खेत की मेड़ पर हल्का धुआं करें।",
      ],
      west: [
        "35-40 दिन बाद पहली सिंचाई और निराई-गुड़ाई करें।",
        "सफेद रतुआ रोग के लक्षण दिखने पर तुरंत सलाह लें।",
      ],
    },
  },
};

export default function CropCalendar() {
  const [crop, setCrop] = useState("wheat");
  const [region, setRegion] = useState("north");

  const currentCrop = CROP_TASKS[crop] || CROP_TASKS.wheat;
  const tasks = currentCrop.tasks[region] || currentCrop.tasks.north;

  const currentMonth = new Date().toLocaleDateString("hi-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="rounded-3xl bg-white/90 border border-soil/20 shadow-warm p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-soil/15">
        <div>
          <h3 className="text-xl font-extrabold text-forest font-devanagari flex items-center gap-2">
            <span>📅</span>
            <span>फसल कैलेंडर • Crop Calendar</span>
          </h3>
          <p className="text-xs text-soil font-semibold mt-0.5 font-devanagari">
            इस महीने के ज़रूरी काम ({currentMonth})
          </p>
        </div>
      </div>

      {/* Crop & Region Selectors */}
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <div className="flex flex-wrap gap-2 flex-1">
          {Object.entries(CROP_TASKS).map(([key, val]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCrop(key)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all min-h-[42px] font-devanagari ${
                crop === key
                  ? "bg-forest text-cream shadow-sm"
                  : "bg-wheat/70 text-forest hover:bg-wheat"
              }`}
            >
              {val.icon} {val.name}
            </button>
          ))}
        </div>

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          aria-label="Select Region"
          className="px-4 py-2 rounded-xl bg-cream border border-soil/25 text-forest font-semibold text-sm min-h-[42px]"
        >
          <option value="north">उत्तर भारत (UP, Punjab, Haryana)</option>
          <option value="central">मध्य भारत (MP, Chhattisgarh)</option>
          <option value="west">पश्चिम भारत (Maharashtra, Rajasthan)</option>
        </select>
      </div>

      {/* Monthly Checklist */}
      <ul className="mt-5 space-y-2.5">
        {tasks.map((task, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 p-3.5 rounded-xl bg-cream/90 border border-leaf/20"
          >
            <span className="w-6 h-6 rounded-full bg-leaf text-cream text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <span className="text-sm sm:text-base text-earth font-devanagari leading-relaxed">
              {task}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
