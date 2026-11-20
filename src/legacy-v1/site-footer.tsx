"use client";

import { useRef } from "react";
import { gsap, MOTION, useIsoLayoutEffect } from "@/lib/gsap";
import { Ripple } from "@/components/ripple";

const COLS = [
  { h: "Product", links: ["How it works", "Quick checks", "Pricing", "Download"] },
  { h: "Company", links: ["About", "Contact", "For schools", "Support"] },
  { h: "Legal", links: ["Privacy", "Terms", "Refunds"] },
];

export function SiteFooter() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // Letters rise one by one as the footer scrolls in, and the Ripple turns.
      gsap.fromTo(
        el.querySelectorAll(".big-l"),
        { yPercent: 115 },
        {
          yPercent: 0,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: el.querySelector("[data-big]"), start: "top 98%", end: "top 45%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        el.querySelector("[data-spin]"),
        { rotate: -90, scale: 0.6 },
        {
          rotate: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el.querySelector("[data-big]"), start: "top 98%", end: "top 45%", scrub: 0.6 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <footer ref={root} id="download" className="overflow-hidden border-t border-hair bg-white">
      <div className="mx-auto grid max-w-[1280px] gap-14 px-5 pb-10 pt-16 sm:px-10 lg:grid-cols-[1fr_auto] lg:gap-32">
        <div className="max-w-[420px]">
          <p className="serif text-[clamp(1.8rem,3vw,2.4rem)]">Start with the thing you are stuck on.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#" className="btn btn-primary">Start a course</a>
            <a href="#" className="btn btn-secondary">Open web app</a>
          </div>
          <p className="mt-5 text-sm text-faint">iPhone and iPad apps, and on the web.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="label mb-4 text-faint">{c.h}</p>
              <ul className="flex flex-col gap-3 text-[0.95rem] font-medium">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-accent">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div data-big className="mx-auto flex max-w-[1440px] items-end justify-center gap-[1.5vw] px-3 pt-6 leading-none">
        <div data-spin className="mb-[1.2vw] w-[15vw] max-w-[220px] shrink-0">
          <Ripple className="h-auto w-full text-ink" />
        </div>
        <div className="flex overflow-hidden pb-[1vw] text-[clamp(5rem,23vw,21rem)] font-bold leading-[0.8] tracking-[-0.06em]" aria-label="edbard">
          {"edbard".split("").map((c, i) => (
            <span key={i} aria-hidden className="big-l inline-block">{c}</span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 pb-8 pt-4 text-sm text-faint sm:px-10">
        <span>© Edbard</span>
        <span>A tutor at the board, for anything you need to learn.</span>
      </div>
    </footer>
  );
}
