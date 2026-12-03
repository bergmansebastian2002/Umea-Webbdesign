import { delningsbild } from "@/lib/delningsbild";

export const alt = "Nice To Be Alive - Be each other's life insurance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Den engelska delningsbilden, för /en. Den svenska ligger i app/opengraph-image.tsx. */
export default function OgBild() {
  return delningsbild("en");
}
