"use client";

import { useRef } from "react";
import { gsap, MOTION, useIsoLayoutEffect } from "@/lib/gsap";
import { Ripple } from "@/components/ripple";

const ROW_A = ["Data structures", "Organic chemistry", "Contract law", "Linear algebra", "Macroeconomics", "Anatomy"];
const ROW_B = ["Your own notes", "Past papers", "A whole syllabus", "One stubborn topic", "Exam week", "Just curious"];

function Row({ words, outline }: { words: string[]; outline?: boolean }) {
  // Repeated so the row always overflows the viewport.
  const list = [...words, ...words];
  return (
    <div data-row className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
      {list.map((w, i) => (
        <span key={i} className="flex items-center gap-10">
          <span
            className="text-[clamp(2.6rem,7.5vw,6.5rem)] font-semibold leading-none tracking-[-0.04em]"
            style={
              outline
                ? { color: "transparent", WebkitTextStroke: "1.5px var(--ink)" }
                : undefined
            }
          >
            {w}
          </span>
          <Ripple className="size-[clamp(1.6rem,3.2vw,2.8rem)] text-ink" />
        </span>
      ))}
    </div>
  );
}

/** Two rows of subjects, drifting in opposite directions with the scroll. */
export function Marquee() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-row]"));
      const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 };
      gsap.fromTo(rows[0], { xPercent: 0 }, { xPercent: -42, ease: "none", scrollTrigger: st });
      gsap.fromTo(rows[1], { xPercent: -42 }, { xPercent: 0, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-label="What you can learn" className="flex flex-col gap-6 overflow-hidden py-24 sm:py-32">
      <Row words={ROW_A} />
      <Row words={ROW_B} outline />
    </section>
  );
}
