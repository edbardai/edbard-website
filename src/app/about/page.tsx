import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Wrap } from "@/components/site/chrome";
import { BREAK, HEAD_GAP, PageHero, SectionHead, TextLink } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: "Edbard is building a personal AI tutor for everyone: one that teaches any subject out loud at the board, at your pace.",
  path: "/about",
});

const BELIEFS = [
  {
    t: "Everyone deserves a good tutor",
    p: "One-to-one teaching is one of the best ways to learn, and one of the hardest to get. Edbard makes it available to anyone, at any hour, for the price of a few coffees.",
  },
  {
    t: "Teaching, not just answers",
    p: "A chat window can hand you an answer. Edbard plans a course, explains each idea out loud, draws it on the board and checks you understood it.",
  },
  {
    t: "Built on how people learn",
    p: "Lessons ask before they tell, model a method before you try it and explain every mistake. We follow learning research, not trends.",
  },
  {
    t: "Honest about sources",
    p: "Every course shows the sources it was built from. Past papers show what was asked before; we never invent exam questions or marks.",
  },
];

function Story() {
  return (
    <section className={BREAK}>
      <Wrap className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHead title="The tutor we wished we had" />
        {/* TODO(client): replace with the founders' own story. */}
        <div className="flex max-w-[680px] flex-col gap-5 text-[18px] leading-[1.7] text-soft">
          <p>
            Most of us learned the hard parts of a subject alone: a textbook, a set of notes and an exam date. The moments that
            made it click were usually someone sitting beside us, explaining it on a board and stopping to ask, “does that make
            sense?”
          </p>
          <p>
            Edbard brings that moment to everyone. Give it a topic or your own material and an AI tutor plans the course, teaches
            each lesson out loud on a live whiteboard and checks what stuck, at the pace that suits you.
          </p>
          <p className="text-ink">We are building the personal tutor every learner deserves.</p>
        </div>
      </Wrap>
    </section>
  );
}

function Beliefs() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title="Four ideas behind every lesson" />
        <ul className={`${HEAD_GAP} grid gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-2`}>
          {BELIEFS.map((b) => (
            <li key={b.t} className="bg-white p-7 sm:p-9">
              <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{b.t}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-soft">{b.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

function Join() {
  return (
    <section className={`${BREAK} pb-24 sm:pb-32`}>
      <Wrap>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-panel p-7 sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[36px]">Want to work with us?</h2>
            <p className="mt-2 max-w-[520px] text-[17px] leading-[1.6] text-soft">
              Schools, partners, press or someone who would like to join the team: we would love to hear from you.
            </p>
          </div>
          <TextLink href="/contact">Contact us</TextLink>
        </div>
      </Wrap>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="A personal AI tutor for every learner"
        body="Edbard is a personalized AI learning platform. Our AI tutor teaches any subject out loud on a live whiteboard, shaped around your goal, your level and your material."
      />
      <Story />
      <Beliefs />
      <Join />
    </main>
  );
}
