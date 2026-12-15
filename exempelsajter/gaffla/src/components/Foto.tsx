/**
 * Foto från Unsplash i rätt storlek: Unsplash skalar och komprimerar själv
 * via URL-parametrar, så vi bygger srcset direkt mot deras CDN.
 */
type Props = {
  id: string;
  alt: string;
  sizes: string;
  className?: string;
  prioritet?: boolean;
  /** Önskat bildförhållande, t.ex. 4/5. Utelämnat = originalets. */
  forhallande?: number;
};

const BREDDER = [480, 768, 1080, 1440, 1920, 2400];

export default function Foto({ id, alt, sizes, className, prioritet, forhallande }: Props) {
  const url = (w: number) => {
    const h = forhallande ? `&h=${Math.round(w / forhallande)}&fit=crop` : "";
    return `https://images.unsplash.com/photo-${id}?w=${w}${h}&q=72&auto=format`;
  };
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Unsplash-CDN skalar bilderna
    <img
      src={url(1440)}
      srcSet={BREDDER.map((w) => `${url(w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={prioritet ? "eager" : "lazy"}
      fetchPriority={prioritet ? "high" : undefined}
      decoding="async"
    />
  );
}
