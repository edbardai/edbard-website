import {
  ArrowRight,
  AudioLines,
  Bell,
  BookOpen,
  CircleCheck,
  ClipboardList,
  FileText,
  ListOrdered,
  Menu,
  MessageCircle,
  MonitorCheck,
  RotateCcw,
  RotateCw,
  Search,
  TextQuote,
  Upload,
  type LucideIcon,
} from "lucide-react";
import { Wordmark } from "@/components/ripple";
import { HeroBoard, StackLesson } from "@/components/site/scenes";
import { Phone } from "@/components/site/visuals";

const NAV = [
  { href: "#build", label: "Build" },
  { href: "#learn", label: "Learn" },
  { href: "#check", label: "Check" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 ${className}`}>{children}</div>
);

/* Spacing scale: every section opens with the same break, and a section's heading sits close to its content. */
const BREAK = "pt-24 sm:pt-32";
const HEAD_GAP = "mt-10 sm:mt-14";

/* One heading pattern for every section after the hero: left-aligned, same size, same rhythm. */
function SectionHead({
  eyebrow,
  title,
  body,
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-[760px] ${className}`}>
      {eyebrow ? <p className="mb-3 font-mono text-[13px] text-accent">{eyebrow}</p> : null}
      <h2 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-balance sm:text-[52px]">{title}</h2>
      {body ? <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-soft sm:text-[19px]">{body}</p> : null}
    </div>
  );
}

