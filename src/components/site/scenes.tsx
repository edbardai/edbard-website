import { Pause } from "lucide-react";

/* Board scenes for the landing page. The board is always white (it has no dark mode). */

const shadow = "shadow-[0_1px_2px_rgba(15,17,21,0.04),0_24px_48px_-28px_rgba(15,17,21,0.25)]";

/** The hero board: a queues lesson mid-way, with the narration line highlighted. */
export function HeroBoard() {
  return (
    <div
      role="img"
      aria-label="A lesson on queues: items join at the back and leave from the front, with the narration highlighted"
      className="overflow-hidden rounded-t-[18px] bg-white text-left"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <p className="font-mono text-[12px] text-accent">Data structures · Lesson 7 of 12</p>
        <p className="hidden font-mono text-[12px] text-faint sm:block">Study · Standard</p>
      </div>
      <div className="px-5 pb-7 pt-7 sm:px-7 sm:pt-8">
        <p className="text-[22px] font-semibold tracking-[-0.02em] sm:text-[28px]">Queues: first in, first out</p>
        <div className="mt-8 flex items-center gap-2 sm:mt-9 sm:gap-2.5">
          <span className="hidden w-11 shrink-0 text-right font-mono text-[11px] text-faint sm:block">front</span>
          {["A", "B", "C", "D"].map((x, i) => (
            <span
              key={x}
              className={`play-in grid h-12 flex-1 place-items-center rounded-[10px] text-[18px] font-semibold sm:h-[60px] ${
                i === 0
                  ? "border-[1.5px] border-accent bg-accent-wash text-accent"
                  : i === 3
                    ? "bg-accent text-white"
                    : "border border-line"
              }`}
              style={{ "--d": `${0.2 + i * 0.12}s` } as React.CSSProperties}
            >
              {x}
            </span>
          ))}
          <span className="hidden w-11 shrink-0 font-mono text-[11px] text-faint sm:block">back</span>
        </div>
        <div className="mt-3 flex justify-between font-mono text-[12px] text-accent sm:px-[54px]">
          <span>dequeue() → A</span>
          <span>enqueue(D)</span>
        </div>
        <p className="mt-8 text-[16px] leading-[1.6] text-faint sm:text-[17px]">
          “Think of a line at a counter.{" "}
          <span className="rounded bg-accent-wash px-1 text-ink">The first person to join is the first one served</span>, and
          anyone new joins at the back.”
        </p>
      </div>
      <div className="flex items-center gap-4 border-t border-line bg-[#fafbfc] px-5 py-4 sm:px-7">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white">
          <Pause className="size-3.5" fill="currentColor" strokeWidth={0} />
        </span>
        <span className="relative h-1 flex-1 overflow-hidden rounded bg-line">
          <span className="grow-bar absolute inset-y-0 left-0 w-[42%] bg-accent" />
        </span>
        <span className="font-mono text-[12px] text-soft">2:14 / 5:20</span>
        <span className="font-mono text-[12px] text-soft">1.25×</span>
      </div>
    </div>
  );
}

/** A stack lesson step with the outline beside the board. */
export function StackLesson() {
  const outline = ["What a stack is", "A pile of plates", "Worked example", "Your turn"];
  return (
    <div
      role="img"
      aria-label="A lesson step on stacks: 4 is pushed onto the top, with the lesson outline beside the board"
      className={`overflow-hidden rounded-[18px] bg-white ${shadow}`}
    >
      <div className="grid sm:grid-cols-[minmax(0,1fr)_168px]">
        <div className="min-w-0 p-5 sm:p-7">
          <p className="font-mono text-[12px] text-accent">Lesson 5 · Push and pop</p>
          <p className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em]">A pile of plates</p>
          <div className="mt-7 flex flex-col items-center gap-1.5">
            {["4", "3", "2", "1"].map((n, i) => (
              <span
                key={n}
                className={`grid h-10 w-40 place-items-center rounded-lg font-semibold ${
                  i === 0 ? "bg-accent text-white" : "border border-line"
                }`}
              >
                {n}
              </span>
            ))}
            <p className="mt-2 font-mono text-[12px] text-accent">push(4) · top of the stack</p>
          </div>
        </div>
        <div className="border-t border-line bg-[#fafbfc] p-5 sm:border-l sm:border-t-0 sm:p-6">
          <p className="text-[12px] font-semibold text-faint">Outline</p>
          <ol className="mt-3.5 flex flex-col gap-3 text-[14px]">
            {outline.map((t, i) => (
              <li key={t} className={i === 1 ? "font-semibold text-ink" : "text-faint"}>
                <span className="mr-2 font-mono">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-line px-6 py-3.5">
        <span className="rounded-lg border border-line px-2.5 py-1.5 text-[13px] font-medium">Explain it another way</span>
        <span className="flex-1" />
        <span className="flex gap-2 font-mono text-[12px] text-soft">
          <span>0.75×</span>
          <span>1×</span>
          <span className="text-accent">1.25×</span>
          <span>1.5×</span>
        </span>
      </div>
    </div>
  );
}
