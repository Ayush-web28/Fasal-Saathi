import "./globals.css";

export const metadata = {
  title: "Fasal Saathi — आपकी फसल, आपकी आवाज़ | Voice-First Farm Advisory",
  description:
    "Voice-first agricultural advisory for Indian farmers in Hindi, Marathi, Telugu, Tamil, Odia, and English. Powered by Wispr Flow & Gemini.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-forest antialiased min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
