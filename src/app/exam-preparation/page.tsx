import type { Metadata } from "next";
import { CircleCheck, ClipboardList, FileText, Gauge, ListOrdered, MessageCircle } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Wrap } from "@/components/site/chrome";
import { BREAK, FaqSection, HEAD_GAP, PageHero, SectionHead } from "@/components/site/ui";
import { CellGrid, InlineCta, PageLd, Prose, Related, StepList } from "@/components/site/content";
import { Phone, QuickCheck } from "@/components/site/visuals";

const TITLE = "Exam preparation with an AI tutor";
const DESCRIPTION =
  "Prepare for exams with Edbard's AI tutor. Learn the subject properly, focus on the topics that score most, then revise with past questions, all taught out loud on a live whiteboard.";

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/exam-preparation" });

const MODES = [
  {
    t: "Learn it",
    p: "Learn the subject properly from the start, with the why behind every idea. Choose this when a topic is new to you.",
  },
  {
    t: "Exam focus",
    p: "The topics that score most, taught through real exam questions. Choose this when you know the basics and the paper is coming.",
  },
  {
    t: "Revision",
    p: "Every topic refreshed, with past questions on it. Choose this in the last stretch, to find what has faded.",
  },
];

const DEPTHS = [
  { t: "Quick", p: "Every topic explained briefly, with one worked example each. Good when time is short." },
  { t: "Standard", p: "Topics explained properly with worked examples. Hard, high-mark topics are picked out and explained in detail." },
  { t: "Detailed", p: "Every topic explained in full: how and why it works, step-by-step examples, common mistakes and a mock." },
];

const TOOLS = [
  { icon: ClipboardList, t: "Past papers as a source", p: "Add past papers and the course brings in the real questions and how they are asked." },
  { icon: FileText, t: "Your syllabus sets the scope", p: "Upload your syllabus and the course covers what you are tested on, topic by topic." },
  { icon: ListOrdered, t: "Model answers, step by step", p: "Exam courses work through past questions with complete answers, so you see how marks are earned." },
  { icon: CircleCheck, t: "Quick checks in every lesson", p: "Questions ask before they tell, so you find the gaps while there is still time to fix them." },
  { icon: MessageCircle, t: "A doubt answered on the spot", p: "Ask for any step to be explained another way, or ask a live voice doubt in the middle of a lesson." },
  { icon: Gauge, t: "Your pace, your depth", p: "Slow down on the hard parts and speed up through what you know, from 0.75× to 1.5×." },
];

const FAQ = [
  {
    q: "How does Edbard help me prepare for an exam?",
    a: "You choose a goal for each course. Learn it teaches a subject from the start, Exam focus teaches the topics that score most through exam-style questions, and Revision refreshes every topic with past questions. Quick checks inside each lesson show what has stuck.",
  },
  {
    q: "What is the difference between Exam focus and Revision?",
    a: "Exam focus is for learning what the paper tests: it picks out the high-mark topics and teaches them through the questions the exam asks. Revision is for the stretch before the exam: it refreshes every topic you have already met, with past questions on each.",
  },
  {
    q: "Can I build a course from my past papers?",
    a: "Yes. Add past papers, your syllabus and notes as files, a link, or photos of printed pages, and Edbard builds the course around what you are tested on. Building your own courses is part of the Pro plan.",
  },
  {
    q: "Does Edbard make up exam questions?",
    a: "No. Past papers show what was asked before, and Edbard never invents exam questions or marks. Check marking details against your exam board's own guidance.",
  },
  {
    q: "How much time should each course take?",
    a: "That is up to you. The planner chooses the number of lessons from the amount and difficulty of your material, and your depth choice (Quick, Standard or Detailed) sets how thoroughly each topic is explained. You can pause, rewind or change the speed at any time.",
  },
  {
    q: "Can I use it for school and university exams?",
    a: "Yes. Pick your level when you set up a course, from school through undergraduate and postgraduate to professional, and the tutor adjusts the background it assumes, the notation it uses and the examples it picks.",
  },
  {
    q: "Is exam preparation free?",
    a: "You can start any course free, with the first half of it open. The Plus plan opens every lesson, and Pro adds credits to build your own courses from your syllabus and past papers.",
  },
];

