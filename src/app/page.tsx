import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Briefcase,
  Check,
  Code,
  FileText,
  Gauge,
  GraduationCap,
  Languages,
  Layers,
  ListOrdered,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  School,
  Target,
  type LucideIcon,
} from "lucide-react";
import { APP_URL, Wrap, pillDark, pillLight, pillWhite } from "@/components/site/chrome";
import { BREAK, FaqList, HEAD_GAP, PlanCards, SectionHead, TextLink } from "@/components/site/ui";
import { SetupCard, StepCheck, StepMaterial, StepPlan, StepTeach } from "@/components/site/learn-visuals";
import { IpadPlayer, LessonPlayer, Phone, QuickCheck } from "@/components/site/visuals";
import { CourseCard } from "@/components/site/course-card";
import { getFeaturedCourses } from "@/lib/courses-api";
import { getPrices } from "@/lib/billing-api";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Edbard: personalized AI learning platform with your own AI tutor",
  description:
    "Edbard is an online learning platform where AI teaches you. Pick a course or add your own notes, and your AI tutor explains every lesson out loud on a live whiteboard, on web, iPhone and iPad.",
  path: "/",
  absoluteTitle: true,
});

const HERO_FACTS =["Any subject", "Learn, exam and revision modes", "Web, iPhone and iPad", "Free to start"];

function Hero() {
  return (
    <section className="pt-14 text-center sm:pt-20">
      <Wrap>
        <div className="mx-auto max-w-[900px]">
          <h1 className="text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-[64px] lg:text-[76px]">
            Learn anything with your own AI tutor
          </h1>
          <p className="mx-auto mt-6 max-w-[660px] text-[18px] leading-[1.55] text-soft text-balance sm:text-[20px]">
            Edbard is an online learning platform where AI does the teaching. Pick a course or add your own notes, and your
            tutor explains every lesson out loud on a live whiteboard, at your pace.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={APP_URL} className={`${pillDark} h-[52px] px-[26px] text-[16px]`}>
              Start learning free
            </a>
            <Link href="/courses" className={`${pillLight} h-[52px] px-[26px] text-[16px]`}>
              Browse courses
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-soft">
            {HERO_FACTS.map((f) => (
              <li key={f} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-green" strokeWidth={2.5} aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8 overflow-hidden rounded-[28px] bg-brand px-4 py-8 sm:mt-16 sm:px-10 sm:py-12">
          <IpadPlayer className="min-w-0 max-w-[820px] flex-1" />
          <Phone
            src="/screens/player.png"
            alt="The lesson player on iPhone"
            dark
            className="hidden w-[220px] shrink-0 xl:block"
          />
        </div>
      </Wrap>
    </section>
  );
}

const GOALS: { icon: LucideIcon; t: string; p: string }[] = [
  { icon: School, t: "School subjects", p: "Maths, physics, chemistry, biology and more" },
  { icon: Target, t: "Entrance and competitive exams", p: "Lessons on what the paper tests, with checks as you go" },
  { icon: GraduationCap, t: "University courses", p: "Turn a syllabus and lecture notes into full lessons" },
  { icon: Code, t: "Coding and computer science", p: "Data structures, algorithms, Python and more" },
  { icon: Briefcase, t: "Commerce and professional", p: "Accounting, economics, law and business" },
  { icon: Languages, t: "Languages and humanities", p: "English, history, geography and more" },
];

function Goals() {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHead
            title="What do you want to learn?"
            body="Choose a goal and start a ready-made course, or have Edbard build one around your own material."
          />
          <TextLink href="/courses">Browse all courses</TextLink>
        </div>
        {/* Six equal cells: two rows of three on desktop, no ragged last line. */}
        <ul className={`${HEAD_GAP} grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3`}>
          {GOALS.map((g) => (
            <li key={g.t} className="bg-white">
              <Link href="/courses" className="group flex h-full items-start gap-4 p-6 transition-colors hover:bg-[#fafbfc] sm:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent">
                  <g.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold tracking-[-0.01em] group-hover:text-accent">{g.t}</span>
                  <span className="mt-1 block text-[15px] leading-[1.5] text-soft">{g.p}</span>
                </span>
                <ArrowRight
                  className="mt-1 size-4 shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={2}
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] text-soft">
          Not listed? Upload your syllabus, notes or a past paper and Edbard builds the course for you.{" "}
          <Link href="/learn-from-your-notes" className="font-medium text-accent hover:text-brand">
            Learn from your own notes
          </Link>
          {" · "}
          <Link href="/exam-preparation" className="font-medium text-accent hover:text-brand">
            Exam preparation
          </Link>
        </p>
      </Wrap>
    </section>
  );
}

const STEPS: { t: string; p: string; art: React.ReactNode }[] = [
  {
    t: "Choose what to learn",
    p: "Pick a ready course, or add your syllabus, notes, past papers or a link.",
    art: <StepMaterial />,
  },
  {
    t: "AI builds your course",
    p: "Edbard reads your material, fills the gaps from the web and plans every lesson in order.",
    art: <StepPlan />,
  },
  {
    t: "Your tutor teaches it",
    p: "Each lesson is explained out loud while the whiteboard draws it, at the speed you choose.",
    art: <StepTeach />,
  },
  {
    t: "Check what stuck",
    p: "Quick checks inside every lesson find the gaps, and a wrong answer gets an explanation.",
    art: <StepCheck />,
  },
];

function HowItWorks() {
  return (
    <section id="how" className={BREAK}>
      <Wrap>
        <SectionHead
          title="From what you need to learn to a full course, taught for you"
          body="No timetable and no waiting for a class. Your tutor is ready whenever you are."
        />
        <div className="mt-6">
          <TextLink href="/how-it-works">See how it works in detail</TextLink>
        </div>
        <ol className={`${HEAD_GAP} grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5`}>
          {STEPS.map((s) => (
            <li key={s.t} className="flex flex-col rounded-[22px] bg-panel p-4 sm:p-5">
              <div className="h-[184px]">{s.art}</div>
              <div className="px-1 pb-1 pt-6">
                <h3 className="text-[19px] font-semibold tracking-[-0.015em]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-soft">{s.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

const LEVERS: { icon: LucideIcon; t: string; p: string }[] = [
  {
    icon: GraduationCap,
    t: "Your learner profile",
    p: "A 5-step signup questionnaire captures your stage, favorite subjects for analogies, and hardest topics for smaller steps and extra examples.",
  },
  {
    icon: Target,
    t: "Your goal",
    p: "Learn it builds the subject from the start, Exam focus teaches the topics that score most, Revision refreshes every topic with past questions.",
  },
  { icon: Layers, t: "Your depth", p: "Quick, standard or detailed: how thoroughly each idea, worked example, and mistake is explained." },
  { icon: Gauge, t: "Your pace", p: "Pause, rewind or set the speed from 0.75× to 1.5×. The board keeps up with the voice." },
  { icon: RefreshCw, t: "Your questions and doubts", p: "Ask to have any step explained another way, check what stuck, or ask a live voice doubt mid-lesson." },
  { icon: FileText, t: "Your material", p: "Build a course from your own syllabus, notes and past papers, so you learn what you are tested on." },
];

function Personal() {
  return (
    <section id="personal" className={BREAK}>
      <Wrap>
        <div className="grid items-center gap-10 rounded-[28px] bg-panel p-5 sm:p-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16 lg:p-14">
          <div className="px-1 sm:px-0">
            <SectionHead
              title="One tutor, set up for the way you learn"
              body="A short signup questionnaire sets your stage, favorite subjects, and toughest areas—then your goal, depth, and live controls shape every course and lesson around you."
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={APP_URL} className={`${pillDark} h-12 px-6 text-[15px]`}>
                Set up your first course
              </a>
              <TextLink href="/personalized-learning">How it is personal</TextLink>
            </div>
          </div>
          <SetupCard />
        </div>

        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {LEVERS.map((l) => (
            <li key={l.t} className="border-b border-line py-7">
              <l.icon className="size-6 text-accent" strokeWidth={1.6} aria-hidden />
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.01em]">{l.t}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-soft">{l.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

const LESSON_POINTS: { icon: LucideIcon; t: string; p: string }[] = [
  { icon: AudioLines, t: "Voice and board in step", p: "Each idea is drawn the moment it is said." },
  { icon: ListOrdered, t: "Outline and transcript", p: "See where you are and read back any line." },
  { icon: RotateCcw, t: "Pause, rewind, change speed", p: "Take it as slowly or quickly as you like." },
  { icon: MessageCircle, t: "Explain it another way", p: "A different explanation, any time you ask." },
];

function Lesson() {
  return (
    <section id="lesson" className={BREAK}>
      <Wrap>
        <SectionHead
          title="Every lesson feels like a one-to-one class"
          body="Your AI tutor talks you through each idea while the whiteboard draws it, word for word, then stops to check you have it."
        />
        <div className="mt-6">
          <TextLink href="/ai-tutor">What is an AI tutor?</TextLink>
        </div>
        <div className={`${HEAD_GAP} grid gap-5 rounded-[28px] bg-panel p-4 sm:p-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start lg:p-10`}>
          <LessonPlayer />
          <div className="mx-auto w-full max-w-[520px]">
            <QuickCheck />
          </div>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {LESSON_POINTS.map((p) => (
            <li key={p.t}>
              <p.icon className="size-6" strokeWidth={1.6} aria-hidden />
              <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em]">{p.t}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-soft">{p.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ---- Course catalog: only real courses from the public API (see getFeaturedCourses) ---- */

const cardGrid = `${HEAD_GAP} grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3`;

/** Featured catalog courses: every real course the API returns, up to six. Shows a link instead when there are none or the API is unreachable. */
async function FeaturedCourses() {
  const featured = await getFeaturedCourses(6);
  if (!featured || featured.length === 0) {
    return (
      <p className={`${HEAD_GAP} text-soft`}>
        New courses are on their way. <TextLink href="/courses">Browse the catalog</TextLink>
      </p>
    );
  }
  return (
    <ul className={cardGrid}>
      {featured.map((c) => (
        <li key={c.id}>
          <CourseCard c={c} />
        </li>
      ))}
    </ul>
  );
}

function Courses() {
  return (
    <section id="courses" className={BREAK}>
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHead title="Featured courses" body="Start one today. Every course is taught out loud by your AI tutor, lesson by lesson." />
          <TextLink href="/courses">Explore all courses</TextLink>
        </div>
        <Suspense fallback={null}>
          <FeaturedCourses />
        </Suspense>
      </Wrap>
    </section>
  );
}

function Devices() {
  return (
    <section id="app" className={BREAK}>
      <Wrap>
        <div className="grid items-end gap-10 overflow-hidden rounded-[28px] bg-brand px-6 pt-12 text-white sm:px-12 sm:pt-16 lg:grid-cols-2 lg:gap-10 lg:pl-16">
          <div className="pb-0 lg:self-center lg:pb-16">
            <h2 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-balance sm:text-[48px]">
              Your tutor on every screen
            </h2>
            <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-white/75 sm:text-[19px]">
              Learn in the browser on a laptop, or on the go with the apps for iPhone and iPad. Your courses and your place in
              each lesson are always there.
            </p>
            <ul className="mt-7 flex flex-col gap-3 text-[16px]">
              {["Resume any lesson where you stopped", "Progress for every course", "Lessons, outline and transcript on any device"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <Check className="size-[18px] shrink-0 text-white/80" strokeWidth={2.25} aria-hidden />
                    {t}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={APP_URL} className={`${pillWhite} h-[52px] px-7 text-[16px]`}>
                Start learning free
              </a>
            </div>
          </div>
          <div className="flex items-end justify-center gap-4 sm:gap-5">
            <Phone src="/screens/courses.png" alt="The Edbard home screen with a lesson to resume and course progress" dark className="w-[46%] max-w-[240px] shrink-0 translate-y-12 rounded-b-none border-b-0" />
            <Phone src="/screens/player.png" alt="The lesson player with the outline and controls" dark className="w-[50%] max-w-[260px] shrink-0 rounded-b-none border-b-0" />
          </div>
        </div>
      </Wrap>
    </section>
  );
}

async function Pricing() {
  const prices = await getPrices();
  return (
    <section id="pricing" className={BREAK}>
      <Wrap>
        <SectionHead
          center
          title="Simple plans, free to start"
          body="Begin any course for nothing. Upgrade when you want every lesson, or to build courses from your own notes."
        />
        {prices ? (
          <PlanCards plans={prices.plans} className={HEAD_GAP} />
        ) : (
          <p className="mt-10 text-center text-[15px] text-faint">Prices are unavailable right now. Please try again soon.</p>
        )}
        <p className="mt-8 text-center">
          <TextLink href="/pricing">Compare every plan in detail</TextLink>
        </p>
      </Wrap>
    </section>
  );
}

const FAQ = [
  {
    q: "What is Edbard?",
    a: "Edbard is an online learning platform where an AI tutor teaches you. Pick a ready course or turn your own material into one, and every lesson is explained out loud on a live whiteboard, with quick checks along the way.",
  },
  {
    q: "Is my teacher an AI?",
    a: "Yes. Every course is planned and every lesson is narrated by Edbard's AI tutor. That means it is ready any time, goes at your pace and never minds explaining something again.",
  },
  {
    q: "How is it personalized?",
    a: "Right after sign-up, a 5-step adaptive questionnaire asks your stage, favorite subjects, hardest subjects, and starting preferences. Edbard uses those answers to tailor course suggestions, draw analogies from subjects you enjoy, slow down with extra worked steps on subjects you find hard, and inform live voice doubts—alongside your goal, level, depth, and pace in every lesson.",
  },
  {
    q: "What can I learn?",
    a: "Anything you have material for: school subjects, entrance exams, university courses, coding, commerce and more. Browse the ready courses, or build your own from a syllabus, notes or past papers.",
  },
  {
    q: "What can I upload?",
    a: "Syllabi, lecture notes and past papers as files, a link to a page, or photos of printed pages. Edbard can also search the web to fill gaps in what you give it.",
  },
  { q: "Which devices does it work on?", a: "Edbard runs in the browser and has apps for iPhone and iPad." },
  {
    q: "What do I get for free?",
    a: "The first half of every course, with lessons taught out loud and quick checks. Plus opens every lesson, and Pro adds credits to build your own courses.",
  },
  {
    q: "What if a lesson does not make sense?",
    a: "Press Explain it another way and the step is taught again differently. A wrong answer in a quick check gets an explanation too.",
  },
];

function Faq() {
  return (
    <section id="faq" className={`${BREAK} pb-24 sm:pb-32`}>
      <Wrap className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHead
          title="Questions, answered"
          body="New to learning with an AI tutor? Start here, or get in touch."
          className="lg:sticky lg:top-24 lg:self-start"
        />
        <FaqList items={FAQ} />
      </Wrap>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <Goals />
        <Courses />
        <HowItWorks />
        <Personal />
        <Lesson />
        <Devices />
        <Suspense fallback={null}>
          <Pricing />
        </Suspense>
        <Faq />
      </main>
    </>
  );
}
