"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
  // Dev only: lets a hidden preview pane drive timelines to exact progress.
  const w = window as unknown as { __st: typeof ScrollTrigger; __gsap: typeof gsap };
  w.__st = ScrollTrigger;
  w.__gsap = gsap;
}

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Only run scroll scenes when the visitor has not asked for less motion. */
export const MOTION = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger };
