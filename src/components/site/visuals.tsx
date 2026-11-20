import Image from "next/image";
import {
  ArrowUp,
  BatteryFull,
  Captions,
  Check,
  ChevronDown,
  Maximize2,
  Pause,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Volume2,
  Wifi,
  X,
} from "lucide-react";

/* Drawn product UI. The board is always white (it has no dark mode). */

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function Dots() {
  return (
    <span className="flex gap-1.5" aria-hidden>
      <i className="size-2.5 rounded-full bg-[#e5e6ea]" />
      <i className="size-2.5 rounded-full bg-[#e5e6ea]" />
      <i className="size-2.5 rounded-full bg-[#e5e6ea]" />
    </span>
  );
}

const OUTLINE = [
  { t: "A pile of plates", time: "0:00", s: "done" },
  { t: "Two operations do all the work", time: "1:48", s: "now" },
  { t: "Quick check", time: "4:40", s: "todo" },
  { t: "Recap", time: "5:52", s: "todo" },
] as const;

/** The web lesson player: the board teaching push and pop, with its outline and controls. */
export function LessonPlayer() {
  return (
    <div
      role="img"
      aria-label="An Edbard lesson on push and pop: the board shows the code and a stack, with the lesson outline beside it"
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(15,17,21,0.04),0_32px_64px_-32px_rgba(15,17,21,0.28)]"
    >
      <div className="flex h-11 items-center gap-4 border-b border-line px-4 text-[13px] text-faint">
        <Dots />
        <span className="truncate">
          Data structures <span className="px-1">/</span> <span className="font-medium text-ink">Lesson 5 · Push and pop</span>
        </span>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px]">
        {/* Board */}
        <div className="flex flex-col gap-6 p-5 sm:p-8">
          <div>
            <p className="font-mono text-[12px] text-accent">Two operations do all the work</p>
            <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">Push and pop</p>
          </div>

          <div className="flex items-start gap-5 sm:gap-10">
            <div className="min-w-0 flex-1 rounded-xl border border-line bg-[#fbfbfa] p-2 font-mono text-[12px] leading-5 sm:text-[13.5px]">
              <p className="flex gap-3 rounded-md px-2.5 py-2">
                <span className="text-faint">1</span>stack = [1, 2, 3]
              </p>
              <p className="play-in flex gap-3 rounded-md bg-accent-wash px-2.5 py-2 text-accent" style={d(0.6)}>
                <span className="opacity-60">2</span>stack.append(4)<span className="hidden text-faint sm:inline">  # push</span>
              </p>
              <p className="play-in flex gap-3 rounded-md px-2.5 py-2" style={d(1.6)}>
                <span className="text-faint">3</span>top = stack.pop()<span className="hidden text-faint sm:inline">  # pop</span>
              </p>
              <p className="play-in flex gap-3 rounded-md px-2.5 py-2" style={d(2.2)}>
                <span className="text-faint">4</span>print(top)
              </p>
            </div>

            <div className="flex w-[84px] shrink-0 flex-col items-center gap-1.5 sm:w-[132px]">
              <span className="play-in font-mono text-[12px] font-medium text-accent" style={d(0.9)}>
                push(4)
              </span>
              <span className="drop-in grid h-9 w-full place-items-center rounded-lg bg-accent text-[15px] font-semibold text-white" style={d(1.0)}>
                4
              </span>
              {[3, 2, 1].map((n) => (
                <span key={n} className="grid h-9 w-full place-items-center rounded-lg border border-line text-[15px] font-semibold">
                  {n}
                </span>
              ))}
              <span className="font-mono text-[11px] text-faint">stack</span>
            </div>
          </div>

          <p className="play-in flex items-center gap-2.5 self-start rounded-lg bg-inset px-3.5 py-2.5 text-[13px] text-soft sm:text-[14px]" style={d(1.3)}>
            <ArrowUp className="size-4 shrink-0 text-accent" strokeWidth={2} />
            Push puts a new item on the top of the stack
          </p>
        </div>

        {/* Outline */}
        <div className="hidden border-l border-line p-5 lg:block">
          <p className="mb-3 px-2 text-[13px] font-medium">In this lesson</p>
          <div className="flex flex-col gap-1">
            {OUTLINE.map((o) => (
              <div
                key={o.t}
                className={`flex items-center gap-3 rounded-lg px-2 py-2.5 text-[13px] ${o.s === "now" ? "bg-accent-wash font-medium text-accent" : ""}`}
              >
                {o.s === "done" ? (
                  <span className="grid size-5 place-items-center rounded-full bg-green-wash text-green">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                ) : o.s === "now" ? (
                  <span className="grid size-5 place-items-center rounded-full border-[1.5px] border-accent">
                    <span className="size-1.5 rounded-full bg-accent" />
                  </span>
                ) : (
                  <span className="size-5 rounded-full bg-panel" />
                )}
                <span className="flex-1">{o.t}</span>
                <span className="text-[12px] text-faint tabular-nums">{o.time}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 px-2 text-[12px] font-medium text-faint">Transcript</p>
          <p className="mt-2 px-2 text-[13px] leading-5 text-soft">
            <span className="text-ink">Push puts a new item on the top of the stack.</span> Pop takes the top item off and
            hands it back to you.
          </p>
        </div>
      </div>

      <Controls />
    </div>
  );
}

function Controls({ compact }: { compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line px-4 py-3 sm:px-6">
      <span className={`text-[12px] text-faint tabular-nums ${compact ? "hidden" : ""}`}>3:04</span>
      <span className="h-1 min-w-24 flex-1 overflow-hidden rounded-full bg-[#eceef1]">
        <span className="grow-bar block h-full w-[49%] rounded-full bg-accent" />
      </span>
      <span className={`text-[12px] text-faint tabular-nums ${compact ? "hidden" : ""}`}>6:18</span>
      <span className="flex items-center gap-4 text-soft">
        <span className="text-[13px] font-medium">1.25×</span>
        <RotateCcw className="size-[18px]" strokeWidth={1.75} />
        <span className="grid size-9 place-items-center rounded-full bg-accent text-white">
          <Pause className="size-4" fill="currentColor" strokeWidth={0} />
        </span>
        <RotateCw className="size-[18px]" strokeWidth={1.75} />
      </span>
      <span className={`hidden items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-[13px] font-medium text-accent ${compact ? "" : "sm:inline-flex"}`}>
        <RefreshCw className="size-3.5" strokeWidth={2} />
        Explain it another way
      </span>
    </div>
  );
}

/** A second board scene (queues), with the speed menu open. */
export function BoardScene() {
  return (
    <div
      role="img"
      aria-label="A lesson on queues: items join at the back and leave from the front"
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(15,17,21,0.04),0_24px_48px_-28px_rgba(15,17,21,0.25)]"
    >
      <div className="p-6 sm:p-8">
        <p className="font-mono text-[12px] text-accent">Lesson 7 · Queues and FIFO</p>
        <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">First in, first out</p>

        <div className="mt-8 flex items-center gap-2">
          <span className="w-12 shrink-0 text-right font-mono text-[11px] text-faint">front</span>
          {["A", "B", "C", "D"].map((x, i) => (
            <span
              key={x}
              className={`grid h-12 flex-1 place-items-center rounded-lg text-[15px] font-semibold ${
                i === 0 ? "border border-accent bg-accent-wash text-accent" : i === 3 ? "bg-accent text-white" : "border border-line"
              }`}
            >
              {x}
            </span>
          ))}
          <span className="w-12 shrink-0 font-mono text-[11px] text-faint">back</span>
        </div>
        <div className="mt-3 flex justify-between px-14 font-mono text-[12px] text-accent">
          <span>dequeue() → A</span>
          <span>enqueue(D)</span>
        </div>

        <p className="mt-8 flex items-center gap-2.5 rounded-lg bg-inset px-3.5 py-2.5 text-[14px] text-soft">
          <ArrowUp className="size-4 shrink-0 text-accent" strokeWidth={2} />
          The first item in is the first one out, like a line at a counter
        </p>
      </div>

      <Controls compact />
    </div>
  );
}

/** The quick check inside a lesson, after a wrong answer. */
export function QuickCheck() {
  const opts = [
    { k: "A", t: "1" },
    { k: "x", t: "3", s: "wrong" },
    { k: "ok", t: "4", s: "right" },
    { k: "D", t: "[1, 2, 3]" },
  ];
  return (
    <div
      role="img"
      aria-label="A quick check: the learner picked 3, the right answer is 4, with an explanation and an Explain again button"
      className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(15,17,21,0.04),0_24px_48px_-28px_rgba(15,17,21,0.25)] sm:p-8"
    >
      <p className="font-mono text-[12px] text-accent">Quick check · 1 of 2</p>
      <p className="mt-2 text-[19px] font-medium leading-snug tracking-[-0.01em]">
        You push 4 onto the stack [1, 2, 3]. What does pop() return?
      </p>
      <div className="mt-5 flex flex-col gap-2">
        {opts.map((o) => (
          <div
            key={o.t}
            className={`flex h-12 items-center gap-3 rounded-xl border px-3.5 text-[15px] ${
              o.s === "wrong"
                ? "border-red/40 bg-red-wash"
                : o.s === "right"
                  ? "border-green/45 bg-green-wash"
                  : "border-line"
            }`}
          >
            <span
              className={`grid size-6 place-items-center rounded-full text-[12px] font-medium ${
                o.s === "wrong" ? "bg-red text-white" : o.s === "right" ? "bg-green text-white" : "bg-panel text-faint"
              }`}
            >
              {o.s === "wrong" ? <X className="size-3.5" strokeWidth={2.5} /> : o.s === "right" ? <Check className="size-3.5" strokeWidth={2.5} /> : o.k}
            </span>
            {o.t}
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-inset px-4 py-3 text-[14px] leading-5">
        <p className="font-medium">Not quite</p>
        <p className="mt-0.5 text-soft">pop() takes the top item, which is the last one pushed. That is 4, not 3.</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-[14px] font-medium">
        <span className="grid h-11 place-items-center rounded-xl border border-line">Explain again</span>
        <span className="grid h-11 place-items-center rounded-xl bg-accent text-white">Continue</span>
      </div>
    </div>
  );
}

const glass =
  "border border-white/70 bg-white/60 shadow-[0_0.2em_2.4em_-0.8em_rgba(15,17,21,0.18)] backdrop-blur-xl";

/**
 * The lesson player on iPad (landscape), after the app's tablet layout: board and transport on the left,
 * the chapters and transcript in a glass panel on the right. Drawn at 1194 × 834 and scaled with its box,
 * so every size below is in em (1em = 10 design px).
 */
export function IpadPlayer({ className = "" }: { className?: string }) {
  return (
    <div className={`@container ${className}`}>
      <div
        role="img"
        aria-label="The Edbard lesson player on iPad: the whiteboard teaching push and pop, with the lesson chapters and transcript beside it"
        className="relative aspect-[1194/834] w-full overflow-hidden rounded-[5.4em] border-[1.4em] border-ink bg-white text-left shadow-[0_0_0_1px_rgba(255,255,255,0.12)]"
        style={{ fontSize: "calc(100cqw / 119.4)" }}
      >
        <div
          className="absolute inset-0 flex flex-col px-[2.4em] pb-[2.2em]"
          style={{ background: "linear-gradient(135deg,#d6d9ee 0%,#f1f1f4 45%,#f6eedd 100%)" }}
          aria-hidden
        >
          {/* Status bar */}
          <div className="flex h-[3.6em] shrink-0 items-center justify-between px-[1.2em] pt-[0.4em] text-[1.25em] font-semibold">
            <span>9:41 <span className="pl-[0.8em] font-medium text-soft">Mon 21 Nov</span></span>
            <span className="flex items-center gap-[0.8em]">
              <Wifi className="size-[1.1em]" strokeWidth={2.25} />
              <BatteryFull className="size-[1.5em]" strokeWidth={1.75} />
            </span>
          </div>

          <div className="flex min-h-0 flex-1 gap-[2em]">
            {/* Board column */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-[1.2em]">
                <span className={`grid size-[4.4em] shrink-0 place-items-center rounded-full ${glass}`}>
                  <ChevronDown className="size-[2em]" strokeWidth={2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[1.25em] text-soft">Data structures · Lesson 5 of 12</p>
                  <p className="text-[2em] font-semibold leading-[1.15] tracking-[-0.01em]">Push and pop</p>
                </div>
                <span className={`flex h-[4.4em] items-center gap-[1.6em] rounded-full px-[1.8em] text-soft ${glass}`}>
                  <Captions className="size-[2em]" strokeWidth={1.75} />
                  <RotateCcw className="size-[1.8em]" strokeWidth={1.75} />
                  <Maximize2 className="size-[1.8em]" strokeWidth={1.75} />
                </span>
              </div>

              <div className="grid min-h-0 flex-1 place-items-center py-[1.4em]">
                <div className="aspect-[16/9.6] w-full max-w-full rounded-[2.4em] bg-white p-[0.6em] shadow-[0_0_0_1px_rgba(15,17,21,0.06),0_2em_4em_-2em_rgba(15,17,21,0.3)]">
                  <div className="relative h-full overflow-hidden rounded-[1.9em] bg-[#f8f7f4] p-[2.2em]">
                    <p className="text-[0.9em] font-medium uppercase tracking-[0.06em] text-faint">Two operations do all the work</p>
                    <p className="mt-[0.2em] font-serif text-[3em] font-semibold leading-[1.1]">Push and pop</p>
                    <div className="mt-[1.6em] flex items-start gap-[3.6em]">
                      <div className="min-w-0 flex-1 rounded-[1.2em] border border-line bg-white p-[0.6em] font-mono text-[1.4em] leading-[1.4]">
                        <p className="flex gap-[1em] rounded-[0.5em] px-[0.8em] py-[0.5em] text-faint"><span>1</span><span className="text-ink">stack = [1, 2, 3]</span></p>
                        <p className="play-in flex gap-[1em] rounded-[0.5em] bg-accent-wash px-[0.8em] py-[0.5em] text-accent" style={d(0.6)}>
                          <span className="opacity-60">2</span>stack.append(4)<span className="text-faint">  # push</span>
                        </p>
                        <p className="flex gap-[1em] rounded-[0.5em] px-[0.8em] py-[0.5em] text-faint"><span>3</span>top = stack.pop()<span>  # pop</span></p>
                        <p className="flex gap-[1em] rounded-[0.5em] px-[0.8em] py-[0.5em] text-faint"><span>4</span>print(top)</p>
                      </div>
                      <div className="flex w-[15em] shrink-0 flex-col items-center gap-[0.5em]">
                        <span className="play-in font-mono text-[1.2em] font-medium text-accent" style={d(0.9)}>push(4)</span>
                        <span className="drop-in grid h-[3.4em] w-full place-items-center rounded-[0.9em] bg-accent text-[1.6em] font-semibold text-white" style={d(1.0)}>4</span>
                        {[3, 2, 1].map((n) => (
                          <span key={n} className="grid h-[3.4em] w-full place-items-center rounded-[0.9em] border border-line bg-white text-[1.6em] font-semibold">{n}</span>
                        ))}
                        <span className="font-serif text-[1.2em] italic text-faint">stack</span>
                      </div>
                    </div>
                    <p className="play-in absolute bottom-[1.8em] left-1/2 flex -translate-x-1/2 items-center gap-[0.8em] whitespace-nowrap rounded-full bg-white px-[1.4em] py-[0.8em] text-[1.2em] text-soft shadow-[0_0.2em_1.2em_-0.4em_rgba(15,17,21,0.2)]" style={d(1.3)}>
                      <ArrowUp className="size-[1.2em] text-accent" strokeWidth={2} />
                      Push puts a new item on the top of the stack
                    </p>
                  </div>
                </div>
              </div>

              {/* Transport */}
              <div className={`flex h-[7.6em] shrink-0 items-center gap-[2em] rounded-full px-[2.8em] ${glass}`}>
                <span className="text-[1.25em] tabular-nums text-soft">3:04</span>
                <span className="flex h-[0.6em] flex-1 gap-[0.4em]">
                  <i className="block flex-[1] rounded-full bg-accent" />
                  <i className="relative block flex-[1] rounded-full bg-black/10">
                    <b className="absolute inset-y-0 left-0 w-[60%] rounded-full bg-accent" />
                    <b className="absolute left-[60%] top-1/2 size-[1.8em] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.3em] border-accent bg-white" />
                  </i>
                  <i className="block flex-[1] rounded-full bg-black/10" />
                  <i className="block flex-[1] rounded-full bg-black/10" />
                </span>
                <span className="text-[1.25em] tabular-nums text-soft">-4:26</span>
                <span className="flex items-center gap-[2.2em] pl-[0.6em] text-soft">
                  <span className="text-[1.4em] font-medium text-ink">1.25×</span>
                  <RotateCcw className="size-[2em]" strokeWidth={1.75} />
                  <span className="grid size-[5em] place-items-center rounded-full bg-accent text-white">
                    <Pause className="size-[2em]" fill="currentColor" strokeWidth={0} />
                  </span>
                  <RotateCw className="size-[2em]" strokeWidth={1.75} />
                </span>
              </div>
            </div>

            {/* Chapters and transcript */}
            <div className={`flex w-[40%] shrink-0 flex-col rounded-[2.8em] bg-white/70 p-[1.8em] ${glass}`}>
              <p className="px-[0.6em] pb-[1em] text-[1.5em] font-semibold">In this lesson</p>
              <div className="flex flex-col rounded-[2em] bg-white p-[0.6em] shadow-[0_0_0_1px_rgba(15,17,21,0.05)]">
                {OUTLINE.map((o) => (
                  <div
                    key={o.t}
                    className={`flex items-center gap-[1.2em] rounded-[1.4em] px-[1.2em] py-[1.2em] text-[1.45em] ${o.s === "now" ? "bg-accent-wash font-medium text-accent" : ""}`}
                  >
                    {o.s === "done" ? (
                      <span className="grid size-[1.7em] shrink-0 place-items-center rounded-full bg-green-wash text-green">
                        <Check className="size-[1em]" strokeWidth={3} />
                      </span>
                    ) : o.s === "now" ? (
                      <span className="grid size-[1.7em] shrink-0 place-items-center rounded-full bg-accent text-white">
                        <Volume2 className="size-[1em]" strokeWidth={2.25} />
                      </span>
                    ) : (
                      <span className="size-[1.7em] shrink-0 rounded-full border border-line" />
                    )}
                    <span className="flex-1 leading-[1.25]">{o.t}</span>
                    <span className="text-[0.85em] tabular-nums text-faint">{o.time}</span>
                  </div>
                ))}
              </div>
              <p className="mt-[1.6em] px-[0.6em] text-[1.2em] font-semibold text-faint">Transcript</p>
              <p className="mt-[0.8em] px-[0.6em] text-[1.45em] leading-[1.5] text-soft">
                <span className="text-ink">Push puts a new item on the top of the stack.</span> Pop takes the top item off and
                hands it back to you. Both only ever touch the top, so both take O(1) time.
              </p>
              <span className="mt-auto grid h-[4.8em] place-items-center rounded-full border border-white/80 bg-white/60 text-[1.45em] font-medium text-accent">
                <span className="flex items-center gap-[0.7em]"><RefreshCw className="size-[1em]" strokeWidth={2} />Explain it another way</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A real app screen in a phone outline, cut by the bottom of its panel. */
export function Phone({
  src,
  alt,
  className = "",
  dark,
}: {
  src: string;
  alt: string;
  className?: string;
  /** A black device bezel, for phones set on a coloured or grey panel. */
  dark?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[34px] bg-white ${
        dark ? "border-[7px] border-ink" : "border-[6px] border-white shadow-[0_0_0_1px_rgba(15,17,21,0.08),0_24px_48px_-20px_rgba(15,17,21,0.3)]"
      } ${className}`}
    >
      <Image src={src} alt={alt} width={393} height={852} className="block h-auto w-full rounded-[28px]" sizes="300px" />
    </div>
  );
}
