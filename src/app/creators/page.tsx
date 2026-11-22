import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, BookOpen, Search, Sparkles, Users } from "lucide-react";
import { CREATOR_STUDIO_URL, Wrap, pillDark, pillGhost, pillLight, pillWhite } from "@/components/site/chrome";
import { ChannelCard } from "@/components/creators/ChannelCard";
import { type PublicChannelSummary } from "@/lib/creators-api";
import { getPublicChannels } from "@/lib/creators-server";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Creators of Edbard",
  description:
    "Discover verified educators and subject experts teaching interactive whiteboard courses and standalone lectures on Edbard.",
  path: "/creators",
});

const PER_PAGE = 24;
const KEYS = ["q", "subject", "page"] as const;
type Params = Partial<Record<(typeof KEYS)[number], string>>;

const DEFAULT_SUBJECTS = [
  "Mathematics",
  "Physics",
  "Computer Science",
  "Chemistry",
  "Biology",
  "Economics",
  "History",
  "Languages",
];

function hrefWith(p: Params, patch: Params): string {
  const next: Params = { ...p, ...patch };
  if (!("page" in patch)) delete next.page;
  const qs = new URLSearchParams();
  for (const k of KEYS) if (next[k]) qs.set(k, next[k]!);
  const s = qs.toString();
  return s ? `/creators?${s}` : "/creators";
}

export default function CreatorsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="pb-24 sm:pb-32">
      <Suspense fallback={<Hero p={{}} subjects={DEFAULT_SUBJECTS} />}>
        <DirectoryBody searchParams={searchParams} />
      </Suspense>
      <CreatorStudioBanner />
    </main>
  );
}

