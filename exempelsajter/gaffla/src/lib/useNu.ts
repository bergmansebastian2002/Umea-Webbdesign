"use client";

import { useSyncExternalStore } from "react";

import { lasNu, type Nu } from "./tid";

function prenumerera(andrad: () => void) {
  const id = window.setInterval(andrad, 30_000);
  return () => window.clearInterval(id);
}

// Ögonblicksbilden ändras en gång per minut, så React renderar inte i onödan.
const minutNu = () => Math.floor(Date.now() / 60_000);
const ingenTid = () => null;

/** Svensk tid i webbläsaren, null under serverrendering. */
export function useNu(): Nu | null {
  const minut = useSyncExternalStore(prenumerera, minutNu, ingenTid);
  return minut === null ? null : lasNu(minut * 60_000);
}
