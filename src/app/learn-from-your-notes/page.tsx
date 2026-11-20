import type { Metadata } from "next";
import { BookOpen, Bell, Camera, ClipboardList, FileText, Link as LinkIcon, ListOrdered, Search } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Wrap } from "@/components/site/chrome";
import { BREAK, FaqSection, PageHero, SectionHead } from "@/components/site/ui";
import { CellGrid, InlineCta, PageLd, Prose, Related, StepList } from "@/components/site/content";
import { Phone } from "@/components/site/visuals";

const TITLE = "Turn your notes into a course";
const DESCRIPTION =
  "Add a syllabus, lecture notes, past papers, a link or photos of printed pages, and Edbard's AI builds a full course from them and teaches every lesson out loud on a live whiteboard.";

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/learn-from-your-notes" });

const SOURCES = [
  { icon: FileText, t: "A syllabus", p: "Sets what the course covers, topic by topic." },
  { icon: BookOpen, t: "Notes and textbooks", p: "Shape the explanations, in your course's own terms." },
  { icon: ClipboardList, t: "Past papers", p: "Bring in the real questions and how they are asked." },
  { icon: Camera, t: "Photos of pages", p: "Printed handouts and notebooks, read for you." },
  { icon: LinkIcon, t: "A link", p: "Any page with the material you need to learn." },
  { icon: Search, t: "Just a topic", p: "No material? Edbard finds good sources on the web." },
];

const AFTER = [
  { icon: Search, t: "Fills the gaps", p: "Edbard searches the web for what your material leaves out and keeps the sources that are useful." },
  { icon: ListOrdered, t: "Plans every lesson", p: "A plan for each lesson, in order, from the first idea to the last." },
  { icon: Bell, t: "Tells you when it is ready", p: "You hear when the first lesson is ready, and the rest keep arriving while you learn." },
];

const FAQ = [
  {
    q: "Can I turn my own notes into a course?",
    a: "Yes. Add your notes, syllabus or past papers as files, paste a link to a page, or take photos of printed pages. Edbard reads them, plans the lessons and teaches each one out loud on a live whiteboard.",
  },
  {
    q: "What can I upload?",
    a: "Syllabi, lecture notes and past papers as files, a link to a page, or photos of printed pages. Edbard can also search the web to fill gaps in what you give it.",
  },
  {
    q: "Do I have to upload anything?",
    a: "No. You can start a ready course from the catalog, or type a topic and let Edbard find sources on the web. Your own material makes the course match what you are taught and tested on.",
  },
  {
    q: "Can I see where the content comes from?",
    a: "Yes. Every course lists the sources it was built from, so you can check them yourself.",
  },
  {
    q: "Do I have to wait for the whole course?",
    a: "No. Edbard tells you when the first lesson is ready, and the rest keep arriving while you learn.",
  },
  {
    q: "Who can build their own courses?",
    a: "Building your own courses is part of the Pro plan, which uses credits. Credits are only used when you build a course. Watching lessons and answering quick checks never uses them. Everyone can learn from the ready courses in the catalog.",
  },
  {
    q: "How are my study materials handled?",
    a: "Your account details, study materials and learning progress are covered in the privacy policy, which explains what is collected, how it is processed and how it is protected.",
  },
];

function Showcase() {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="grid items-center gap-10 overflow-hidden rounded-[28px] bg-panel px-6 pt-12 sm:px-12 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="lg:pb-16">
            <SectionHead
              title="Three ways in, one course out"
              body="Add files, paste a link or photograph a page. Edbard turns what you give it into a structured course, taught in the order it makes sense to learn."
            />
          </div>
          <div className="flex items-end justify-center gap-4 sm:gap-5">
            <Phone src="/screens/material.png" alt="The add material screen with upload, link and scan options" dark className="w-[46%] max-w-[240px] shrink-0 rounded-b-none border-b-0" />
            <Phone src="/screens/building.png" alt="A course being built: finding sources, reading and choosing, planning lessons" dark className="w-[46%] max-w-[240px] shrink-0 translate-y-10 rounded-b-none border-b-0" />
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export default function LearnFromYourNotesPage() {
  return (
    <main>
      <PageLd name="Learn from your own notes" description={DESCRIPTION} path="/learn-from-your-notes" />
      <PageHero
        title="Turn your notes into a course, taught out loud"
        body="Add your syllabus, notes, past papers or a link. Edbard's AI builds the course and teaches every lesson on a live whiteboard, so you learn what you are tested on."
      />
      <CellGrid
        title="Bring what you have. Edbard does the rest."
        body="Each kind of material plays its own part in the course, and you can see every source a course was built from."
        cells={SOURCES}
      />
      <Showcase />
      <Prose
        title="Your material decides what is taught"
        paragraphs={[
          "A generic course teaches a subject. A course built from your material teaches your subject: the topics on your syllabus, explained in the terms your notes use, with the questions your past papers ask.",
          "The syllabus sets what is covered. Your notes shape how each idea is explained. Past papers bring in the real questions and how they are asked. Together they keep the course close to what you will actually be tested on.",
          "If your material has gaps, Edbard searches the web to fill them and keeps the sources that are useful. Every course lists its sources, so you can check them yourself.",
        ]}
        link={{ href: "/how-it-works", label: "See how a course is built, step by step" }}
      />
      <StepList
        title="From a pile of notes to your first lesson"
        steps={[
          { t: "Tell Edbard what you want to learn", p: "Type a topic, such as “Photosynthesis for Class 10”, add any material you have and adjust the settings for that course." },
          { t: "Edbard reads and plans", p: "It reads your material, fills the gaps from the web and plans every lesson in order." },
          { t: "Each lesson is recorded as a narrated whiteboard", p: "Your tutor explains every idea out loud while the board draws it, at the speed you choose." },
          { t: "Learn, check, and go again", p: "Quick checks inside each lesson find the gaps. Add more material at any time to build the next course." },
        ]}
      />
      <CellGrid title="What happens after you add your material" cells={AFTER} />
      <Related
        items={[
          { href: "/exam-preparation", t: "Exam preparation", p: "Choose Learn it, Exam focus or Revision for your course." },
          { href: "/ai-tutor", t: "What is an AI tutor?", p: "How Edbard teaches, and what it can and cannot do." },
          { href: "/pricing", t: "Pricing", p: "Building your own courses is part of the Pro plan." },
        ]}
      />
      <InlineCta title="Build your first course" body="Start free with a ready course, or bring your own notes and have Edbard build one." />
      <FaqSection title="Questions about learning from your notes" items={FAQ} />
    </main>
  );
}
