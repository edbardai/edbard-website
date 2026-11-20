"use client";

import { useRef } from "react";
import { gsap, MOTION, useIsoLayoutEffect } from "@/lib/gsap";

const TEXT =
  "Not a video library. A tutor that reads your material, teaches it out loud, and checks that it stuck.";

/** One sentence that is read out as you scroll: each word darkens in turn. */
export function Statement() {
  const root = useRef<HTMLParagraphElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo(
        el.querySelectorAll(".sw"),
        { color: "#d4d6db" },
        {
          color: "#14161c",
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.5 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-24 sm:py-36">
      <p ref={root} className="serif text-[clamp(2rem,5.2vw,4rem)] leading-[1.12]">
        {TEXT.split(" ").map((w, i, a) => (
          <span key={i} className="sw">
            {w}
            {i < a.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    </section>
  );
}
