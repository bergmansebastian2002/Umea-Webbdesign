import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { restaurang } from "@/lib/data";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(restaurang.url),
  title: {
    default: "Gaffla – lunchbuffé, pizza och pasta i Umeå",
    template: "%s | Gaffla",
  },
  description:
    "Hemlagad lunchbuffé vardagar 10:30–14:00, stenugnspizza och färsk pasta hela dagen. Ät här eller ring och hämta.",
  // Exempelsajt: ska aldrig indexeras.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#2238c6",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sv-SE" className={bricolage.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#innehall"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gul focus:px-5 focus:py-3 focus:font-semibold"
        >
          Hoppa till innehållet
        </a>
        <Header />
        <main id="innehall" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
