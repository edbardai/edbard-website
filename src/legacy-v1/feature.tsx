"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION, useIsoLayoutEffect } from "@/lib/gsap";

type Phone = { src: string; alt: string };

/**
 * Text beside a tinted stage holding real app screens. The screens drift at
 * different speeds with the scroll, so the stage has depth without any fades.
 */
export function Feature({
  id,
  kicker,
  title,
  body,
  phones,
  wash,
  flip,
}: {
  id?: string;
  kicker: string;
  title: string;
  body: string;
  phones: Phone[];
  wash: "wash-a" | "wash-b" | "wash-c";
  flip?: boolean;
}) {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const shots = Array.from(el.querySelectorAll<HTMLElement>("[data-shot]"));
      const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 };
      shots.forEach((s, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          s,
          { yPercent: 9 * dir + 6, rotate: -2.5 * dir },
          { yPercent: -9 * dir - 6, rotate: 2.5 * dir, ease: "none", scrollTrigger: st },
        );
      });
      gsap.fromTo(
        el.querySelector("[data-stage]"),
        { backgroundPosition: "0% 0%" },
        { backgroundPosition: "60% 40%", ease: "none", scrollTrigger: st },
      );
      // Headline rises out of its mask as the section reaches the middle.
      gsap.from(el.querySelectorAll(".f-line"), {
        yPercent: 105,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el.querySelector("[data-copy]"), start: "top 80%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id={id}
      className={`mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-14 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:py-24 ${
        flip ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div data-copy className="max-w-[480px]">
        <p className="label text-accent">{kicker}</p>
        <h2 className="serif mt-4 text-[clamp(2rem,4.4vw,3.5rem)]">
          {title.split("|").map((l) => (
            <span key={l} className="nowrap-mask block">
              <span className="f-line block">{l}</span>
            </span>
          ))}
        </h2>
        <p className="mt-6 text-[1.125rem] leading-[1.6] text-soft">{body}</p>
      </div>

      <div
        data-stage
        className={`${wash} relative flex h-[560px] items-center justify-center gap-4 overflow-hidden rounded-[36px] border border-hair sm:h-[680px] sm:rounded-[44px]`}
        style={{ backgroundSize: "160% 160%" }}
      >
        {phones.map((p, i) => (
          <div
            key={p.src}
            data-shot
            className={`relative shrink-0 overflow-hidden rounded-[40px] shadow-[0_30px_70px_-20px_rgba(20,23,60,0.45)] ring-1 ring-black/5 ${
              phones.length > 1
                ? "w-[44%] max-w-[250px]"
                : "w-[62%] max-w-[300px]"
            } ${phones.length > 1 && i === 1 ? "mt-24" : ""}`}
          >
            <Image src={p.src} alt={p.alt} width={393} height={852} className="block h-auto w-full" sizes="300px" />
          </div>
        ))}
      </div>
    </section>
  );
}
