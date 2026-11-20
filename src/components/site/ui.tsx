import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { APP_URL, Wrap, pillDark, pillLight, pillWhite } from "@/components/site/chrome";
import { formatPrice, planPoints, type PublicPlan } from "@/lib/billing-api";
import { JsonLd, faqPage } from "@/lib/seo";

/* Building blocks shared by the site's pages. */

/* Spacing scale: every section opens with the same break, and a section's heading sits close to its content. */
export const BREAK = "pt-24 sm:pt-32";
export const HEAD_GAP = "mt-10 sm:mt-14";

/** One heading pattern for every section after a page's hero. */
export function SectionHead({
  title,
  body,
  center,
  className = "",
}: {
  title: React.ReactNode;
  body?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-[760px] ${center ? "mx-auto text-center" : ""} ${className}`}>
      <h2 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-balance sm:text-[48px]">{title}</h2>
      {body ? (
        <p className={`mt-4 max-w-[620px] text-[17px] leading-[1.6] text-soft sm:text-[19px] ${center ? "mx-auto text-balance" : ""}`}>
          {body}
        </p>
      ) : null}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-[16px] font-medium text-accent hover:text-brand">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
    </Link>
  );
}

/** The opening of every inner page: page title, a short intro and an optional pair of buttons. */
export function PageHero({
  title,
  body,
  actions = true,
  center,
  aside,
}: {
  title: string;
  body: string;
  actions?: boolean;
  center?: boolean;
  aside?: React.ReactNode;
}) {
  const text = (
    <div className={center ? "mx-auto max-w-[860px] text-center" : "max-w-[720px]"}>
      <h1 className="text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-balance sm:text-[56px] lg:text-[64px]">
        {title}
      </h1>
      <p className={`mt-5 max-w-[620px] text-[18px] leading-[1.55] text-soft sm:text-[20px] ${center ? "mx-auto text-balance" : ""}`}>{body}</p>
      {actions ? (
        <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${center ? "justify-center" : ""}`}>
          <a href={APP_URL} className={`${pillDark} h-[52px] px-[26px] text-[16px]`}>
            Start learning free
          </a>
          <Link href="/courses" className={`${pillLight} h-[52px] px-[26px] text-[16px]`}>
            Browse courses
          </Link>
        </div>
      ) : null}
    </div>
  );
  return (
    <section className="pt-14 sm:pt-20">
      <Wrap>
        {aside ? (
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
            {text}
            {aside}
          </div>
        ) : (
          text
        )}
      </Wrap>
    </section>
  );
}

/* Plan cards read the plans the public API returns. The plan with code "plus" is the highlighted one. */
export function PlanCards({ plans, className = "" }: { plans: PublicPlan[]; className?: string }) {
  const points = planPoints(plans);
  return (
    <div className={`grid gap-4 md:grid-cols-3 md:gap-5 ${className}`}>
      {plans.map((p, i) => {
        const brand = p.code === "plus";
        const muted = brand ? "text-white/75" : "text-faint";
        return (
          <div key={p.id} className={`flex flex-col rounded-[22px] p-7 sm:p-8 ${brand ? "bg-brand text-white" : "border border-line bg-white"}`}>
            <p className="text-[18px] font-semibold">{p.name}</p>
            <p className={`mt-1 text-[15px] ${muted}`}>{p.description}</p>
            <p className="mt-7 flex items-baseline gap-1.5">
              <span className="text-[52px] font-semibold leading-none tracking-[-0.04em]">{formatPrice(p.priceCents, p.currency)}</span>
              {p.isFree ? null : <span className={`text-[15px] ${muted}`}>/ {p.interval}</span>}
            </p>
            <a href={APP_URL} className={`mt-7 h-12 text-[15px] ${brand ? pillWhite : p.isFree ? pillLight : pillDark}`}>
              {p.isFree ? "Start free" : `Get ${p.name}`}
            </a>
            <ul className={`mt-7 flex flex-col gap-3.5 border-t pt-6 text-[15px] ${brand ? "border-white/20" : "border-[#eceef2]"}`}>
              {points[i].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check className={`mt-0.5 size-4 shrink-0 ${brand ? "text-white/80" : "text-green"}`} strokeWidth={2.5} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/** A question list that opens one answer at a time. */
export function FaqList({ items, openFirst = true }: { items: readonly { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div className="border-t border-line">
      {/* Structured data built from the same items that are rendered, so it always matches the visible text. */}
      <JsonLd data={faqPage(items)} />
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold sm:py-6 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              className="grid size-8 shrink-0 place-items-center rounded-full bg-panel text-[20px] font-normal leading-none text-soft transition-transform group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <p className="-mt-1 max-w-[680px] pb-6 text-[16px] leading-[1.65] text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing FAQ block used on inner pages. */
export function FaqSection({ title, body, items }: { title: string; body?: string; items: readonly { q: string; a: string }[] }) {
  return (
    <section className={`${BREAK} pb-24 sm:pb-32`}>
      <Wrap className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHead title={title} body={body} className="lg:sticky lg:top-24 lg:self-start" />
        <FaqList items={items} />
      </Wrap>
    </section>
  );
}
