import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import {
  AudioLines,
  Bell,
  BookOpen,
  Camera,
  CircleCheck,
  ClipboardList,
  FileText,
  Link as LinkIcon,
  ListOrdered,
  MessageCircle,
  RotateCcw,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Wrap } from "@/components/site/chrome";
import { LessonPlayer, Phone } from "@/components/site/visuals";
import { BREAK, FaqSection, HEAD_GAP, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "How it works",
  description:
    "Tell Edbard what you want to learn. The AI builds a course from your material, teaches every lesson out loud on a live whiteboard and checks what stuck.",
  path: "/how-it-works",
});

type Step = { t: string; p: string; points: { icon: LucideIcon; t: string }[]; visual: React.ReactNode };

const panel = "flex h-[420px] items-start justify-center gap-6 overflow-clip rounded-[28px] bg-panel px-6 pt-10 sm:h-[520px] sm:pt-12";

const STEPS: Step[] = [
  {
    t: "Tell Edbard what you want to learn",
    p: "Your signup questionnaire pre-fills your level, goal, depth, and language. Type a topic—like “Photosynthesis for Class 10” or “Limits and continuity”—add any material you have, and adjust any setting for that course.",
    points: [
      { icon: FileText, t: "Add a syllabus, notes or past papers as files" },
      { icon: LinkIcon, t: "Paste a link to a page" },
      { icon: Camera, t: "Take photos of printed pages" },
    ],
    visual: (
      <div className={panel}>
        <Phone src="/screens/material.png" alt="The add material screen with upload, link and scan options" dark className="w-[230px] shrink-0 sm:w-[250px]" />
      </div>
    ),
  },
  {
    t: "The AI builds your course",
    p: "Edbard reads what you gave it, searches the web to fill the gaps, keeps the sources that are useful and plans every lesson in order. Then it records a narrated whiteboard for each one.",
    points: [
      { icon: Search, t: "Finds and checks sources for you" },
      { icon: ListOrdered, t: "A plan for every lesson, from the first idea to the last" },
      { icon: Bell, t: "Tells you when the first lesson is ready" },
    ],
    visual: (
      <div className={panel}>
        <Phone
          src="/screens/building.png"
          alt="A course being built: finding sources, reading and choosing, planning lessons"
          dark
          className="w-[230px] shrink-0 sm:w-[250px]"
        />
      </div>
    ),
  },
  {
    t: "Your AI tutor teaches every lesson",
    p: "Press play and your tutor explains each idea out loud while the whiteboard draws it, word for word. It feels like a one-to-one class you can pause at any moment.",
    points: [
      { icon: AudioLines, t: "Voice and board in step" },
      { icon: RotateCcw, t: "Pause, rewind or change the speed" },
      { icon: MessageCircle, t: "Explain it another way, any time" },
    ],
    visual: (
      <div className="flex items-center rounded-[28px] bg-panel p-4 sm:p-8 lg:min-h-[520px]">
        <LessonPlayer />
      </div>
    ),
  },
  {
    t: "Check what stuck, then go again",
    p: "Short questions inside each lesson ask you before they tell you. A wrong answer gets a clear explanation, and exam and revision courses work through real past questions.",
    points: [
      { icon: CircleCheck, t: "Quick checks between parts of a lesson" },
      { icon: ClipboardList, t: "Model answers for past exam questions" },
      { icon: RotateCcw, t: "Revision courses to refresh it all before the day" },
    ],
    visual: (
      <div className={panel}>
        <Phone src="/screens/check.png" alt="A quick check inside a lesson on iPhone" dark className="w-[230px] shrink-0 sm:w-[250px]" />
      </div>
    ),
  },
];

function Steps() {
  return (
    <section className={BREAK}>
      <Wrap className="flex flex-col gap-20 sm:gap-28">
        {STEPS.map((s, i) => (
          <div key={s.t} className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[40px]">{s.t}</h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-soft sm:text-[18px]">{s.p}</p>
              <ul className="mt-8 border-t border-line">
                {s.points.map((pt) => (
                  <li key={pt.t} className="flex items-center gap-4 border-b border-line py-4 text-[16px] font-medium">
                    <pt.icon className="size-5 shrink-0 text-accent" strokeWidth={1.7} aria-hidden />
                    {pt.t}
                  </li>
                ))}
              </ul>
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}>{s.visual}</div>
          </div>
        ))}
      </Wrap>
    </section>
  );
}

const SOURCES: { icon: LucideIcon; t: string; p: string }[] = [
  { icon: FileText, t: "A syllabus", p: "Sets what the course covers, topic by topic." },
  { icon: BookOpen, t: "Notes and textbooks", p: "Shape the explanations, in your course's own terms." },
  { icon: ClipboardList, t: "Past papers", p: "Bring in the real questions and how they are asked." },
  { icon: Camera, t: "Photos of pages", p: "Printed handouts and notebooks, read for you." },
  { icon: LinkIcon, t: "A link", p: "Any page with the material you need to learn." },
  { icon: Search, t: "Just a topic", p: "No material? Edbard finds good sources on the web." },
];

function Sources() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Bring what you have. Edbard does the rest."
          body="Each kind of material plays its own part in the course, and you can see every source a course was built from."
        />
        <ul className={`${HEAD_GAP} grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3`}>
          {SOURCES.map((s) => (
            <li key={s.t} className="flex gap-4 bg-white p-6 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent">
                <s.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
              </span>
              <span>
                <span className="block text-[17px] font-semibold tracking-[-0.01em]">{s.t}</span>
                <span className="mt-1 block text-[15px] leading-[1.5] text-soft">{s.p}</span>
              </span>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

const FAQ = [
  {
    q: "Do I have to upload anything?",
    a: "No. You can start a ready course from the catalog, or type a topic and let Edbard find sources on the web. Your own material makes the course match what you are taught and tested on.",
  },
  {
    q: "How many lessons will my course have?",
    a: "The AI planner chooses the number of lessons from the amount and difficulty of your topic and material. Your depth choice (Quick, Standard, or Detailed) controls how thoroughly each topic is explained, not a fixed lesson count.",
  },
  {
    q: "Do I have to wait for the whole course?",
    a: "No. Edbard tells you when the first lesson is ready, and the rest keep arriving while you learn.",
  },
  {
    q: "Can I see where the content comes from?",
    a: "Yes. Every course lists the sources it was built from, so you can check them yourself.",
  },
  {
    q: "Who can build courses?",
    a: "Building your own courses is part of the Pro plan, which includes 1,000 credits a month. Everyone can learn from the ready courses in the catalog.",
  },
];

export default function HowItWorksPage() {
  return (
    <main>
      <PageHero
        title="From what you need to learn to a full course, taught for you"
        body="Edbard is an AI learning platform. You bring the topic and any material you have; the AI plans the course, teaches every lesson out loud on a live whiteboard and checks what you understood."
      />
      <Steps />
      <Sources />
      <FaqSection title="Questions about how it works" items={FAQ} />
    </main>
  );
}
