"use client";

import Image from "next/image";

import { Lank as Link, useT } from "@/components/Sprak";

import loggaLjus from "@/bilder/logga-ntba-ljus-botten.webp";
import loggaMork from "@/bilder/logga-ntba-mork-botten.webp";

/** Nice To Be Alives logga. `botten` styr om ordmärket ska vara svart eller vitt. */
export default function Logo({
  botten = "ljus",
  className = "",
  prioritet = false,
}: {
  botten?: "ljus" | "mork";
  className?: string;
  prioritet?: boolean;
}) {
  const t = useT();
  return (
    <Link
      href="/"
      className={`inline-block shrink-0 ${className}`}
      aria-label={t("Nice To Be Alive, till startsidan", "Nice To Be Alive, go to the home page")}
    >
      <Image
        src={botten === "ljus" ? loggaLjus : loggaMork}
        alt="Nice To Be Alive"
        sizes="176px"
        priority={prioritet}
        className="h-auto w-full"
      />
    </Link>
  );
}
