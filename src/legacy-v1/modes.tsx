"use client";

import { useState } from "react";

const GOALS = {
  Study: "You are learning this for the first time, so Edbard builds from foundations to application and gives you practice as you go.",
  Exam: "You are aiming at an exam, so it teaches the skills that are assessed, in the question formats you will meet, and makes any omissions visible.",
  Revision: "You have seen this before, so every lesson opens by asking you to recall it, then repairs only the gaps.",
} as const;

const DEPTHS = {
  Quick: "Quick covers the essentials with one worked case and a short attempt of your own.",
  Standard: "Standard explains how and why, models a solution, then lets you try a similar one with less help.",
  Detailed: "Detailed unpacks the hard steps, compares methods and corrects common mistakes, while still leaving most of the time for practice.",
} as const;

type Goal = keyof typeof GOALS;
type Depth = keyof typeof DEPTHS;

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-2xl bg-inset p-1.5">
      {options.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={`flex-1 rounded-xl px-3 py-3 text-[0.95rem] font-semibold transition-all duration-300 ${
            o === value ? "bg-white text-ink shadow-sm" : "text-soft hover:text-ink"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Modes() {
  const [goal, setGoal] = useState<Goal>("Study");
  const [depth, setDepth] = useState<Depth>("Standard");

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 sm:py-28">
      <div className="max-w-[560px]">
        <p className="label text-accent">Teaching style</p>
        <h2 className="serif mt-4 text-[clamp(2rem,4.4vw,3.5rem)]">Same material, taught your way</h2>
        <p className="mt-6 text-[1.125rem] leading-[1.6] text-soft">
          Pick what you are doing and how deep you want to go. Nine combinations, each teaches differently.
        </p>
      </div>

      <div className="mt-12 grid gap-6 rounded-[32px] border border-line bg-white p-5 sm:p-8 lg:grid-cols-[340px_1fr] lg:gap-12">
        <div className="flex flex-col gap-5">
          <div>
            <p className="label mb-2 text-faint">I want to</p>
            <Segmented label="Goal" options={Object.keys(GOALS) as Goal[]} value={goal} onChange={setGoal} />
          </div>
          <div>
            <p className="label mb-2 text-faint">Go</p>
            <Segmented label="Depth" options={Object.keys(DEPTHS) as Depth[]} value={depth} onChange={setDepth} />
          </div>
        </div>
        <div key={`${goal}-${depth}`} className="flex flex-col justify-center gap-4 rounded-[22px] bg-paper p-6 sm:p-8">
          <p className="serif text-[clamp(1.5rem,2.6vw,2.1rem)]">
            {goal} · {depth}
          </p>
          <p className="text-[1.0625rem] leading-[1.65] text-soft">{GOALS[goal]}</p>
          <p className="text-[1.0625rem] leading-[1.65] text-soft">{DEPTHS[depth]}</p>
        </div>
      </div>
    </section>
  );
}
