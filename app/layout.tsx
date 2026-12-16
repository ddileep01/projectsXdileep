import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import "./globals.css";

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const display = Inter_Tight({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  title: {
    default: "Dileep · Full stack developer, designer & visual storyteller",
    template: "%s · Dileep",
  },
  description:
    "Dileep builds digital products and creates visual stories: full stack development, UI/UX and motion design, data science (M.Tech, BITS Pilani) and photography, from Hyderabad. He also runs FXBazaar, a video-invitation studio.",
};

export const viewport: Viewport = { themeColor: "#000000" };

/** Every page shares the header, the reading-progress line, and the contact panel + footer at the bottom. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <div className="site">
          <div className="progress" aria-hidden="true" />
          <Header />
          <main>{children}</main>
          <Closing />
        </div>
      </body>
    </html>
  );
}
