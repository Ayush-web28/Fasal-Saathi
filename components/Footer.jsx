import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-wheat/80 border-t border-soil/15 text-earth py-10 px-4 sm:px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="font-bold text-forest text-lg font-devanagari">
            🌾 फसल साथी • Fasal Saathi
          </p>
          <p className="text-sm text-earth/85 mt-1">
            Made with ❤️ for Indian Farmers | Scaler × Wispr Flow Hackathon 2026
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm font-semibold text-forest">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/assistant" className="hover:underline">
            Voice Assistant
          </Link>
          <Link href="/dashboard" className="hover:underline">
            Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
