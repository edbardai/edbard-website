"use client";

import { useRef } from "react";
import { ArrowUp, Check, Pause, RefreshCw, RotateCcw, RotateCw } from "lucide-react";
import { gsap, MOTION, useIsoLayoutEffect } from "@/lib/gsap";

const TRANSCRIPT =
  "Push puts a new item on the top of the stack. Pop takes the top item off and hands it back to you. Both only ever touch the top, so they take the same tiny amount of time, however big the stack gets.";

const CODE = [
  "stack = [1, 2, 3]",
  "stack.append(4)        # push",
  "top = stack.pop()       # pop",
  "print(top)",
];

const CAPTIONS = [
  "A stack is a pile: the last item in is the first out",
  "Push puts a new item on the top of the stack",
  "Pop takes the top item off and hands it back",
  "print shows it: 4, the last item we pushed",
];

const OUTLINE = [
  { t: "Hook: a pile of plates", time: "0:00", state: "done" },
  { t: "Two operations do all the work", time: "1:48", state: "now" },
  { t: "Quick check", time: "4:40", state: "todo" },
  { t: "Recap", time: "5:52", state: "todo" },
] as const;

const LINE_PITCH = 44; // code line height (40) + gap (4)

function fmt(t: number) {
  const s = Math.round(t);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * The product, live: the Figma "lesson player" built in HTML. On scroll the card
 * settles into place and then the lesson plays on the words, the code highlight
 * walking line by line, items dropping on and off the stack, captions and
 * transcript following. Scroll position is the playhead.
 *
 * Without motion it shows the Figma poster frame (push(4) just landed).
 */
export function LessonPlayer() {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(MOTION, () => {
      const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
      const qa = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const card = q<HTMLElement>("[data-card]");
      const words = qa(".tw");
      const clock = { t: 112 }; // 1:52, the start of "Two operations do all the work"
      const clockEl = q<HTMLElement>("[data-clock]");
      const bar = q<HTMLElement>("[data-bar]");
      const paint = () => {
        clockEl.textContent = fmt(clock.t);
        bar.style.width = `${(clock.t / 378) * 100}%`;
      };

      // 1. Arrival: the card tilts up and settles as it enters the viewport.
      gsap.fromTo(
        card,
        { scale: 0.9, rotateX: 9, y: 70, transformPerspective: 1400, transformOrigin: "50% 0%" },
        {
          scale: 1,
          rotateX: 0,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 28%", scrub: 0.6 },
        },
      );

      // 2. Playback: pinned and scrubbed, about 160% of a viewport.
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top 14%",
          end: "+=160%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
        onUpdate: paint,
      });

      // Code highlight walks the four lines; the active line turns accent blue.
      const hl = q<HTMLElement>("[data-hl]");
      const lines = qa("[data-line]");
      const at = [0, 2.5, 5.5, 8];
      tl.fromTo(hl, { y: 0 }, { y: 0, duration: 0.01 }, 0);
      at.forEach((t, i) => {
        if (i > 0) tl.to(hl, { y: i * LINE_PITCH, duration: 0.5, ease: "power2.inOut" }, t);
        lines.forEach((ln, j) => {
          tl.to(
            ln,
            { color: j === i ? "#1d3bc4" : "#14161c", duration: 0.3 },
            i === 0 ? 0 : t,
          );
        });
      });
      lines.forEach((ln, j) => gsap.set(ln, { color: j === 0 ? "#1d3bc4" : "#14161c" }));

      // Captions slide through a mask.
      const caps = qa("[data-cap]");
      gsap.set(caps, { visibility: "visible" });
      gsap.set(q("[data-out]"), { opacity: 1 });
      caps.forEach((c, i) => {
        tl.fromTo(
          c,
          { yPercent: i === 0 ? 0 : 110 },
          { yPercent: 0, duration: 0.6, ease: "power3.out" },
          i === 0 ? 0 : at[i],
        );
        if (i < caps.length - 1)
          tl.to(c, { yPercent: -110, duration: 0.6, ease: "power3.in" }, at[i + 1] - 0.05);
      });

      // push(4): the item drops on. pop(): it lifts off to the side.
      const item4 = q<HTMLElement>("[data-item4]");
      tl.fromTo(
        item4,
        { y: -90, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "bounce.out" },
        2.5,
      );
      tl.to(
        item4,
        { y: -70, x: 150, opacity: 0, scale: 0.85, duration: 1.3, ease: "power3.in" },
        5.5,
      );
      tl.fromTo(q("[data-lab=push]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.5);
      tl.to(q("[data-lab=push]"), { opacity: 0, duration: 0.3 }, 5.3);
      tl.fromTo(q("[data-lab=pop]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 5.6);
      tl.fromTo(
        q("[data-out]"),
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.out" },
        8.2,
      );

      // Transcript and outline follow the narration.
      words.forEach((w, i) => {
        tl.fromTo(
          w,
          { color: "#c5c8cf" },
          { color: "#14161c", duration: 0.25 },
          (i / words.length) * 9.6,
        );
      });

      // Scrubber time runs from 1:52 to 4:30, wherever the scroll puts it.
      tl.to(clock, { t: 270, duration: 10, onUpdate: paint }, 0);
      paint();
      tl.to({}, { duration: 1.2 }); // hold on the finished lesson
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} id="how" className="mx-auto w-full max-w-[1180px] px-3 sm:px-6">
      <div
        data-card
        className="grid gap-5 rounded-[28px] border border-line bg-inset p-3.5 shadow-[0_32px_64px_-8px_rgba(20,23,28,0.1)] sm:rounded-[32px] sm:p-5 lg:grid-cols-[minmax(0,1fr)_310px]"
      >
        {/* Board column */}
        <div className="flex min-w-0 flex-col gap-[18px]">
          <div className="flex items-center justify-between px-2 pt-1">
            <div>
              <p className="text-[13px] text-soft">Data structures · Lesson 5 of 12</p>
              <p className="text-[17px] font-semibold">Push and pop</p>
            </div>
            <p className="text-[13px] font-medium text-accent">Narrating</p>
          </div>

          {/* The board is always white. */}
          <div className="flex flex-col gap-6 rounded-[22px] bg-white px-5 pb-6 pt-7 sm:gap-7 sm:px-10 sm:pt-9">
            <p className="serif text-[clamp(1.8rem,4vw,2.75rem)]">Push and pop</p>

            <div className="flex flex-col gap-6 sm:flex-row sm:gap-8 xl:gap-12">
              <div className="relative min-w-0 flex-1 self-start overflow-hidden rounded-[14px] border border-hair bg-paper py-[18px] font-mono text-[12px] sm:self-stretch sm:text-[clamp(11.5px,1.4vw,16px)]">
                <div
                  data-hl
                  aria-hidden
                  className="absolute inset-x-0 top-[18px] h-10 bg-accent-wash"
                  style={{ transform: `translateY(${LINE_PITCH}px)` }}
                />
                <div className="relative flex flex-col gap-1">
                  {CODE.map((c, i) => (
                    <div
                      key={i}
                      data-line
                      className="flex h-10 items-center gap-3 whitespace-pre px-3 sm:gap-[18px] sm:px-[22px]"
                      style={{ color: i === 1 ? "#1d3bc4" : "#14161c" }}
                    >
                      <span className="w-2 text-[13px] text-faint">{i + 1}</span>
                      <span className={i === 1 ? "font-medium" : ""}>{c}</span>
                    </div>
                  ))}
                  <div
                    data-out
                    className="mx-4 mt-1 flex h-9 items-center gap-2 text-[14px] text-[#11795a] opacity-0 sm:mx-[22px]"
                  >
                    <span className="text-faint">out</span>
                    <span className="font-medium">4</span>
                  </div>
                </div>
              </div>

              {/* Stack diagram */}
              <div className="relative flex w-[150px] shrink-0 flex-col items-center gap-1.5 self-center sm:w-[120px] sm:self-start xl:w-[150px]">
                <div className="relative h-5 w-full text-center font-mono text-[14px] font-medium text-accent">
                  <span data-lab="push" className="absolute inset-x-0">
                    push(4)
                  </span>
                  <span data-lab="pop" className="absolute inset-x-0 opacity-0">
                    pop() → 4
                  </span>
                </div>
                <div
                  data-item4
                  className="grid h-11 w-full place-items-center rounded-lg bg-accent text-lg font-semibold text-white"
                >
                  4
                </div>
                {[3, 2, 1].map((n) => (
                  <div
                    key={n}
                    className="grid h-11 w-full place-items-center rounded-lg border border-line bg-white text-lg font-semibold"
                  >
                    {n}
                  </div>
                ))}
                <p className="font-mono text-[13px] text-faint">stack</p>
              </div>
            </div>

            <div className="relative h-10 w-full max-w-[420px] overflow-hidden rounded-xl bg-inset">
              {CAPTIONS.map((c, i) => (
                <div
                  key={c}
                  data-cap
                  className={`absolute inset-0 flex items-center gap-2.5 px-4 text-[14px] text-soft ${
                    i === 1 ? "" : "invisible"
                  }`}
                >
                  <ArrowUp className="size-4 shrink-0 text-accent" strokeWidth={2} />
                  <span className="truncate">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scrubber and controls */}
          <div className="flex items-center gap-3.5 px-2 text-[13px] text-faint">
            <span data-clock className="tabular-nums">
              3:04
            </span>
            <div className="h-1 w-full max-w-[320px] overflow-hidden rounded-sm bg-line">
              <div data-bar className="h-1 bg-accent" style={{ width: `${(184 / 378) * 100}%` }} />
            </div>
            <span className="tabular-nums">6:18</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-[18px] pb-1 sm:gap-[22px]">
            <span className="text-sm font-semibold text-soft">1.25×</span>
            <RotateCcw className="size-[22px] text-soft" strokeWidth={1.75} />
            <span className="grid size-14 place-items-center rounded-full bg-accent text-white">
              <Pause className="size-6" fill="currentColor" strokeWidth={0} />
            </span>
            <RotateCw className="size-[22px] text-soft" strokeWidth={1.75} />
            <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-accent">
              <RefreshCw className="size-4" strokeWidth={2} />
              Explain it another way
            </span>
          </div>
        </div>

        {/* Outline + transcript */}
        <div className="flex flex-col gap-1.5 rounded-[22px] bg-white px-[18px] py-[22px]">
          <p className="mb-2 text-[15px] font-semibold">In this lesson</p>
          {OUTLINE.map((o) => (
            <div
              key={o.t}
              className={`flex items-center gap-3 rounded-xl px-3 py-[11px] ${
                o.state === "now" ? "bg-accent-wash" : ""
              }`}
            >
              {o.state === "done" ? (
                <span className="grid size-[22px] place-items-center rounded-full bg-success-wash text-[#11795a]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
              ) : o.state === "now" ? (
                <span className="grid size-[22px] place-items-center rounded-full border-[1.5px] border-accent">
                  <span className="size-[7px] rounded-full bg-accent" />
                </span>
              ) : (
                <span className="size-[22px] rounded-full bg-inset" />
              )}
              <span
                className={`flex-1 text-[14px] leading-[19px] ${
                  o.state === "now" ? "font-medium text-accent" : ""
                }`}
              >
                {o.t}
              </span>
              <span className="text-xs text-faint">{o.time}</span>
            </div>
          ))}
          <p className="label mt-4 text-[11px] text-faint">Transcript</p>
          <p className="mt-2 text-[14px] leading-[21px] text-soft">
            {TRANSCRIPT.split(" ").map((w, i, a) => (
              <span key={i} className="tw">
                {w}
                {i < a.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
