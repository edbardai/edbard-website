import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, AudioLines, BookOpen, CircleCheck, ListOrdered, MessageCircle, Search, type LucideIcon } from "lucide-react";
import { APP_URL, Wrap, pillDark, pillLight } from "@/components/site/chrome";
import { CourseCard, CourseCover, CourseFacts, SampleCourseCard } from "@/components/site/course-card";
import { BREAK, HEAD_GAP, SectionHead, TextLink } from "@/components/site/ui";
import { courseKind, displayTitle, getCourses, getFeaturedCourses, type Facet, type PublicCourse } from "@/lib/courses-api";

/* Static on purpose: filtered and paginated views (?q, ?subject, ?level, ?page) all canonicalize to /courses. */
export const metadata: Metadata = pageMeta({
  title: "Courses",
  description: "Explore courses on Edbard, each taught out loud by your AI tutor on a live whiteboard. Start any course free.",
  path: "/courses",
});

const PER_PAGE = 24;
const KEYS = ["q", "subject", "level", "page"] as const;
type Params = Partial<Record<(typeof KEYS)[number], string>>;

/** A link to this page with some parameters changed. Changing anything but the page goes back to page 1. */
function hrefWith(p: Params, patch: Params) {
  const next: Params = { ...p, ...patch };
  if (!("page" in patch)) delete next.page;
  const qs = new URLSearchParams();
  for (const k of KEYS) if (next[k]) qs.set(k, next[k]!);
  const s = qs.toString();
  return s ? `/courses?${s}` : "/courses";
}

export default function CoursesPage({ searchParams }: PageProps<"/courses">) {
  return (
    <main className="pb-24 sm:pb-32">
      <Suspense fallback={<Hero p={{}} />}>
        <Showcase searchParams={searchParams} />
      </Suspense>
      <Included />
      <BuildYourOwn />
    </main>
  );
}

async function Showcase({ searchParams }: { searchParams: PageProps<"/courses">["searchParams"] }) {
  const raw = await searchParams;
  const p: Params = {};
  for (const k of KEYS) {
    const v = raw[k];
    if (typeof v === "string" && v.trim()) p[k] = v.trim().slice(0, 120);
  }
  const page = Math.max(1, Number.parseInt(p.page ?? "1", 10) || 1);
  const browsing = Boolean(p.q || p.subject || p.level) || page > 1;

  const [data, featured] = await Promise.all([
    getCourses({ q: p.q, subject: p.subject, level: p.level, sort: p.q ? "relevance" : "newest", offset: (page - 1) * PER_PAGE, limit: PER_PAGE }),
    browsing ? Promise.resolve(null) : getFeaturedCourses(1),
  ]);
  const spotlight = featured?.[0] ?? null;

  return (
    <>
      <Hero p={p} total={browsing ? undefined : data?.total} />
      {!data ? (
        <Section>
          <Notice
            title="Courses could not load"
            body="We could not reach the course catalog just now. Please try again in a moment."
            actions={
              <Link href={hrefWith(p, {})} className={`${pillDark} h-11 px-5 text-[15px]`}>
                Try again
              </Link>
            }
          />
        </Section>
      ) : browsing ? (
        <Results p={p} items={data.items} total={data.total} page={page} hasMore={data.hasMore} />
      ) : data.total === 0 ? (
        <ComingSoon />
      ) : (
        <>
          {spotlight ? <Spotlight c={spotlight} /> : null}
          <Browse p={p} facets={data.facets.subjects.length > 1 ? data.facets.subjects : data.facets.levels} kind={data.facets.subjects.length > 1 ? "subject" : "level"} />
          <AllCourses items={data.items.filter((c) => c.id !== spotlight?.id)} total={data.total} hasMore={data.hasMore} />
        </>
      )}
    </>
  );
}

/* ---- Hero ---- */

function Hero({ p, total }: { p: Params; total?: number }) {
  return (
    <section className="pt-14 text-center sm:pt-20">
      <Wrap>
        <div className="mx-auto max-w-[860px]">
          <h1 className="text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-[64px]">
            Courses taught by your AI tutor
          </h1>
          <p className="mx-auto mt-5 max-w-[620px] text-[18px] leading-[1.55] text-soft text-balance sm:text-[20px]">
            Every course is explained out loud on a live whiteboard, lesson by lesson, with quick checks along the way. Start any
            course free.
          </p>
          <form
            action="/courses"
            role="search"
            className="mx-auto mt-9 flex max-w-[640px] items-center gap-2 rounded-full border border-line bg-white p-1.5 text-left shadow-[0_1px_2px_rgba(15,17,21,0.04),0_16px_40px_-24px_rgba(15,17,21,0.3)] focus-within:border-accent"
          >
            <Search className="ml-3.5 size-5 shrink-0 text-faint" strokeWidth={1.75} aria-hidden />
            <label htmlFor="course-search" className="sr-only">
              Search courses
            </label>
            <input
              id="course-search"
              name="q"
              defaultValue={p.q}
              placeholder="Search a subject, topic or exam"
              className="h-11 min-w-0 flex-1 bg-transparent px-1 text-[16px] outline-none placeholder:text-faint"
            />
            {p.subject ? <input type="hidden" name="subject" value={p.subject} /> : null}
            {p.level ? <input type="hidden" name="level" value={p.level} /> : null}
            <button className={`${pillDark} h-11 shrink-0 px-6 text-[15px]`}>Search</button>
          </form>
          {total ? (
            <p className="mt-5 text-[14px] text-faint">
              {total} {total === 1 ? "course" : "courses"} ready to start · New courses added regularly
            </p>
          ) : null}
        </div>
      </Wrap>
    </section>
  );
}

