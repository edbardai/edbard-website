"use client";

import { useRef } from "react";
import { gsap, MOTION, useIsoLayoutEffect } from "@/lib/gsap";

const HEADLINE = ["A tutor at the board,", "for anything you need to learn"];

export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // Lines rise out of a mask, then the supporting text follows.
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(el.querySelectorAll(".line-in"), {
        yPercent: 105,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.14,
      }).from(
        el.querySelectorAll(".rise"),
        { y: 22, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 },
        0.55,
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="mx-auto flex max-w-[1100px] flex-col items-center px-5 pb-16 pt-14 text-center sm:pt-[72px]">
      <h1 className="serif text-[clamp(2.6rem,7.2vw,4.75rem)] leading-[1.08] tracking-[-0.025em]">
        {HEADLINE.map((l) => (
          <span key={l} className="nowrap-mask block">
            <span className="line-in block">{l}</span>
          </span>
        ))}
      </h1>
      <p className="rise mt-7 max-w-[700px] text-[clamp(1.05rem,2vw,1.3rem)] leading-[1.55] text-soft">
        Drop in a syllabus, your notes or a past paper. Edbard builds the course
        and teaches every lesson out loud on a live whiteboard, at your pace.
      </p>
      <div className="rise mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <a href="#download" className="btn btn-primary">
          Start a course
        </a>
        <a href="#how" className="btn btn-secondary">
          See a lesson
        </a>
      </div>
      <p className="rise mt-6 text-sm text-faint">
        Free to start · Web, iPhone and iPad
      </p>
    </div>
  );
}
