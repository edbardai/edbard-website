import type { Metadata } from "next";
import { AudioLines, Briefcase, Code, GraduationCap, Languages, ListOrdered, MessageCircle, RotateCcw, School, Target } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Wrap } from "@/components/site/chrome";
import { BREAK, FaqSection, PageHero, SectionHead } from "@/components/site/ui";
import { CellGrid, CompareTable, InlineCta, PageLd, Prose, Related } from "@/components/site/content";
import { LessonPlayer, QuickCheck } from "@/components/site/visuals";

const TITLE = "AI tutor that teaches any subject out loud";
const DESCRIPTION =
  "Edbard is an AI tutor that plans a course, explains every lesson out loud on a live whiteboard and checks what you understood. See how it works and what it can do.";

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/ai-tutor" });

const WHAT_IT_DOES = [
  { icon: ListOrdered, t: "Plans the course", p: "From a topic or your own material, it works out what to teach and in what order, one lesson at a time." },
  { icon: AudioLines, t: "Teaches out loud", p: "Each idea is explained in a voice while the whiteboard draws it, word for word, like a tutor at the board." },
  { icon: Target, t: "Checks what stuck", p: "Short questions ask before they tell. A wrong answer gets an explanation, not just a red mark." },
  { icon: RotateCcw, t: "Goes at your pace", p: "Pause, rewind or set the speed from 0.75× to 1.5×. The board keeps up with the voice." },
  { icon: MessageCircle, t: "Explains it another way", p: "If a step does not make sense, ask and it is taught again differently, as many times as you need." },
  { icon: GraduationCap, t: "Knows how you learn", p: "A short signup questionnaire sets your stage, favorite subjects and hardest topics, and lessons adapt to them." },
];

const WHO = [
  { icon: School, t: "School students", p: "Maths, physics, chemistry, biology and more, in plain words and everyday examples." },
  { icon: Target, t: "Exam candidates", p: "Lessons on what the paper tests, with checks as you go and past questions to practise." },
  { icon: GraduationCap, t: "University students", p: "Turn a syllabus and lecture notes into full lessons you can replay before the exam." },
  { icon: Code, t: "Coding learners", p: "Data structures, algorithms, Python and more, drawn step by step on the board." },
  { icon: Briefcase, t: "Professionals", p: "Accounting, economics, law and business, at the depth your work needs." },
  { icon: Languages, t: "Curious people", p: "English, history, geography and anything else you have always wanted to understand." },
];

const FAQ = [
  {
    q: "What is an AI tutor?",
    a: "An AI tutor is software that teaches you a subject the way a human tutor would: it explains ideas, shows examples, asks you questions and adjusts when you are stuck. Edbard's AI tutor plans a whole course, narrates every lesson on a live whiteboard and checks what you understood.",
  },
  {
    q: "How is Edbard different from a chatbot?",
    a: "A chat window answers the question you type. Edbard plans a course around your goal and material, teaches each lesson out loud with a whiteboard that draws every idea, and asks you quick checks along the way. You do not have to know what to ask.",
  },
  {
    q: "Can an AI tutor replace a teacher?",
    a: "It is best seen as a patient one-to-one tutor that is ready whenever you are, not a replacement for a school teacher, lab work or classroom discussion. You can use Edbard alongside your classes to learn a topic first, revise it or get a second explanation.",
  },
  {
    q: "Can it teach any subject?",
    a: "Edbard can teach anything you have material for: school subjects, entrance exams, university courses, coding, commerce and more. Pick a ready course from the catalog, or add a syllabus, notes or a link and Edbard builds the course for you.",
  },
  {
    q: "How accurate is the teaching?",
    a: "Every course lists the sources it was built from, so you can check them yourself. Past papers show what was asked before, and Edbard never invents exam questions or marks. As with any learning tool, check important facts against your textbook or teacher.",
  },
  {
    q: "Is the AI tutor free?",
    a: "You can start any course free: the first half of every course is open, with lessons taught out loud and quick checks. The Plus plan opens every lesson, and Pro adds credits to build your own courses.",
  },
  {
    q: "Which devices does it work on?",
    a: "Edbard runs in the browser and has apps for iPhone and iPad. Your courses and your place in each lesson are always there.",
  },
];

export default function AiTutorPage() {
  return (
    <main>
      <PageLd name="AI tutor" description={DESCRIPTION} path="/ai-tutor" />
      <PageHero
        title="An AI tutor that teaches you out loud"
        body="Edbard plans your course, explains every lesson on a live whiteboard and checks what you understood, for any subject, at your pace."
      />

      <section className="pt-12 sm:pt-16">
        <Wrap>
          <div className="grid gap-5 rounded-[28px] bg-panel p-4 sm:p-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start lg:p-10">
            <LessonPlayer />
            <div className="mx-auto w-full max-w-[520px]">
              <QuickCheck />
            </div>
          </div>
        </Wrap>
      </section>

      <Prose
        title="What is an AI tutor?"
        paragraphs={[
          "An AI tutor is a teacher built from software. You tell it what you want to learn, and it does what a good human tutor does: it decides what to cover, explains each idea, gives examples, asks you questions and tries again when something does not land.",
          "The difference from a search box or a chat window is that a tutor leads. You do not need to know the right question to ask. Edbard plans the course, teaches it lesson by lesson and keeps checking that you have understood before moving on.",
          "Every Edbard lesson is narrated out loud while a live whiteboard draws the idea as it is said. That pairing of voice and picture is how a good tutor works at a board, and it is what makes hard topics easier to follow than a block of text.",
        ]}
        link={{ href: "/how-it-works", label: "See how a course is built" }}
      />

      <CellGrid
        title="What your AI tutor does for you"
        body="Six things a good tutor does, available at any hour and as many times as you need them."
        cells={WHAT_IT_DOES}
      />

      <CompareTable
        title="A chat window and a tutor are not the same thing"
        body="A general chat assistant is useful for quick answers. Learning a subject from the start takes more than answers."
        heads={["A chat window", "Edbard"]}
        rows={[
          { t: "Plans a full course for you", a: false, b: true },
          { t: "Explains out loud, with a board that draws it", a: false, b: true },
          { t: "Asks you questions to check you understood", a: "If you ask it to", b: true },
          { t: "Builds lessons from your syllabus and notes", a: "If you paste them in", b: true },
          { t: "Shows the sources a course was built from", a: false, b: true },
          { t: "Remembers your place in every lesson", a: false, b: true },
        ]}
      />

      <CellGrid
        title="Who learns with Edbard"
        body="If you have something to learn and a deadline or a curiosity behind it, your tutor can start today."
        cells={WHO}
      />

      <section className={BREAK}>
        <Wrap>
          <SectionHead
            title="Honest about what it is"
            body="Edbard is a tutor, not an exam board or a classroom. It teaches ideas and checks understanding; it does not invent exam questions or marks, and it is not a replacement for practical lab work or a teacher who knows you. Use it to learn a topic first, to revise it, or to hear it explained another way."
          />
        </Wrap>
      </section>

      <Related
        items={[
          { href: "/exam-preparation", t: "Exam preparation", p: "Learn it, focus on what scores, then revise with past questions." },
          { href: "/learn-from-your-notes", t: "Learn from your own notes", p: "Turn a syllabus, notes or photos into a course." },
          { href: "/personalized-learning", t: "Personalized learning", p: "How your profile shapes every course and lesson." },
        ]}
      />
      <InlineCta title="Meet your tutor" body="Start any course free and hear the first lesson taught out loud." />
      <FaqSection title="Questions about AI tutors" body="What an AI tutor is, and what Edbard's can do." items={FAQ} />
    </main>
  );
}
