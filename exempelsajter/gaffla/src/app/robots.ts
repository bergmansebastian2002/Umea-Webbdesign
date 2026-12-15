import type { MetadataRoute } from "next";

// Exempelsajt med påhittad restaurang: inget ska indexeras.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
