"use client";

export default function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div className="rounded-2xl bg-white/90 border border-sky-700/20 p-4 sm:p-5 shadow-soft">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-soil/15">
        <div className="flex items-center gap-2.5">
          <span className="text-3xl">{data.icon || "⛅"}</span>
          <div>
            <h4 className="font-bold text-forest text-base sm:text-lg font-devanagari">
              {data.city} — मौसम जानकारी
            </h4>
            <p className="text-xs text-earth/80 font-devanagari">
              {data.condition} • नमी {data.humidity}% • हवा {data.windKmh} km/h
            </p>
          </div>
        </div>
        <div className="text-2xl font-extrabold text-forest">
          {data.currentTemp}°C
        </div>
      </div>

      {/* 3-Day Forecast */}
      {data.forecast?.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {data.forecast.map((day) => (
            <div
              key={day.day}
              className="rounded-xl bg-wheat/65 p-3 text-center border border-soil/10"
            >
              <p className="text-xs font-bold text-earth font-devanagari">{day.day}</p>
              <div className="text-2xl my-1">{day.icon}</div>
              <p className="text-base font-extrabold text-forest">{day.temp}°C</p>
              <p className="text-[11px] text-earth/80 font-devanagari mt-0.5">
                💧 {day.rainChance}% बारिश
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Farm Spraying Advice */}
      {data.advice && (
        <div
          className={`mt-3.5 rounded-xl p-3 text-xs sm:text-sm font-semibold font-devanagari flex items-start gap-2 ${
            data.advice.spraySafe
              ? "bg-green-50 text-forest border border-green-200"
              : "bg-amber-50 text-amber-900 border border-amber-200"
          }`}
        >
          <span className="text-base">{data.advice.spraySafe ? "✅" : "⚠️"}</span>
          <span>{data.advice.hindi}</span>
        </div>
      )}
    </div>
  );
}
