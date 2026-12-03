import { delningsbild } from "@/lib/delningsbild";

export const alt = "Nice To Be Alive - Bli varandras livförsäkring";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Den svenska delningsbilden. Den engelska ligger i app/bild-en. Båda ritas i lib/delningsbild. */
export default function OgBild() {
  return delningsbild("sv");
}
