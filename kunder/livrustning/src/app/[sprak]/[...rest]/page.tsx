import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { sprakFran, type SidParams } from "@/lib/seo";

/**
 * Fångar alla adresser som inte är en riktig sida, så att de får sajtens egen
 * 404-sida (not-found.tsx här bredvid) på rätt språk, med sidhuvud och sidfot.
 */
export async function generateMetadata({ params }: SidParams): Promise<Metadata> {
  const en = (await sprakFran(params)) === "en";
  return {
    title: en ? "Page not found" : "Sidan finns inte",
    robots: { index: false, follow: false },
    other: {
      "sidtitel-sv": "Sidan finns inte | Nice To Be Alive",
      "sidtitel-en": "Page not found | Nice To Be Alive",
    },
  };
}

export default function Okand() {
  notFound();
}