function Modes() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Three goals for three stages of study"
          body="Learning a subject properly, preparing for an exam and revising before one are different jobs. Pick the goal that matches where you are."
        />
        <ol className={`${HEAD_GAP} grid gap-4 md:grid-cols-3 md:gap-5`}>
          {MODES.map((m) => (
            <li key={m.t} className="flex flex-col rounded-[22px] bg-panel p-6 sm:p-8">
              <h3 className="text-[26px] font-semibold tracking-[-0.025em]">{m.t}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-soft">{m.p}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

function Depth() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Choose how deep each topic goes"
          body="Depth sets how thoroughly each idea, worked example and common mistake is explained. It works with every goal."
        />
        <dl className={`${HEAD_GAP} grid gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-3`}>
          {DEPTHS.map((d) => (
            <div key={d.t} className="bg-white p-6 sm:p-8">
              <dt className="text-[22px] font-semibold tracking-[-0.02em]">{d.t}</dt>
              <dd className="mt-3 text-[16px] leading-[1.65] text-soft">{d.p}</dd>
            </div>
          ))}
        </dl>
      </Wrap>
    </section>
  );
}

function Showcase() {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="grid items-center gap-10 overflow-hidden rounded-[28px] bg-brand px-6 py-12 text-white sm:px-12 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div>
            <h2 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-balance sm:text-[48px]">
              Find the gaps while there is still time
            </h2>
            <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-white/75 sm:text-[19px]">
              Every lesson stops to ask you a question before it gives the answer. A wrong answer gets a clear explanation, so a
              mistake in practice does not become a mistake on the day.
            </p>
          </div>
          <div className="flex items-center justify-center gap-5">
            <div className="w-full max-w-[420px]">
              <QuickCheck />
            </div>
            <Phone src="/screens/check.png" alt="A quick check inside a lesson on iPhone" dark className="hidden w-[210px] shrink-0 xl:block" />
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default function ExamPreparationPage() {
  return (
    <main>
      <PageLd name="Exam preparation" description={DESCRIPTION} path="/exam-preparation" />
      <PageHero
        title="Prepare for your exam with an AI tutor"
        body="Learn the subject, focus on what the paper tests, then revise with past questions. Every lesson is taught out loud on a live whiteboard and checked as you go."
      />
      <Modes />
      <Prose
        title="A plan that fits the weeks you have"
        paragraphs={[
          "If a subject is new, start with Learn it so the ideas make sense before you drill them. When you know the basics and the exam is on the calendar, build an Exam focus course so the lessons follow the questions the paper asks.",
          "In the last stretch, switch to Revision. Every topic is refreshed with its past questions, so what has faded shows up while there is time to fix it.",
          "You can pick a different goal for every course, and your depth and pace for every lesson, so a short week of revision and a long term of learning can both be planned around you.",
        ]}
      />
      <Depth />
      <CellGrid
        title="Built around the exam, not just the subject"
        body="The tools that make the difference when you are preparing for a specific paper."
        cells={TOOLS}
      />
      <Showcase />
      <StepList
        title="From syllabus to exam day"
        steps={[
          { t: "Add what you are tested on", p: "Upload your syllabus, notes and past papers, or pick a ready course from the catalog." },
          { t: "Choose your goal and depth", p: "Learn it, Exam focus or Revision, at Quick, Standard or Detailed depth." },
          { t: "Learn it out loud", p: "Your tutor teaches each lesson on a live whiteboard. Pause, rewind or ask for another explanation." },
          { t: "Check, then revise", p: "Quick checks find the gaps. Before the exam, run a Revision course over the same material." },
        ]}
      />
      <Related
        items={[
          { href: "/learn-from-your-notes", t: "Learn from your own notes", p: "Turn your syllabus and past papers into a course." },
          { href: "/ai-tutor", t: "What is an AI tutor?", p: "How Edbard teaches, and what it can and cannot do." },
          { href: "/pricing", t: "Pricing", p: "Free to start. See what each plan opens." },
        ]}
      />
      <InlineCta title="Start your preparation today" body="Begin any course free, and bring your syllabus and past papers when you are ready." />
      <FaqSection title="Questions about exam preparation" items={FAQ} />
    </main>
  );
}