const pill = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors";
const pillDark = `${pill} bg-ink text-white hover:bg-[#262a33]`;
const pillLight = `${pill} bg-panel text-ink hover:bg-[#eceef2]`;
const pillWhite = `${pill} bg-white text-brand hover:bg-[#e9ecf8]`;

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#eceef2] bg-white/90 backdrop-blur-md">
      <Wrap className="flex h-[68px] items-center justify-between gap-6">
        <a href="#top" className="text-[22px] leading-none">
          <Wordmark />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] text-soft md:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#pricing" className={`${pillDark} h-10 px-[18px] text-[14px]`}>
            Start free
          </a>
          <details className="relative md:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full bg-panel [&::-webkit-details-marker]:hidden">
              <Menu className="size-[18px]" strokeWidth={1.75} />
              <span className="sr-only">Menu</span>
            </summary>
            <div className="absolute right-0 top-12 w-56 rounded-xl border border-line bg-white p-2 shadow-[0_16px_40px_-16px_rgba(15,17,21,0.25)]">
              {NAV.map((l) => (
                <a key={l.href} href={l.href} className="block rounded-lg px-3 py-2.5 text-[15px] hover:bg-panel">
                  {l.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </Wrap>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-14 text-center sm:pt-20">
      <Wrap>
        <div className="mx-auto max-w-[880px]">
          <a href="#pricing" className="group inline-block text-[14px] leading-[1.5] text-soft text-balance hover:text-ink">
            <span className="font-medium text-accent">Plus</span>
            <span className="ml-2">Every lesson on web, iPhone and iPad for $5 a month</span>
            <ArrowRight
              className="ml-1.5 inline size-3.5 align-[-2px] transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </a>
          <h1 className="mt-5 text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-[64px] lg:text-[80px]">
            An AI tutor that teaches any course at the board
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-[18px] leading-[1.55] text-soft text-balance sm:text-[20px]">
            Drop in a syllabus, your notes or a past paper. Edbard builds the course, then teaches every lesson out loud
            on a live whiteboard, at your pace.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#pricing" className={`${pillDark} h-[52px] px-[26px] text-[16px]`}>
              Start free
            </a>
            <a href="#learn" className={`${pillLight} h-[52px] px-[26px] text-[16px]`}>
              See a lesson
            </a>
          </div>
          <p className="mt-4 text-[14px] text-faint">Free to start · Web, iPhone and iPad</p>
        </div>

        <div className="mt-12 flex items-end justify-center gap-8 sc-scale overflow-hidden rounded-[28px] bg-brand px-4 pt-8 sm:mt-16 sm:px-10 sm:pt-12">
          <div className="min-w-0 max-w-[760px] flex-1">
            <HeroBoard />
          </div>
          <Phone
            src="/screens/player.png"
            alt="The lesson player on iPhone"
            dark
            className="hidden w-[250px] shrink-0 rounded-b-none border-b-0 lg:block"
          />
        </div>
      </Wrap>
    </section>
  );
}

const SUBJECTS = ["Data structures", "Organic chemistry", "Contract law", "Linear algebra", "Macroeconomics", "Anatomy"];

function Subjects() {
  return (
    <section className="pt-12 text-center sm:pt-16">
      <Wrap>
        <p className="text-[14px] text-faint">Built for anything you need to learn</p>
        {/* Six equal cells: no ragged last line at any width. */}
        <ul className="mt-5 grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-3 xl:grid-cols-6">
          {SUBJECTS.map((s) => (
            <li key={s} className="bg-white px-3 py-5 text-[16px] font-semibold tracking-[-0.01em] text-soft sm:py-6 sm:text-[17px]">
              {s}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

const FIGURES = [
  { n: "3 steps", t: "From your notes to a full course" },
  { n: "3 modes", t: "Study, exam and revision" },
  { n: "$0", t: "To start any course" },
];

const VALUES: { icon: LucideIcon; t: string; p: string }[] = [
  {
    icon: FileText,
    t: "Learn from your own material",
    p: "Notes, a syllabus, past papers or a link. The course follows what you actually have to know.",
  },
  {
    icon: MonitorCheck,
    t: "Taught the way a tutor would",
    p: "A calm voice explains each idea while the board draws on the exact words, so you see what you hear.",
  },
  {
    icon: CircleCheck,
    t: "Know what stuck",
    p: "Quick checks inside every lesson find the gaps while it is fresh, and a wrong answer gets an explanation.",
  },
];

function Statement() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title={
            <>
              <span className="text-mute">Edbard builds the course.</span> You do the learning.
            </>
          }
        />

        {/* Figures and reasons share one three-column grid, so every left edge lines up. */}
        <div className={`${HEAD_GAP} border-t border-line`}>
          <dl className="grid grid-cols-3 gap-x-4 py-8 sm:gap-x-10 sm:py-10">
            {FIGURES.map((f) => (
              <div key={f.n}>
                <dt className="text-[28px] font-medium leading-none tracking-[-0.04em] sm:text-[52px]">{f.n}</dt>
                <dd className="mt-3 text-[13px] leading-[1.45] text-soft sm:text-[16px]">{f.t}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-x-10 border-t border-line md:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.t}
                className="py-8 max-md:border-b max-md:border-line max-md:last:border-b-0 md:py-10 md:pb-0"
              >
                <v.icon className="size-6" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.01em] md:min-h-[27px]">{v.t}</h3>
                <p className="mt-2.5 text-[16px] leading-[1.6] text-soft">{v.p}</p>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

function Quote() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          title="Loved by people with an exam coming up"
          body="And by anyone who learns better when someone walks them through it."
        />
        <figure className={`${HEAD_GAP} grid overflow-clip rounded-[24px] bg-panel md:grid-cols-2`}>
          <div className="flex flex-col justify-between gap-10 p-7 sm:p-12 lg:p-14">
            {/* TODO(client): replace with a real student quote, name and course */}
            <blockquote className="text-[24px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[32px]">
              “[Student quote: what changed when the board started explaining it out loud.]”
            </blockquote>
            <figcaption>
              <p className="text-[16px] font-semibold">[Student name]</p>
              <p className="mt-1 text-[15px] text-faint">[Course and university]</p>
            </figcaption>
          </div>
          <div className="flex h-[340px] items-end justify-center overflow-clip bg-[#e9ecf3] pt-10 md:h-auto md:min-h-[440px]">
            <Phone
              src="/screens/courses.png"
              alt="The Edbard courses home with a lesson to resume"
              dark
              className="sc-drift [--drift:0.6] w-[240px] rounded-b-none border-b-0 sm:w-[260px]"
            />
          </div>
        </figure>
      </Wrap>
    </section>
  );
}

type Feature = { icon: LucideIcon; t: string; p?: string };

function Chapter({
  id,
  n,
  label,
  title,
  body,
  link,
  features,
  visual,
  reverse,
}: {
  id: string;
  n: string;
  label: string;
  title: string;
  body: string;
  link: { href: string; label: string };
  features: Feature[];
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div id={id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div className={reverse ? "lg:order-2" : ""}>
        <p className="font-mono text-[13px] text-accent">
          {n} · {label}
        </p>
        <h3 className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[38px]">{title}</h3>
        <p className="mt-4 text-[17px] leading-[1.6] text-soft sm:text-[18px]">{body}</p>
        <a href={link.href} className="group mt-5 inline-flex items-center gap-1.5 text-[16px] font-medium text-accent hover:text-brand">
          {link.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
        </a>
        {/* Every row is built the same way; only the rows that have a description show one. */}
        <ul className="mt-8 border-t border-line">
          {features.map((f) => (
            <li key={f.t} className="flex gap-4 border-b border-line py-4">
              <f.icon className="mt-0.5 size-5 shrink-0" strokeWidth={1.7} aria-hidden />
              <div>
                <p className="text-[16px] font-medium">{f.t}</p>
                {f.p ? <p className="mt-1 text-[15px] leading-[1.55] text-soft">{f.p}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className={reverse ? "lg:order-1" : ""}>{visual}</div>
    </div>
  );
}

/* Every chapter visual sits in a panel of the same height, so the rows line up. */
const PANEL = "h-[400px] rounded-[28px] bg-panel sm:h-[520px]";

function PhonePanel({ children }: { children: React.ReactNode }) {
  return <div className={`${PANEL} flex items-start justify-center gap-6 overflow-clip px-6 pt-10 sm:pt-12`}>{children}</div>;
}

function Chapters() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead
          eyebrow="How it works"
          title="A whole course, built and taught for you"
          body="You bring what you need to learn. Edbard turns it into lessons in order, teaches each one at the board, and checks it stuck."
        />
        <div className={`${HEAD_GAP} flex flex-col gap-20 sm:gap-28`}>
      <Chapter
        id="build"
        n="01"
        label="Build"
        title="Turn any material into a course"
        body="Edbard finds sources, keeps the useful ones, plans every lesson and records a narrated board for each."
        link={{ href: "#pricing", label: "Build a course" }}
        features={[
          { icon: Upload, t: "Upload anything", p: "Notes, a syllabus or past papers as files, a link to a page, or photos of printed pages." },
          { icon: Search, t: "Fills the gaps from the web" },
          { icon: ListOrdered, t: "A plan for every lesson, in order" },
          { icon: Bell, t: "Tells you when the first lesson is ready" },
        ]}
        visual={
          <PhonePanel>
            <Phone src="/screens/material.png" alt="The add material screen with upload, link and scan options" dark className="sc-drift [--drift:0.5] w-[220px] shrink-0 sm:w-[240px]" />
            <Phone
              src="/screens/building.png"
              alt="A course being built: finding sources, reading and choosing, planning lessons"
              dark
              className="sc-drift [--drift:1.5] mt-16 hidden w-[240px] shrink-0 sm:block"
            />
          </PhonePanel>
        }
      />

      <Chapter
        id="learn"
        n="02"
        label="Learn"
        title="A tutor that talks you through it"
        body="The voice explains, the board draws on the exact words. Go at the pace that suits you."
        link={{ href: "#pricing", label: "Start a lesson" }}
        features={[
          { icon: AudioLines, t: "Voice and board in step", p: "Each idea is drawn the moment it is said, so you see what you hear." },
          { icon: RotateCcw, t: "Pause, rewind or change the speed" },
          { icon: TextQuote, t: "An outline and full transcript beside the board" },
          { icon: MessageCircle, t: "Explain it another way, any time" },
        ]}
        visual={
          <div className="flex items-center overflow-clip rounded-[28px] bg-panel p-4 sm:px-6 sm:py-10 lg:h-[520px]">
            <div className="sc-drift w-full [--drift:0.4]">
              <StackLesson />
            </div>
          </div>
        }
        reverse
      />

      <Chapter
        id="check"
        n="03"
        label="Check"
        title="Taught for your goal, checked as you go"
        body="Pick what you are doing and how deep to go: quick, standard or detailed. Each choice changes how every lesson runs."
        link={{ href: "#faq", label: "Read the FAQ" }}
        features={[
          {
            icon: CircleCheck,
            t: "Quick checks between scenes",
            p: "Short questions while the lesson is fresh. A wrong answer gets an explanation, not just a red mark.",
          },
          { icon: BookOpen, t: "Study mode builds from the foundations" },
          { icon: ClipboardList, t: "Exam mode teaches what is assessed" },
          { icon: RotateCw, t: "Revision mode repairs only the gaps" },
        ]}
        visual={
          <PhonePanel>
            <Phone src="/screens/check.png" alt="A quick check inside a lesson on iPhone" dark className="sc-drift [--drift:0.8] w-[230px] shrink-0 sm:w-[250px]" />
          </PhonePanel>
        }
      />
        </div>
      </Wrap>
    </section>
  );
}

const PLANS = [
  {
    name: "Free",
    price: "$0",
    per: "",
    note: "Try Edbard on real courses",
    cta: "Start free",
    tone: "white",
    points: ["The first half of every course", "Narrated board lessons", "Quick checks"],
  },
  {
    name: "Plus",
    price: "$5",
    per: "/ month",
    note: "Every lesson, on every device",
    cta: "Get Plus",
    tone: "brand",
    points: ["Every lesson of every course", "Web, iPhone and iPad", "Explain it another way"],
  },
  {
    name: "Pro",
    price: "$15",
    per: "/ month",
    note: "Build your own courses",
    cta: "Get Pro",
    tone: "white",
    points: ["Everything in Plus", "1,000 credits a month to build courses", "Top-up packs when you need more"],
  },
] as const;

function Pricing() {
  return (
    <section id="pricing" className="mt-24 bg-panel py-16 sm:mt-32 sm:py-24">
      <Wrap>
        <SectionHead title="Free to start" body="Begin a course for nothing. Upgrade when you want the rest of it." />
        <div className={`${HEAD_GAP} grid gap-4 md:grid-cols-3 md:gap-5`}>
          {PLANS.map((p, i) => {
            const brand = p.tone === "brand";
            return (
              <div
                key={p.name}
                style={{ "--rise": `${48 + i * 36}px` } as React.CSSProperties}
                className={`sc-rise flex flex-col rounded-[22px] p-7 sm:p-8 ${brand ? "bg-brand text-white" : "bg-white"}`}
              >
                <p className="text-[18px] font-semibold">{p.name}</p>
                <p className={`mt-1 text-[15px] ${brand ? "text-white/75" : "text-faint"}`}>{p.note}</p>
                <p className="mt-7 flex items-baseline gap-1.5">
                  <span className="text-[52px] font-semibold leading-none tracking-[-0.04em]">{p.price}</span>
                  {p.per ? <span className={`text-[15px] ${brand ? "text-white/75" : "text-faint"}`}>{p.per}</span> : null}
                </p>
                {/* TODO(client): point these at the sign-up URL */}
                <a
                  href="#top"
                  className={`mt-7 h-12 text-[15px] ${brand ? pillWhite : p.name === "Pro" ? pillDark : pillLight}`}
                >
                  {p.cta}
                </a>
                <ul
                  className={`mt-7 flex flex-col gap-3.5 border-t pt-6 text-[15px] ${brand ? "border-white/20" : "border-[#eceef2]"}`}
                >
                  {p.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}

const box = "grid size-[52px] place-items-center rounded-[10px] font-semibold";

const EXAMPLES: { t: string; meta: string; art: React.ReactNode }[] = [
  {
    t: "Data structures, from arrays to graphs",
    meta: "Study mode",
    art: (
      <div className="flex gap-2" aria-hidden>
        <span className={`${box} border-[1.5px] border-accent bg-accent-wash text-accent`}>A</span>
        <span className={`${box} border border-line bg-white`}>B</span>
        <span className={`${box} border border-line bg-white`}>C</span>
        <span className={`${box} bg-accent text-white`}>D</span>
      </div>
    ),
  },
  {
    t: "Organic chemistry for the final paper",
    meta: "Exam mode",
    art: (
      <span className="font-mono text-[22px]" aria-hidden>
        CH<sub>3</sub>–CH<sub>2</sub>–<span className="text-accent">OH</span>
      </span>
    ),
  },
  {
    t: "Linear algebra, revised in a weekend",
    meta: "Revision mode",
    art: (
      <span className="font-mono text-[22px]" aria-hidden>
        A<span className="text-accent">x</span> = <span className="text-accent">λx</span>
      </span>
    ),
  },
];

function Examples() {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHead title="Start a course today" />
          <a href="#build" className="group inline-flex items-center gap-1.5 text-[16px] font-medium text-accent hover:text-brand">
            Build your own
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </a>
        </div>
        <div className={`${HEAD_GAP} grid gap-8 md:grid-cols-3 md:gap-5`}>
          {EXAMPLES.map((e, i) => (
            // TODO(client): link each card to its course
            <a key={e.t} href="#pricing" style={{ "--rise": `${40 + i * 28}px` } as React.CSSProperties} className="sc-rise group block">
              <div className="grid h-[180px] place-items-center rounded-[20px] bg-panel transition-colors group-hover:bg-[#eef0f3] sm:h-[220px]">
                {e.art}
              </div>
              <p className="mt-5 text-[19px] font-semibold tracking-[-0.01em] group-hover:text-accent">{e.t}</p>
              <p className="mt-1.5 text-[15px] text-faint">{e.meta}</p>
            </a>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

const FAQ = [
  {
    q: "What can I upload?",
    a: "Syllabi, lecture notes and past papers as files, a link to a page, or photos of printed pages. Edbard can also search the web to fill gaps in what you give it.",
  },
  { q: "Which devices does it work on?", a: "Edbard runs on the web and has apps for iPhone and iPad." },
  {
    q: "What do I get for free?",
    a: "The first half of every course, with narrated board lessons and quick checks. Plus opens every lesson.",
  },
  {
    q: "What are credits?",
    a: "Pro includes 1,000 credits a month for building your own courses. If you need more, you can buy a top-up pack.",
  },
  {
    q: "Can I change the speed?",
    a: "Yes. Change the playback speed, pause or rewind at any point, and the board follows the voice.",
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
        <SectionHead title="Questions, answered" className="lg:sticky lg:top-24 lg:self-start" />
        <dl className="border-t border-line">
          {FAQ.map((f) => (
            <div key={f.q} className="border-b border-line py-5 sm:py-6">
              <dt className="text-[18px] font-semibold">{f.q}</dt>
              <dd className="mt-2 text-[16px] leading-[1.6] text-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Wrap>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      h: "Product",
      links: [
        { href: "#build", label: "Build a course" },
        { href: "#learn", label: "The lesson player" },
        { href: "#check", label: "Quick checks" },
        { href: "#pricing", label: "Pricing" },
      ],
    },
    {
      h: "Learn",
      links: [
        { href: "#check", label: "Study mode" },
        { href: "#check", label: "Exam mode" },
        { href: "#check", label: "Revision mode" },
        { href: "#faq", label: "FAQ" },
      ],
    },
  ];
  return (
    <footer>
      <Wrap>
        <div className="sc-scale rounded-[28px] bg-brand px-6 py-14 text-center text-white sm:px-12 sm:py-24">
          <h2 className="mx-auto max-w-[720px] text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[60px]">
            Start with the topic you are stuck on
          </h2>
          <p className="mt-[18px] text-[18px] text-white/75">Free to start on web, iPhone and iPad.</p>
          <a href="#pricing" className={`${pillWhite} mt-9 h-[52px] px-7 text-[16px]`}>
            Start free
          </a>
        </div>
      </Wrap>
      <Wrap className="grid grid-cols-2 gap-10 pb-8 pt-14 sm:grid-cols-[2fr_1fr_1fr] sm:pt-[72px]">
        <div className="col-span-2 sm:col-span-1">
          <span className="text-[22px]">
            <Wordmark />
          </span>
          <p className="mt-3.5 max-w-[260px] text-[15px] leading-[1.55] text-soft">
            A tutor at the board, for anything you need to learn.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <p className="text-[14px] text-faint">{c.h}</p>
            <ul className="mt-4 flex flex-col gap-3 text-[15px]">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Wrap>
      <Wrap className="border-t border-[#eceef2] py-6 text-[14px] text-faint">© 2026 Edbard</Wrap>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Subjects />
        <Statement />
        <Chapters />
        <Quote />
        <Examples />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