async function DirectoryBody({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const p: Params = {};
  for (const k of KEYS) {
    const v = raw[k];
    if (typeof v === "string" && v.trim()) p[k] = v.trim().slice(0, 120);
  }
  const page = Math.max(1, Number.parseInt(p.page ?? "1", 10) || 1);
  const filtering = Boolean(p.q || p.subject) || page > 1;

  const data = await getPublicChannels({
    q: p.q,
    subject: p.subject,
    limit: PER_PAGE,
    offset: (page - 1) * PER_PAGE,
  });

  const discoveredSubjects = Array.from(
    new Set((data?.channels ?? []).flatMap((ch) => ch.subjects).filter(Boolean)),
  );
  const subjectChips = discoveredSubjects.length >= 3 ? discoveredSubjects.slice(0, 10) : DEFAULT_SUBJECTS;

  return (
    <>
      <Hero p={p} subjects={subjectChips} total={filtering ? undefined : data?.total} />
      <section className="pt-14 sm:pt-16">
        <Wrap>
          {!data ? (
            <Notice
              title="Creators directory could not load"
              body="We could not reach the creators catalog just now. Please try again in a moment."
              actions={
                <Link href={hrefWith(p, {})} className={`${pillDark} h-11 px-5 text-[15px]`}>
                  Try again
                </Link>
              }
            />
          ) : data.channels.length === 0 ? (
            filtering ? (
              <Notice
                title="No creators match your filter yet"
                body="Try a broader subject or search term, or browse every verified teaching channel."
                actions={
                  <>
                    <Link href="/creators" className={`${pillDark} h-11 px-5 text-[15px]`}>
                      Show all creators
                    </Link>
                    <a
                      href={CREATOR_STUDIO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${pillLight} h-11 px-5 text-[15px]`}
                    >
                      Start a teaching channel
                    </a>
                  </>
                }
              />
            ) : (
              <Notice
                title="Be among the first Creators of Edbard"
                body="Verified educators are launching their interactive whiteboard channels now. Create your teaching channel in minutes with zero coding."
                actions={
                  <a
                    href={CREATOR_STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${pillDark} h-11 px-6 text-[15px]`}
                  >
                    Launch Creator Studio
                  </a>
                }
              />
            )
          ) : (
            <ChannelResults p={p} channels={data.channels} total={data.total} page={page} filtering={filtering} />
          )}
        </Wrap>
      </section>
    </>
  );
}

function Hero({ p, subjects, total }: { p: Params; subjects: string[]; total?: number }) {
  return (
    <section className="pt-14 text-center sm:pt-20">
      <Wrap>
        <div className="mx-auto max-w-[860px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-3.5 py-1 text-[13px] font-semibold text-accent">
            <BadgeCheck className="size-4" strokeWidth={2.2} aria-hidden />
            Creators of Edbard
          </span>
          <h1 className="mt-5 text-[42px] font-semibold leading-[1.03] tracking-[-0.045em] text-balance sm:text-[62px]">
            Learn from verified educators at the board
          </h1>
          <p className="mx-auto mt-5 max-w-[630px] text-[18px] leading-[1.55] text-soft text-balance sm:text-[20px]">
            Follow subject experts, teachers, and academies publishing structured courses and standalone interactive board lectures.
          </p>

          {/* Search bar */}
          <form
            action="/creators"
            role="search"
            className="mx-auto mt-9 flex max-w-[640px] items-center gap-2 rounded-full border border-line bg-white p-1.5 text-left shadow-[0_1px_2px_rgba(15,17,21,0.04),0_16px_40px_-24px_rgba(15,17,21,0.3)] focus-within:border-accent"
          >
            <Search className="ml-3.5 size-5 shrink-0 text-faint" strokeWidth={1.75} aria-hidden />
            <label htmlFor="creator-search" className="sr-only">
              Search creators
            </label>
            <input
              id="creator-search"
              name="q"
              defaultValue={p.q}
              placeholder="Search by creator name, @handle, or subject"
              className="h-11 min-w-0 flex-1 bg-transparent px-1 text-[16px] outline-none placeholder:text-faint"
            />
            {p.subject ? <input type="hidden" name="subject" value={p.subject} /> : null}
            <button className={`${pillDark} h-11 shrink-0 px-6 text-[15px]`}>Search</button>
          </form>

          {/* Subject Filter Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Link
              href={hrefWith(p, { subject: undefined })}
              className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                !p.subject
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-soft hover:border-[#cfd3dc] hover:text-ink"
              }`}
            >
              All subjects
            </Link>
            {subjects.map((subject) => {
              const active = p.subject?.toLowerCase() === subject.toLowerCase();
              return (
                <Link
                  key={subject}
                  href={hrefWith(p, { subject: active ? undefined : subject })}
                  className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                    active
                      ? "bg-accent text-white"
                      : "border border-line bg-white text-soft hover:border-[#cfd3dc] hover:text-ink"
                  }`}
                >
                  {subject}
                </Link>
              );
            })}
          </div>

          {typeof total === "number" && total > 0 ? (
            <p className="mt-5 text-[14px] text-faint">
              {total} {total === 1 ? "creator channel" : "creator channels"} · Verified interactive courses &amp; lectures
            </p>
          ) : null}
        </div>
      </Wrap>
    </section>
  );
}

function ChannelResults({
  p,
  channels,
  total,
  page,
  filtering,
}: {
  p: Params;
  channels: PublicChannelSummary[];
  total: number;
  page: number;
  filtering: boolean;
}) {
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const hasMore = page * PER_PAGE < total;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">
          {filtering
            ? `${total} ${total === 1 ? "creator" : "creators"}${p.q ? ` for “${p.q}”` : ""}${p.subject ? ` in ${p.subject}` : ""}`
            : "Featured & active channels"}
        </h2>
        {filtering ? (
          <Link href="/creators" className="text-[14px] font-medium text-accent hover:text-brand">
            Clear filters
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[14px] text-faint">
            <Users className="size-4" strokeWidth={1.75} aria-hidden />
            Sorted by subscribers
          </span>
        )}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((channel) => (
          <li key={channel.id}>
            <ChannelCard channel={channel} />
          </li>
        ))}
      </ul>

      {pages > 1 ? (
        <nav
          aria-label="Creator directory pages"
          className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6 text-[15px]"
        >
          {page > 1 ? (
            <Link
              href={hrefWith(p, { page: String(page - 1) })}
              className="inline-flex items-center gap-1.5 font-medium hover:text-accent"
            >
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
            <Link
              href={hrefWith(p, { page: String(page + 1) })}
              className="inline-flex items-center gap-1.5 font-medium hover:text-accent"
            >
              Next
              <ArrowRight className="size-4" strokeWidth={2} />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
    </div>
  );
}

function CreatorStudioBanner() {
  return (
    <section className="pt-20 sm:pt-28">
      <Wrap>
        <div className="relative overflow-hidden rounded-[28px] bg-brand px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[660px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white">
                <Sparkles className="size-3.5 text-sky-200" aria-hidden />
                Zero-Code Creator Studio
              </span>
              <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-balance sm:text-[42px]">
                Start Your Teaching Channel on Creators of Edbard
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-white/80">
                Claim your <span className="font-mono text-white">@handle</span>, structure courses visually without writing code, attach your own diagrams, and publish narrated interactive board lectures to learners worldwide.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CREATOR_STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pillWhite} h-12 px-6 text-[15px]`}
              >
                Open Creator Studio
                <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
              </a>
              <Link href="/courses" className={`${pillGhost} h-12 px-6 text-[15px]`}>
                Browse courses
              </Link>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

function Notice({ title, body, actions }: { title: string; body: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-[24px] bg-panel px-6 py-16 text-center sm:py-20">
      <span className="grid size-14 place-items-center rounded-2xl bg-white text-accent">
        <BookOpen className="size-6" strokeWidth={1.75} aria-hidden />
      </span>
      <h2 className="mt-6 text-[24px] font-semibold tracking-[-0.02em] sm:text-[28px]">{title}</h2>
      <p className="mt-2 max-w-[480px] text-[16px] leading-[1.6] text-soft text-balance">{body}</p>
      {actions ? <div className="mt-7 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
    </div>
  );
}
