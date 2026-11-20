import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import {
  AudioLines,
  BookOpen,
  Briefcase,
  CircleCheck,
  Compass,
  Gauge,
  GraduationCap,
  Layers,
  ListOrdered,
  MessageCircle,
  Mic,
  School,
  SlidersHorizontal,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Wrap } from "@/components/site/chrome";
import { LearnerProfileCard, SetupCard } from "@/components/site/learn-visuals";
import { QuickCheck } from "@/components/site/visuals";
import { BREAK, FaqSection, HEAD_GAP, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "Personalized learning",
  description:
    "How Edbard personalizes learning: a five-step adaptive signup questionnaire builds your learner profile, shapes your course suggestions, plans, analogies, scaffolding, and live voice doubts, and adapts as you steer each lesson.",
  path: "/personalized-learning",
});

/* ---- 1. The 5-step adaptive signup questionnaire ---- */

const QUESTIONNAIRE_STEPS = [
  {
    n: "Step 1",
    t: "Who you are",
    p: "Pick one of four paths: School student (Class 1–12), College / University, Working professional, or Just curious.",
  },
  {
    n: "Step 2",
    t: "Your stage and context (adaptive)",
    p: "The next questions branch to match your path—your class, board, and stream for school; undergraduate or postgraduate field and year for college; work domain and experience for professionals; or starting comfort level and focus if you are learning out of curiosity.",
  },
  {
    n: "Step 3",
    t: "Subjects you enjoy or feel strongest in",
    p: "Choose up to five subjects from a list tailored to your path, or type your own. Edbard remembers these as familiar ground for analogies.",
  },
  {
    n: "Step 4",
    t: "Subjects you find hardest",
    p: "Choose up to five topics you want extra help with. This tells Edbard where to slow down and add more worked steps.",
  },
  {
    n: "Step 5",
    t: "Default goal, depth, and language",
    p: "Set your default study goal (Learn it, Exam focus, or Revision), explanation depth (Quick, Standard, or Detailed), and preferred lesson language. You can skip at sign-up or edit everything anytime in Profile → Personalization.",
  },
];

