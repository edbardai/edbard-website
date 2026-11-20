import { Check, FileText, Link as LinkIcon, Camera, Pause, RotateCcw, RotateCw, X } from "lucide-react";
import { Ripple } from "@/components/ripple";

/* Drawn product UI for the homepage. The board is always white (it has no dark mode). */

const shadow = "shadow-[0_1px_2px_rgba(15,17,21,0.05),0_28px_56px_-30px_rgba(15,17,21,0.32)]";
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** The tutor's voice: a few bars that move while it speaks. */
export function Wave({ className = "", bars = 14 }: { className?: string; bars?: number }) {
  return (
    <span className={`flex h-6 items-center gap-[3px] ${className}`} aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <i
          key={i}
          className="wave-bar block w-[3px] rounded-full bg-current"
          style={{ "--d": `${(i * 0.13) % 0.9}s`, height: `${30 + ((i * 37) % 70)}%` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

function TutorMark({ size = "size-10" }: { size?: string }) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-brand text-white/70`}>
      <Ripple className="size-[55%]" centre="#fff" />
    </span>
  );
}

const LESSONS = [
  { t: "What a queue is", m: "4 min", s: "done" },
  { t: "Joining and leaving", m: "6 min", s: "done" },
  { t: "First in, first out", m: "5 min", s: "now" },
  { t: "Quick check", m: "2 min", s: "todo" },
  { t: "Queues in real systems", m: "7 min", s: "todo" },
] as const;

/** The hero: a course open in the web app, with the AI tutor teaching a lesson at the board. */
export function TutorApp() {
  return (
    <div
      role="img"
      aria-label="The Edbard web app: a data structures course with its lesson list, and the AI tutor explaining queues out loud on the whiteboard"
      className="overflow-hidden rounded-t-[18px] bg-white text-left"
    >
      {/* Course bar */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold">Data structures: stacks and queues</p>
          <p className="text-[12px] text-faint">Learn it · Standard depth</p>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-[12px] text-faint">7 of 12 lessons</span>
          <span className="h-1.5 w-28 overflow-hidden rounded-full bg-line">
            <span className="block h-full w-[58%] rounded-full bg-green" />
          </span>
          <span className="text-[12px] font-medium tabular-nums">58%</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Lesson list */}
        <div className="hidden border-r border-line bg-[#fafbfc] p-4 lg:block">
          <p className="px-2 text-[12px] font-semibold text-faint">Module 2 · Queues</p>
          <ol className="mt-3 flex flex-col gap-1">
            {LESSONS.map((l) => (
              <li
                key={l.t}
                className={`flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-[13px] ${
                  l.s === "now" ? "bg-accent-wash font-medium text-accent" : l.s === "done" ? "text-soft" : "text-faint"
                }`}
              >
                {l.s === "done" ? (
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-green-wash text-green">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                ) : l.s === "now" ? (
                  <span className="grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-accent">
                    <span className="size-1.5 rounded-full bg-accent" />
                  </span>
                ) : (
                  <span className="size-5 shrink-0 rounded-full border border-line bg-white" />
                )}
                <span className="flex-1">{l.t}</span>
                <span className="text-[11px] tabular-nums opacity-80">{l.m}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Board and tutor */}
        <div className="min-w-0">
          <div className="px-5 pb-6 pt-6 sm:px-8 sm:pt-7">
            <p className="font-mono text-[12px] text-accent">Lesson 7 · First in, first out</p>
            <p className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">A queue is a line at a counter</p>
            <div className="mt-7 flex items-center gap-2 sm:gap-2.5">
              <span className="hidden w-10 shrink-0 text-right font-mono text-[11px] text-faint sm:block">front</span>
              {["A", "B", "C", "D"].map((x, i) => (
                <span
                  key={x}
                  className={`play-in grid h-12 flex-1 place-items-center rounded-[10px] text-[18px] font-semibold sm:h-[56px] ${
                    i === 0
                      ? "border-[1.5px] border-accent bg-accent-wash text-accent"
                      : i === 3
                        ? "bg-accent text-white"
                        : "border border-line"
                  }`}
                  style={d(0.2 + i * 0.12)}
                >
                  {x}
                </span>
              ))}
              <span className="hidden w-10 shrink-0 font-mono text-[11px] text-faint sm:block">back</span>
            </div>
            <div className="mt-3 flex justify-between font-mono text-[12px] text-accent sm:px-[50px]">
              <span>dequeue() → A</span>
              <span>enqueue(D)</span>
            </div>
          </div>

          {/* The tutor speaking, with the caption of what it is saying */}
          <div className="mx-4 mb-4 flex items-center gap-3.5 rounded-2xl bg-panel p-3.5 sm:mx-6 sm:mb-5 sm:p-4">
            <TutorMark />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold">
                Your AI tutor <span className="font-normal text-faint">is explaining</span>
              </p>
              <p className="mt-0.5 text-[14px] leading-[1.45] text-soft sm:text-[15px]">
                “<span className="text-ink">The first person to join is the first one served</span>, and anyone new joins at
                the back.”
              </p>
            </div>
            <Wave className="hidden text-accent sm:flex" />
          </div>

          <div className="flex items-center gap-4 border-t border-line px-5 py-3.5 sm:px-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white">
              <Pause className="size-3.5" fill="currentColor" strokeWidth={0} />
            </span>
            <RotateCcw className="hidden size-[18px] text-soft sm:block" strokeWidth={1.75} />
            <span className="relative h-1 flex-1 overflow-hidden rounded bg-line">
              <span className="grow-bar absolute inset-y-0 left-0 w-[42%] bg-accent" />
            </span>
            <RotateCw className="hidden size-[18px] text-soft sm:block" strokeWidth={1.75} />
            <span className="font-mono text-[12px] text-soft">2:14 / 5:20</span>
            <span className="font-mono text-[12px] text-soft">1.25×</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- How it works: one small scene per step ---- */

const mini = `h-full rounded-[14px] bg-white p-4 ${shadow}`;

export function StepMaterial() {
  const rows = [
    { icon: FileText, t: "Syllabus.pdf", m: "12 pages" },
    { icon: LinkIcon, t: "Lecture notes", m: "Link" },
    { icon: Camera, t: "Past paper 2025", m: "4 photos" },
  ];
  return (
    <div className={mini} aria-hidden>
      <p className="text-[12px] font-semibold">Add your material</p>
      <ul className="mt-3 flex flex-col gap-2">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center gap-2.5 rounded-lg border border-line px-2.5 py-2 text-[12px]">
            <r.icon className="size-3.5 text-accent" strokeWidth={2} />
            <span className="flex-1 font-medium">{r.t}</span>
            <span className="text-faint">{r.m}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StepPlan() {
  const rows = ["What a stack is", "Push and pop", "Worked example", "Practice"];
  return (
    <div className={mini} aria-hidden>
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-semibold">Planning lessons</p>
        <p className="font-mono text-[11px] text-accent">4 of 12</p>
      </div>
      <ol className="mt-3 flex flex-col gap-2 text-[12px]">
        {rows.map((t, i) => (
          <li key={t} className="flex items-center gap-2.5">
            <span className="w-4 font-mono text-faint">{i + 1}</span>
            <span className="flex-1">{t}</span>
            {i < 3 ? <Check className="size-3.5 text-green" strokeWidth={2.5} /> : <span className="size-3.5 rounded-full border border-line" />}
          </li>
        ))}
      </ol>
      <span className="mt-3 block h-1 overflow-hidden rounded-full bg-line">
        <span className="block h-full w-1/3 rounded-full bg-accent" />
      </span>
    </div>
  );
}

export function StepTeach() {
  return (
    <div className={`${mini} flex flex-col`} aria-hidden>
      <p className="font-mono text-[11px] text-accent">Lesson 5 · Push and pop</p>
      <div className="mt-2.5 flex flex-1 flex-col items-center justify-center gap-1">
        {["4", "3", "2"].map((n, i) => (
          <span
            key={n}
            className={`grid h-6 w-24 place-items-center rounded-md text-[11px] font-semibold ${i === 0 ? "bg-accent text-white" : "border border-line"}`}
          >
            {n}
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-panel px-2.5 py-1.5">
        <TutorMark size="size-5" />
        <span className="flex-1 truncate text-[11px] text-soft">“Push puts it on the top…”</span>
        <Wave bars={8} className="h-4 text-accent" />
      </div>
    </div>
  );
}

export function StepCheck() {
  return (
    <div className={mini} aria-hidden>
      <p className="text-[12px] font-semibold leading-snug">What does pop() return from [1, 2, 3, 4]?</p>
      <div className="mt-3 flex flex-col gap-1.5 text-[12px]">
        <span className="flex items-center gap-2 rounded-lg border border-red/40 bg-red-wash px-2.5 py-1.5">
          <X className="size-3.5 text-red" strokeWidth={2.5} />3
        </span>
        <span className="flex items-center gap-2 rounded-lg border border-green/45 bg-green-wash px-2.5 py-1.5">
          <Check className="size-3.5 text-green" strokeWidth={2.5} />4
        </span>
      </div>
      <p className="mt-2.5 text-[11px] leading-[1.45] text-soft">Pop takes the last item pushed. That is 4, not 3.</p>
    </div>
  );
}

/* ---- Personalization: the course setup a learner fills in ---- */

const GOALS = [
  { t: "Learn it", p: "Learn the subject properly from the start" },
  { t: "Exam focus", p: "The topics that score most, with model answers" },
  { t: "Revision", p: "Every topic refreshed, with past questions" },
];

/** Setting up a course: the goal, the depth and the pace. */
export function SetupCard() {
  return (
    <div
      role="img"
      aria-label="Setting up a course: exam focus is chosen, at standard depth and 1.25 times speed"
      className={`rounded-[20px] bg-white p-5 sm:p-7 ${shadow}`}
    >
      <p className="font-mono text-[12px] text-accent">New course</p>
      <p className="mt-1 text-[20px] font-semibold tracking-[-0.02em]">Organic chemistry: reaction mechanisms</p>

      <p className="mt-6 text-[13px] font-semibold">Why are you learning this?</p>
      <div className="mt-2.5 flex flex-col gap-2">
        {GOALS.map((g) => {
          const on = g.t === "Exam focus";
          return (
            <div
              key={g.t}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 ${on ? "border-accent bg-accent-wash" : "border-line"}`}
            >
              <span className={`grid size-[18px] shrink-0 place-items-center rounded-full border-[1.5px] ${on ? "border-accent" : "border-[#c9ccd3]"}`}>
                {on ? <span className="size-2 rounded-full bg-accent" /> : null}
              </span>
              <span className={`w-[84px] shrink-0 text-[14px] font-semibold ${on ? "text-accent" : ""}`}>{g.t}</span>
              <span className="text-[13px] text-soft">{g.p}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-[13px] font-semibold">How deep?</p>
          <div className="mt-2.5 grid grid-cols-3 rounded-xl bg-panel p-1 text-[13px] font-medium">
            {["Quick", "Standard", "Detailed"].map((x) => (
              <span key={x} className={`grid h-9 place-items-center rounded-lg ${x === "Standard" ? "bg-white text-ink shadow-sm" : "text-faint"}`}>
                {x}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[13px] font-semibold">Pace</p>
          <div className="mt-2.5 flex h-11 items-center gap-3 rounded-xl bg-panel px-1 font-mono text-[12px] text-faint">
            {["0.75×", "1×", "1.25×", "1.5×"].map((x) => (
              <span key={x} className={`grid h-9 place-items-center rounded-lg px-2 ${x === "1.25×" ? "bg-white text-ink shadow-sm" : ""}`}>
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>

      <span className="mt-7 grid h-12 place-items-center rounded-xl bg-accent text-[15px] font-medium text-white">Start lesson 1</span>
    </div>
  );
}

/** A sample learner profile built by the 5-step signup questionnaire. */
export function LearnerProfileCard() {
  return (
    <div
      role="img"
      aria-label="Example learner profile from the signup questionnaire: an undergraduate Computer Science student who enjoys Physics and Linear Algebra, finds Operating Systems hardest, and defaults to Learn it at Standard depth"
      className={`rounded-[20px] bg-white p-5 sm:p-7 ${shadow}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[12px] text-accent">Signup questionnaire · Saved to profile</p>
        <span className="rounded-full bg-panel px-2.5 py-1 text-[11px] font-medium text-soft">Editable anytime</span>
      </div>
      <p className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em]">College / University · Undergraduate</p>
      <p className="mt-1 text-[14px] text-soft">Computer Science &amp; IT · 2nd Year</p>

      <div className="mt-6 flex flex-col gap-4">
        <div className="rounded-xl border border-line p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-faint">Enjoyed / strongest</p>
            <span className="text-[12px] font-medium text-accent">Used for analogies</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Linear Algebra", "Algorithms", "Physics"].map((s) => (
              <span key={s} className="rounded-full border border-accent/25 bg-accent-wash px-3 py-1 text-[13px] font-medium text-accent">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-line p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-faint">Finds hardest</p>
            <span className="text-[12px] font-medium text-ink">Smaller steps &amp; extra examples</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Operating Systems", "Computer Networks"].map((s) => (
              <span key={s} className="rounded-full bg-panel px-3 py-1 text-[13px] font-medium text-ink">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-panel p-3 text-center">
        <div>
          <p className="text-[11px] text-faint">Default goal</p>
          <p className="mt-0.5 text-[13px] font-semibold">Learn it</p>
        </div>
        <div className="border-x border-line">
          <p className="text-[11px] text-faint">Default depth</p>
          <p className="mt-0.5 text-[13px] font-semibold">Standard</p>
        </div>
        <div>
          <p className="text-[11px] text-faint">Language</p>
          <p className="mt-0.5 text-[13px] font-semibold">English</p>
        </div>
      </div>
    </div>
  );
}