/* ---- Featured course: one large card ---- */

function Spotlight({ c }: { c: PublicCourse }) {
  const kind = courseKind(c);
  const name = displayTitle(c);
  return (
    <section className="pt-16 sm:pt-20">
      <Wrap>
        <SectionHead title="Featured course" />
        <div className="mt-8 grid items-center gap-8 overflow-hidden rounded-[28px] bg-panel p-4 sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 lg:p-8">
          <Link href={`/courses/${c.id}`} className="group relative block" aria-label={`View ${name}`}>
            <CourseCover c={c} className="rounded-[20px] shadow-[0_24px_48px_-28px_rgba(15,17,21,0.35)]" />
          </Link>
          <div className="px-2 pb-4 sm:px-2 lg:pb-0">
            <h3 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-balance sm:text-[42px]">{name}</h3>
            {c.coverSubtitle ? <p className="mt-3 text-[18px] leading-[1.55] text-soft">{c.coverSubtitle}</p> : null}
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-[15px]">
              {name !== c.title ? (
                <div className="col-span-2">
                  <dt className="text-[13px] text-faint">Course</dt>
                  <dd className="mt-0.5 font-medium">{c.title}</dd>
                </div>
              ) : null}
              {kind ? (
                <div className="col-span-2">
                  <dt className="text-[13px] text-faint">For</dt>
                  <dd className="mt-0.5 font-medium">{kind}</dd>
                </div>
              ) : null}
            </dl>
            <CourseFacts c={c} className="mt-4 text-[15px]" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={APP_URL} className={`${pillDark} h-12 px-6 text-[15px]`}>
                Start free
              </a>
              <Link href={`/courses/${c.id}`} className={`${pill("bg-white text-ink hover:bg-[#eceef2]")} h-12 px-6 text-[15px]`}>
                See the lessons
              </Link>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

const pill = (tone: string) => `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${tone}`;

/* ---- Browse by subject (or by level while subjects are not set) ---- */

function Browse({ p, facets, kind }: { p: Params; facets: Facet[]; kind: "subject" | "level" }) {
  if (facets.length < 2) return null;
  return (
    <Section>
      <SectionHead title={kind === "subject" ? "Browse by subject" : "Browse by level"} />
      <ul className={`${HEAD_GAP} grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line lg:grid-cols-4`}>
        {facets.map((f) => (
          <li key={f.id} className="bg-white">
            <Link href={hrefWith(p, { [kind]: f.id })} className="group flex h-full items-center justify-between gap-3 p-4 hover:bg-[#fafbfc] sm:p-6">
              <span>
                <span className="block text-[15px] font-semibold group-hover:text-accent sm:text-[17px]">{f.label}</span>
                <span className="mt-0.5 block text-[14px] text-faint">
                  {f.count} {f.count === 1 ? "course" : "courses"}
                </span>
              </span>
              <ArrowRight className="hidden size-4 text-mute transition-transform sm:block group-hover:translate-x-0.5 group-hover:text-accent" strokeWidth={2} />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---- Every other course ---- */

const grid = "grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

function AllCourses({ items, total, hasMore }: { items: PublicCourse[]; total: number; hasMore: boolean }) {
  if (items.length === 0) return null;
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <SectionHead title="All courses" body={`${total} ${total === 1 ? "course" : "courses"}, newest first.`} />
        {hasMore ? <TextLink href="/courses?page=2">More courses</TextLink> : null}
      </div>
      <ul className={`${HEAD_GAP} ${grid}`}>
        {items.map((c) => (
          <li key={c.id}>
            <CourseCard c={c} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---- Search and filter results ---- */

function Results({ p, items, total, page, hasMore }: { p: Params; items: PublicCourse[]; total: number; page: number; hasMore: boolean }) {
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const what = p.q ? `for “${p.q}”` : "";
  return (
    <section className="pt-14 sm:pt-16">
      <Wrap>
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] sm:text-[28px]">
            {total} {total === 1 ? "course" : "courses"} {what}
          </h2>
          <Link href="/courses" className="text-[15px] font-medium text-accent hover:text-brand">
            Show all courses
          </Link>
        </div>
        {items.length === 0 ? (
          <Notice
            className="mt-10"
            title="No courses match yet"
            body="Try a different word, or build this course yourself from a topic or your own notes."
            actions={
              <>
                <Link href="/courses" className={`${pillDark} h-11 px-5 text-[15px]`}>
                  Show all courses
                </Link>
                <Link href="/how-it-works" className={`${pillLight} h-11 px-5 text-[15px]`}>
                  Build your own
                </Link>
              </>
            }
          />
        ) : (
          <ul className={`mt-10 ${grid}`}>
            {items.map((c) => (
              <li key={c.id}>
                <CourseCard c={c} />
              </li>
            ))}
          </ul>
        )}
        {pages > 1 ? (
          <nav aria-label="Pages" className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6 text-[15px]">
            {page > 1 ? (
              <Link href={hrefWith(p, { page: String(page - 1) })} className="inline-flex items-center gap-1.5 font-medium hover:text-accent">
                <ArrowLeft className="size-4" strokeWidth={2} />
                Previous
              </Link>
            ) : (
              <span />
            )}
            <span className="text-faint">
              Page {page} of {pages}
            </span>
            {hasMore ? (
              <Link href={hrefWith(p, { page: String(page + 1) })} className="inline-flex items-center gap-1.5 font-medium hover:text-accent">
                Next
                <ArrowRight className="size-4" strokeWidth={2} />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        ) : null}
      </Wrap>
    </section>
  );
}

/* ---- An empty catalog: show what is coming instead of a blank page ---- */

const PREVIEW = [
  { thumb: "Data structures", sub: "From arrays and stacks to trees and graphs.", subject: "Computer science · Learn it", t: "Data structures, from arrays to graphs" },
  { thumb: "Organic chemistry", sub: "Reaction mechanisms for the final paper.", subject: "Chemistry · Exam focus", t: "Organic chemistry for the final paper" },
  { thumb: "Linear algebra", sub: "Vectors, matrices and eigenvalues, revised.", subject: "Mathematics · Revision", t: "Linear algebra, revised in a weekend" },
];

function ComingSoon() {
  return (
    <Section>
      <SectionHead title="New courses are on the way" body="The first ready-made courses are being recorded. Here is the kind of course you will find." />
      <ul className={`${HEAD_GAP} ${grid}`}>
        {PREVIEW.map((c) => (
          <li key={c.t}>
            <SampleCourseCard thumbTitle={c.thumb} thumbSubtitle={c.sub} subject={c.subject} title={c.t} href="/how-it-works" />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---- What every course comes with ---- */

const INCLUDED: { icon: LucideIcon; t: string; p: string }[] = [
  { icon: AudioLines, t: "Taught out loud", p: "Your AI tutor explains each idea while the whiteboard draws it." },
  { icon: CircleCheck, t: "Quick checks", p: "Short questions find the gaps, and every wrong answer is explained." },
  { icon: ListOrdered, t: "Outline and transcript", p: "See where you are and read back any line of the lesson." },
  { icon: MessageCircle, t: "Explain it another way", p: "Stuck on a step? Hear it taught again, differently." },
];

function Included() {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title="Every course comes with" />
        <ul className={`${HEAD_GAP} grid gap-8 sm:grid-cols-2 lg:grid-cols-4`}>
          {INCLUDED.map((x) => (
            <li key={x.t}>
              <span className="grid size-11 place-items-center rounded-xl bg-accent-wash text-accent">
                <x.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">{x.t}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-soft">{x.p}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

function BuildYourOwn() {
  return (
    <section className="pt-20 sm:pt-28">
      <Wrap>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-line p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-[26px] font-semibold tracking-[-0.03em] sm:text-[32px]">Can’t find your course?</h2>
            <p className="mt-2 max-w-[560px] text-[17px] leading-[1.6] text-soft">
              Build one from a topic, your syllabus, notes or past papers, and your AI tutor will teach it to you.
            </p>
          </div>
          <TextLink href="/how-it-works">See how it works</TextLink>
        </div>
      </Wrap>
    </section>
  );
}

/* ---- Small pieces ---- */

function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="pt-20 sm:pt-24">
      <Wrap>{children}</Wrap>
    </section>
  );
}

function Notice({ title, body, actions, className = "" }: { title: string; body: string; actions?: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-center rounded-[24px] bg-panel px-6 py-16 text-center sm:py-20 ${className}`}>
      <span className="grid size-14 place-items-center rounded-2xl bg-white text-accent">
        <BookOpen className="size-6" strokeWidth={1.75} aria-hidden />
      </span>
      <h2 className="mt-6 text-[24px] font-semibold tracking-[-0.02em] sm:text-[28px]">{title}</h2>
      <p className="mt-2 max-w-[460px] text-[16px] leading-[1.6] text-soft text-balance">{body}</p>
      {actions ? <div className="mt-7 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
    </div>
  );
}