function SignupQuestionnaire() {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="grid items-center gap-10 rounded-[28px] bg-panel p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16 lg:p-14">
          <div className="px-1 sm:px-0">
            <SectionHead
              title="It starts with a 5-step signup questionnaire"
              body="Right after you sign up, Edbard asks five short adaptive questions to understand where you are starting from—not to put you in a box, but so every recommendation and lesson fits from day one."
            />
            <ol className="mt-8 border-t border-line">
              {QUESTIONNAIRE_STEPS.map((s) => (
                <li key={s.n} className="grid gap-1.5 border-b border-line py-4 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-4">
                  <span className="font-mono text-[13px] font-medium text-accent sm:pt-0.5">{s.n}</span>
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.01em]">{s.t}</h3>
                    <p className="mt-1 text-[14px] leading-[1.6] text-soft">{s.p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <LearnerProfileCard />
        </div>
      </Wrap>
    </section>
  );
}

/* ---- 2. How the questionnaire answers are actually used ---- */

const PROFILE_USES: { icon: LucideIcon; t: string; p: string }[] = [
  {
    icon: SlidersHorizontal,
    t: "Pre-fills your course defaults",
    p: "Your role and degree automatically map to your default level, study goal, explanation depth, and lesson language—so new courses start ready to go, while still letting you override any setting per course.",
  },
  {
    icon: Sparkles,
    t: "Personalizes home ideas and course rankings",
    p: "Starter topic suggestions and catalog or Explore rankings are tailored to your class, board, stream, degree, or work domain, prioritizing the subjects you want help with and enjoy most.",
  },
  {
    icon: Layers,
    t: "Draws analogies from what you know well",
    p: "When you build a course, a snapshot of your profile goes to the planner and tutor. Ideas are explained using natural analogies from your favorite or strongest subjects where they fit.",
  },
  {
    icon: Target,
    t: "Slows down on your hardest subjects",
    p: "When a course touches a subject you marked as challenging, Edbard breaks ideas into smaller steps, checks prerequisites gently, and includes extra worked examples.",
  },
  {
    icon: BookOpen,
    t: "Adapts examples to your stage and region",
    p: "Your stage and country or region shape the curricula, units, currency, and exam conventions used—and if you ever create a course at a different level than your profile, your profile persona stays scoped so it never leaks in.",
  },
  {
    icon: Mic,
    t: "Carries into Live Voice Doubts",
    p: "Pause a lesson to ask a question out loud, and the live voice tutor sees both the current whiteboard and a concise summary of your background, favorite subjects, and tricky areas.",
  },
];

function HowProfileIsUsed() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="How your answers are actually used"
          body="Your learner profile is not filed away and forgotten. Here is every place Edbard puts it to work."
        />
        <ul className={`${HEAD_GAP} grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3`}>
          {PROFILE_USES.map((u) => (
            <li key={u.t} className="bg-white p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-accent-wash text-accent">
                <u.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.015em]">{u.t}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-soft">{u.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ---- 3. Everything that shapes a course ---- */

const SHAPERS = [
  {
    t: "Your learner profile",
    p: "Captured in the signup questionnaire and editable anytime in Profile: your background, favorite subjects for analogies, hardest subjects for extra scaffolding, and regional context.",
  },
  {
    t: "Your goal",
    p: "Learning a subject properly, preparing for an exam, and revising before one are different jobs. Your goal decides which topics come first, how lessons are built, and what kind of practice you get.",
  },
  {
    t: "Your level",
    p: "School, Undergraduate, Postgraduate, Professional, or Just curious. Your level sets the background the tutor assumes, the notation it uses, and the examples it picks.",
  },
  {
    t: "Your depth",
    p: "Quick, Standard, or Detailed. Rather than capping lessons at an arbitrary count, depth controls how thoroughly each concept, worked example, and mistake is unpacked.",
  },
  {
    t: "Your material",
    p: "A syllabus sets what is covered, your notes shape the explanations, and past papers bring in real exam questions. With nothing uploaded, Edbard finds and checks sources for you.",
  },
  {
    t: "You, in every lesson",
    p: "You set the playback speed, ask for a step to be explained another way, answer quick checks, and open live voice doubts. The course is planned for you, and each lesson is steered by you.",
  },
];

function Shapers() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Six things shape every course you take"
          body="Two learners can ask for the same subject and get completely different courses, because each course is planned around who is taking it."
        />
        <ol className={`${HEAD_GAP} border-t border-line`}>
          {SHAPERS.map((s, i) => (
            <li key={s.t} className="grid gap-3 border-b border-line py-8 sm:grid-cols-[80px_minmax(0,320px)_minmax(0,1fr)] sm:gap-8 sm:py-10">
              <span className="text-[22px] font-semibold leading-[1.2] text-mute sm:text-[26px]">{i + 1}</span>
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[26px]">{s.t}</h3>
              <p className="text-[16px] leading-[1.65] text-soft sm:text-[17px]">{s.p}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/* ---- 4. Goal × depth: mirrors CourseLogic.DEPTH_MATRIX ---- */

const MODES = [
  { t: "Learn it", p: "Learn the subject properly from the start, with the why behind every idea" },
  { t: "Exam focus", p: "The topics that score most, taught through real exam questions" },
  { t: "Revision", p: "Every topic refreshed, with past questions on it" },
];

const DEPTHS = ["Quick", "Standard", "Detailed"] as const;

const MATRIX: Record<string, Record<(typeof DEPTHS)[number], { tag: string; p: string }>> = {
  "Learn it": {
    Quick: { tag: "Key ideas", p: "Every topic explained briefly. Core ideas only, with one worked example each." },
    Standard: { tag: "Balanced", p: "Topics explained properly with worked examples. Hard topics are picked out and explained in detail." },
    Detailed: { tag: "In depth", p: "Every topic explained in full: how and why it works, step-by-step examples, common mistakes, and practice." },
  },
  "Exam focus": {
    Quick: { tag: "High yield", p: "Every topic explained briefly, taught directly through the questions the exam asks." },
    Standard: { tag: "Exam ready", p: "Topics taught through the exam's questions. Hard, high-mark topics are picked out and explained in detail." },
    Detailed: { tag: "Full coaching", p: "Every topic explained in full, with complete exam answers step by step, common mistakes, and a mock." },
  },
  Revision: {
    Quick: { tag: "Fast recall", p: "Every topic refreshed briefly: active recall, the core in brief, and one example." },
    Standard: { tag: "Past papers", p: "Every topic refreshed with its past questions. Hard topics are picked out and explained in detail." },
    Detailed: { tag: "Deep review", p: "Every topic revisited in full, with the reasoning behind each past answer and a mock." },
  },
};

function Matrix() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Nine ways a course can be planned and taught"
          body="Your defaults come from onboarding, and you can pick any goal and depth when setting up a course. Each combination teaches differently."
        />
        <div className={`${HEAD_GAP} overflow-hidden rounded-[22px] border border-line`}>
          {/* Desktop: a real table. Phones: one block per goal. */}
          <table className="hidden w-full border-collapse text-left md:table">
            <thead>
              <tr className="bg-panel">
                <th className="w-[24%] p-5 text-[14px] font-medium text-faint">Goal</th>
                {DEPTHS.map((d) => (
                  <th key={d} className="p-5 text-[15px] font-semibold">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODES.map((m) => (
                <tr key={m.t} className="border-t border-line align-top">
                  <th scope="row" className="p-5 font-normal">
                    <span className="block text-[17px] font-semibold">{m.t}</span>
                    <span className="mt-1 block text-[14px] leading-[1.5] text-soft">{m.p}</span>
                  </th>
                  {DEPTHS.map((d) => (
                    <td key={d} className="border-l border-line p-5">
                      <span className="block font-mono text-[12px] font-medium text-accent">{MATRIX[m.t][d].tag}</span>
                      <span className="mt-1.5 block text-[15px] leading-[1.55] text-soft">{MATRIX[m.t][d].p}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="divide-y divide-line md:hidden">
            {MODES.map((m) => (
              <div key={m.t} className="p-5">
                <p className="text-[18px] font-semibold">{m.t}</p>
                <p className="mt-1 text-[14px] text-soft">{m.p}</p>
                <dl className="mt-4 flex flex-col gap-3">
                  {DEPTHS.map((d) => (
                    <div key={d} className="rounded-xl bg-panel p-4">
                      <dt className="flex justify-between gap-3 text-[14px] font-semibold">
                        {d}
                        <span className="font-mono text-[12px] font-medium text-accent">{MATRIX[m.t][d].tag}</span>
                      </dt>
                      <dd className="mt-1 text-[14px] leading-[1.5] text-soft">{MATRIX[m.t][d].p}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-[14px] text-faint">
          The planner decides how many lessons a course needs from the amount and difficulty of the material—depth sets how thoroughly each topic is explained.
        </p>
      </Wrap>
    </section>
  );
}

/* ---- 5. Five levels matching CourseLogic.LEVELS ---- */

const LEVELS: { icon: LucideIcon; t: string; p: string }[] = [
  { icon: School, t: "School", p: "Plain words, everyday examples, and the curriculum conventions of your class and board (Class 1–12)." },
  { icon: GraduationCap, t: "Undergraduate", p: "College-level rigor, standard mathematical or technical notation, and worked problems aligned to your degree." },
  { icon: BookOpen, t: "Postgraduate", p: "Master's and PhD depth—assumes foundational mastery and focuses on formal reasoning, nuance, and research-grade detail." },
  { icon: Briefcase, t: "Professional", p: "Skips classroom fluff and uses practical, real-world scenarios tailored to your field and experience." },
  { icon: Compass, t: "Just curious", p: "Learns at your starting comfort level—from starting fresh with everyday intuition to diving straight into deeper theory." },
];

function Levels() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Taught at the right level for you"
          body="Your signup questionnaire sets your starting level automatically, and you can pick any of the five levels whenever you start a new course."
        />
        <ul className={`${HEAD_GAP} grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5`}>
          {LEVELS.map((l) => (
            <li key={l.t} className="rounded-[22px] bg-panel p-7">
              <l.icon className="size-7 text-accent" strokeWidth={1.6} aria-hidden />
              <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.015em]">{l.t}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-soft">{l.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ---- 6. In-lesson steering ---- */

const CONTROLS: { icon: LucideIcon; t: string; p: string }[] = [
  { icon: Gauge, t: "Your pace", p: "Pause, rewind, or set the speed from 0.75× to 1.5×. The whiteboard stays in step with the voice." },
  { icon: MessageCircle, t: "Explain it another way", p: "Not clicking? Ask for that step to be taught again differently and one level deeper." },
  { icon: Mic, t: "Live voice doubts", p: "Ask a question out loud mid-lesson—your live voice tutor sees the current board and your learner profile." },
  { icon: CircleCheck, t: "Quick checks", p: "Questions that ask before they tell, while the idea is fresh, with explanations for mistakes." },
  { icon: ListOrdered, t: "Outline and transcript", p: "Jump to any part of the lesson, read back any line, or open saved lesson notes." },
  { icon: AudioLines, t: "Language and narrator voice", p: "Learn in your preferred language and choose the narrator voice that teaches each course." },
];

function Controls() {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="grid items-center gap-10 rounded-[28px] bg-panel p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16 lg:p-14">
          <div className="px-1 sm:px-0">
            <SectionHead
              title="You steer while you learn"
              body="Your profile and choices shape the course before lesson one. Inside every lesson, you stay in control."
            />
            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {CONTROLS.map((c) => (
                <li key={c.t}>
                  <c.icon className="size-6 text-accent" strokeWidth={1.6} aria-hidden />
                  <h3 className="mt-3 text-[17px] font-semibold">{c.t}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-soft">{c.p}</p>
                </li>
              ))}
            </ul>
          </div>
          <QuickCheck />
        </div>
      </Wrap>
    </section>
  );
}

const PRINCIPLES = [
  {
    t: "Ask before telling",
    p: "Trying to recall an answer strengthens memory more than reading it again, so lessons ask you first.",
  },
  {
    t: "Show a worked example first",
    p: "New methods are modelled step by step before you are asked to try one on your own.",
  },
  {
    t: "Explain the mistake",
    p: "A wrong answer gets the reason it is wrong and what to do next, not just a red mark.",
  },
  {
    t: "Small, meaningful steps",
    p: "Lessons are split into parts, and the board highlights exactly what is being explained.",
  },
];

function Principles() {
  return (
    <section className={BREAK}>
      <Wrap className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <SectionHead title="Personal, not gimmicky" />
          <p className="mt-5 max-w-[440px] text-[17px] leading-[1.6] text-soft">
            Edbard does not sort you into a “visual” or “auditory” learner. Research does not support teaching to learning
            styles. It adapts to what actually matters: your background, your goal, familiar analogies from subjects you
            enjoy, and extra scaffolding where you struggle.
          </p>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <li key={p.t} className="bg-white p-6 sm:p-7">
              <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{p.t}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-soft">{p.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

const FAQ = [
  {
    q: "Do I have to fill out the signup questionnaire?",
    a: "No. You can skip it when you first sign up and still use Edbard right away. Whenever you are ready—or whenever your class, degree, or goals change—you can fill it in or update your answers in Profile → Personalization.",
  },
  {
    q: "How does Edbard use my favorite and hardest subjects?",
    a: "Your favorite or strongest subjects help Edbard pick natural analogies when introducing new ideas and tune your course suggestions. Your hardest subjects tell the planner, tutor, and live voice doubt teacher to break ideas into smaller steps, check prerequisites gently, and include extra worked examples.",
  },
  {
    q: "What if I build a course at a different level than my profile?",
    a: "You can choose any level (School, Undergraduate, Postgraduate, Professional, or Just curious), goal, depth, or language when creating a course. Your signup persona only enriches courses whose chosen level matches your profile level—so a working professional making a school-level course will not get professional jargon in a school lesson.",
  },
  {
    q: "Can I change my goal, depth, or explanation mid-course?",
    a: "Yes. You can update your defaults in Profile anytime for future courses, or start a new course on the same subject with a different goal (for example, Revision after Learn it). Inside any lesson, you can also press Explain it another way to hear a step taught differently and in greater detail.",
  },
  {
    q: "Which languages can lessons be in?",
    a: "Edbard supports dozens of languages—including English, Hindi, Malayalam, Tamil, Telugu, Kannada, Marathi, Bengali, Spanish, French, German, Arabic, Mandarin, and more. Pick your default in the signup questionnaire or choose a language per course.",
  },
];

export default function PersonalizedLearningPage() {
  return (
    <main>
      <PageHero
        title="One tutor, set up for the way you learn"
        body="Edbard starts with a short five-step questionnaire when you sign up—then uses your stage, favorite subjects, hardest areas, goal, depth, and material to plan courses, teach lessons, and answer live doubts around you."
        aside={<SetupCard />}
      />
      <SignupQuestionnaire />
      <HowProfileIsUsed />
      <Shapers />
      <Matrix />
      <Levels />
      <Controls />
      <Principles />
      <FaqSection title="Questions about personalization" items={FAQ} />
    </main>
  );
}
