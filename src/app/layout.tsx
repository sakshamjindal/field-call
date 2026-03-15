import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

// Instrument Serif isn't in next/font/google's stable set,
// so we load it via @next/font local with Google Fonts CSS URL fallback
const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FieldCall — Never Miss a Job Again",
  description:
    "AI receptionist for HVAC, plumbing, electrical, and auto repair. Answers 24/7, books into your calendar, texts after every call.",
  openGraph: {
    title: "FieldCall — Never Miss a Job Again",
    description:
      "AI receptionist for home service businesses. Answers 24/7, books jobs, never loses a lead.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${figtree.variable} ${instrumentSerif.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
