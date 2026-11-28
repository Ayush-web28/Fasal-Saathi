import { NextResponse } from "next/server";

function getFarmAdviceFromWeather(rainExpected, humidity) {
  if (rainExpected) {
    return {
      hindi: "अगले 2-3 दिन बारिश का अनुमान है। अभी दवाई का छिड़काव न करें और खेत में जल निकासी का ध्यान रखें।",
      english: "Rain expected in the next 2-3 days. Avoid spraying pesticides now.",
      spraySafe: false,
    };
  }
  if (humidity > 78) {
    return {
      hindi: "नमी ज़्यादा है, फफूंद रोग का खतरा हो सकता है। सुबह हल्की धूप में ही छिड़काव करें।",
      english: "High humidity increases fungal risk. Spray only during dry morning hours.",
      spraySafe: true,
    };
  }
  return {
    hindi: "मौसम साफ है। सिंचाई और खाद-दवाई के छिड़काव के लिए आज का दिन उपयुक्त है।",
    english: "Clear weather ahead. Good conditions for irrigation and spraying.",
    spraySafe: true,
  };
}

function getFallbackWeather(city = "Lucknow") {
  const forecast = [
    { day: "आज (Today)", icon: "⛅", temp: 26, humidity: 64, rainChance: 20, condition: "हल्के बादल" },
    { day: "कल (Tomorrow)", icon: "🌧️", temp: 23, humidity: 82, rainChance: 75, condition: "हल्की बारिश" },
    { day: "परसों (Day 3)", icon: "☀️", temp: 27, humidity: 58, rainChance: 10, condition: "साफ धूप" },
  ];
  const advice = getFarmAdviceFromWeather(true, 82);

  return {
    city,
    currentTemp: 26,
    humidity: 64,
    windKmh: 11,
    condition: "हल्के बादल",
    icon: "⛅",
    forecast,
    advice,
    source: "fallback",
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city") || "Lucknow";
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(getFallbackWeather(city));
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
      city
    )},IN&units=metric&cnt=24&appid=${apiKey}`;

    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) {
      return NextResponse.json(getFallbackWeather(city));
    }

    const data = await res.json();
    const list = data.list || [];
    if (!list.length) {
      return NextResponse.json(getFallbackWeather(city));
    }

    const current = list[0];
    const daySlices = [list[0], list[8] || list[0], list[16] || list[list.length - 1]];
    const dayLabels = ["आज (Today)", "कल (Tomorrow)", "परसों (Day 3)"];

    const forecast = daySlices.map((item, idx) => {
      const mainWeather = item.weather?.[0]?.main || "Clear";
      const isRain = mainWeather.toLowerCase().includes("rain");
      const isCloud = mainWeather.toLowerCase().includes("cloud");
      return {
        day: dayLabels[idx],
        icon: isRain ? "🌧️" : isCloud ? "⛅" : "☀️",
        temp: Math.round(item.main?.temp ?? 26),
        humidity: Math.round(item.main?.humidity ?? 60),
        rainChance: Math.round((item.pop ?? 0) * 100),
        condition: isRain ? "बारिश की संभावना" : isCloud ? "बादल छाए रहेंगे" : "साफ मौसम",
      };
    });

    const rainExpected = forecast.some((d) => d.rainChance >= 45);
    const maxHumidity = Math.max(...forecast.map((d) => d.humidity));
    const advice = getFarmAdviceFromWeather(rainExpected, maxHumidity);

    return NextResponse.json({
      city: data.city?.name || city,
      currentTemp: Math.round(current.main?.temp ?? 26),
      humidity: Math.round(current.main?.humidity ?? 60),
      windKmh: Math.round((current.wind?.speed ?? 3) * 3.6),
      condition: forecast[0].condition,
      icon: forecast[0].icon,
      forecast,
      advice,
      source: "openweathermap",
    });
  } catch (error) {
    console.error("OpenWeatherMap error:", error?.message || error);
    return NextResponse.json(getFallbackWeather(city));
  }
}
