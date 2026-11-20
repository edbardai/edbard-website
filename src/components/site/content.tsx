import Link from "next/link";
import { ArrowRight, Check, Minus, type LucideIcon } from "lucide-react";
import { APP_URL, Wrap, pillDark, pillLight } from "@/components/site/chrome";
import { BREAK, HEAD_GAP, SectionHead, TextLink } from "@/components/site/ui";
import { JsonLd, SITE_URL, absoluteUrl, breadcrumbs } from "@/lib/seo";

/* Building blocks for the long-form content pages (/ai-tutor, /exam-preparation, /learn-from-your-notes). */

/** Page-level structured data: the page itself plus its breadcrumb trail. */
export function PageLd({ name, description, path }: { name: string; description: string; path: string }) {
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name,
          description,
          url: absoluteUrl(path),
          isPartOf: { "@id": `${SITE_URL}/#website` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en",
        },
        breadcrumbs([
          { name: "Home", path: "/" },
          { name, path },
        ]),
      ]}
    />
  );
}

/** A heading on the left and running text on the right. The paragraphs are plain text, so they read well to search engines. */
export function Prose({ title, paragraphs, link }: { title: string; paragraphs: string[]; link?: { href: string; label: string } }) {
  return (
    <section className={BREAK}>
      <Wrap className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHead title={title} className="lg:sticky lg:top-24 lg:self-start" />
        <div className="flex max-w-[680px] flex-col gap-5 text-[17px] leading-[1.7] text-soft sm:text-[18px]">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
          {link ? <TextLink href={link.href}>{link.label}</TextLink> : null}
        </div>
      </Wrap>
    </section>
  );
}

export type Cell = { icon: LucideIcon; t: string; p: string };

/** Equal icon cells in a ruled grid, the same pattern as the home page goals. */
export function CellGrid({ title, body, cells, cols = 3 }: { title: string; body?: string; cells: Cell[]; cols?: 2 | 3 }) {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title={title} body={body} />
        <ul
          className={`${HEAD_GAP} grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 ${
            cols === 3 ? "lg:grid-cols-3" : ""
          }`}
        >
          {cells.map((c) => (
            <li key={c.t} className="flex gap-4 bg-white p-6 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent">
                <c.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="min-w-0">
                <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{c.t}</h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-soft">{c.p}</p>
              </span>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/** Numbered steps, one row each. */
export function StepList({ title, body, steps }: { title: string; body?: string; steps: { t: string; p: string }[] }) {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title={title} body={body} />
        <ol className={`${HEAD_GAP} border-t border-line`}>
          {steps.map((s, i) => (
            <li key={s.t} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[72px_minmax(0,3fr)_minmax(0,4fr)] sm:gap-8 sm:py-8">
              <span className="font-mono text-[15px] text-faint">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[20px] font-semibold tracking-[-0.015em]">{s.t}</h3>
              <p className="text-[16px] leading-[1.65] text-soft">{s.p}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/** Two-column comparison. A cell is true (yes), false (no) or a short text. */
export function CompareTable({
  title,
  body,
  heads,
  rows,
}: {
  title: string;
  body?: string;
  heads: [string, string];
  rows: { t: string; a: boolean | string; b: boolean | string }[];
}) {
  const mark = (v: boolean | string) =>
    v === true ? (
      <Check className="size-5 text-green" strokeWidth={2.5} aria-label="Yes" />
    ) : v === false ? (
      <Minus className="size-5 text-mute" strokeWidth={2} aria-label="No" />
    ) : (
      <span className="text-[15px] text-soft">{v}</span>
    );
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title={title} body={body} />
        <div className={`${HEAD_GAP} overflow-x-auto rounded-[22px] border border-line`}>
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="bg-panel text-[15px]">
                <th scope="col" className="px-6 py-4 font-medium text-faint">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col" className="w-[26%] px-6 py-4 font-semibold">
                  {heads[0]}
                </th>
                <th scope="col" className="w-[26%] px-6 py-4 font-semibold">
                  {heads[1]}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.t} className="border-t border-line">
                  <th scope="row" className="px-6 py-4 text-[16px] font-medium">
                    {r.t}
                  </th>
                  <td className="px-6 py-4">{mark(r.a)}</td>
                  <td className="px-6 py-4">{mark(r.b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wrap>
    </section>
  );
}

/** Links to the other content pages, so each page leads to the next. */
export function Related({ items }: { items: { href: string; t: string; p: string }[] }) {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title="Keep reading" />
        <ul className={`${HEAD_GAP} grid gap-4 md:grid-cols-3`}>
          {items.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="group flex h-full flex-col rounded-[22px] bg-panel p-6 transition-colors hover:bg-[#eceef2] sm:p-7">
                <span className="flex items-start justify-between gap-4">
                  <span className="text-[19px] font-semibold tracking-[-0.015em]">{r.t}</span>
                  <ArrowRight className="mt-1.5 size-4 shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                </span>
                <span className="mt-2 text-[15px] leading-[1.55] text-soft">{r.p}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/** A short closing call to action before the FAQ. */
export function InlineCta({ title, body }: { title: string; body: string }) {
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-panel p-7 sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-balance sm:text-[36px]">{title}</h2>
            <p className="mt-2 max-w-[520px] text-[17px] leading-[1.6] text-soft">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={APP_URL} className={`${pillDark} h-[52px] px-[26px] text-[16px]`}>
              Start learning free
            </a>
            <Link href="/courses" className={`${pillLight} h-[52px] px-[26px] text-[16px]`}>
              Browse courses
            </Link>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
