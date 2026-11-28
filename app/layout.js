import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "Fasal Saathi — आपकी फसल, आपकी आवाज़ | Voice-First Farm Advisory",
  description:
    "Voice-first agricultural advisory for Indian farmers in Hindi, Marathi, Telugu, Tamil, Odia, and English. Powered by Wispr Flow & Gemini.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi" className={`${devanagari.variable} ${jakarta.variable}`}>
      <body className="bg-cream text-forest antialiased min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
