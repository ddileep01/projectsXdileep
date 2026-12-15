import type { Metadata, Viewport } from "next";
import { Anek_Telugu, Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Newsreader({ variable: "--font-serif", subsets: ["latin"], axes: ["opsz"] });
const telugu = Anek_Telugu({ variable: "--font-telugu", subsets: ["latin", "telugu"] });

export const metadata: Metadata = {
  title: "Dileep — Build, predict, animate",
  description:
    "Dileep, Hyderabad. Full stack development, data science and motion graphics: FXBazaar, InsureXpress, wearable health risk prediction, the horror short Mithra, and travel and food vlogs.",
};

export const viewport: Viewport = { themeColor: "#0d0f0e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${telugu.variable}`}>
      <body>{children}</body>
    </html>
  );
}
