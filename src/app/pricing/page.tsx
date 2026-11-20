import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import { Check, Coins, Minus, Ticket, Wrench } from "lucide-react";
import { Wrap } from "@/components/site/chrome";
import { BREAK, FaqSection, HEAD_GAP, PageHero, PlanCards, SectionHead, TextLink } from "@/components/site/ui";
import {
  creditPlanOf,
  formatCredits,
  formatPrice,
  getPrices,
  shareLong,
  shareShort,
  type PublicPack,
  type PublicPlan,
} from "@/lib/billing-api";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description: "Start any course free. Upgrade to open every lesson, or to build courses from your own material with credits.",
  path: "/pricing",
});

type Cell = boolean | string;
type Row = { t: string; cells: Cell[] };
type Group = { h: string; rows: Row[] };

/* Plan rows come from the public API. Lesson features are the same on every plan, so they stay fixed. */
function compareGroups(plans: PublicPlan[]): Group[] {
  const all = (v: boolean) => plans.map(() => v);
  return [
    {
      h: "Courses",
      rows: [
        { t: "Ready courses in the catalog", cells: plans.map((p) => shareShort(p.lessonFraction)) },
        { t: "Courses you build yourself", cells: plans.map((p) => p.canCreateCourses) },
        { t: "Credits for building courses", cells: plans.map((p) => (p.monthlyCredits > 0 ? `${formatCredits(p.monthlyCredits)} a month` : false)) },
        { t: "Top-up credit packs", cells: plans.map((p) => p.canBuyCredits) },
      ],
    },
    {
      h: "Every lesson",
      rows: [
        { t: "Taught out loud on a live whiteboard", cells: all(true) },
        { t: "Quick checks with explained answers", cells: all(true) },
        { t: "Explain it another way", cells: all(true) },
        { t: "Outline and full transcript", cells: all(true) },
        { t: "Pause, rewind and 0.75× to 1.5× speed", cells: all(true) },
      ],
    },
    {
      h: "Personalization",
      rows: [
        { t: "Pick your goal, level and depth for a new course", cells: plans.map((p) => p.canCreateCourses) },
        { t: "Courses built from your syllabus, notes and past papers", cells: plans.map((p) => p.canCreateCourses) },
      ],
    },
    {
      h: "Devices",
      rows: [{ t: "Web, iPhone and iPad", cells: all(true) }],
    },
  ];
}

function CellView({ v }: { v: Cell }) {
  if (v === true) return <Check className="mx-auto size-5 text-green" strokeWidth={2.5} aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto size-5 text-mute" strokeWidth={2} aria-label="Not included" />;
  return <span className="text-[14px] font-medium">{v}</span>;
}

function Compare({ plans }: { plans: PublicPlan[] }) {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title="Everything in each plan" body="Every plan teaches the same way. Plans differ in how much of each course opens, and in building your own." />
        <div className={`${HEAD_GAP} overflow-x-auto rounded-[22px] border border-line`}>
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="sticky top-0">
              <tr className="bg-panel">
                <th className="w-[46%] p-5 text-[14px] font-medium text-faint">Feature</th>
                {plans.map((p) => (
                  <th key={p.id} className={`p-5 text-center text-[16px] font-semibold ${p.code === "plus" ? "text-brand" : ""}`}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            {compareGroups(plans).map((g) => (
              <tbody key={g.h}>
                <tr className="border-t border-line">
                  <th colSpan={plans.length + 1} className="px-5 pb-2 pt-6 text-[14px] font-semibold text-ink">
                    {g.h}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.t} className="border-t border-[#f0f1f4]">
                    <th scope="row" className="px-5 py-4 text-[15px] font-normal">
                      {r.t}
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={i} className="px-5 py-4 text-center">
                        <CellView v={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Wrap>
    </section>
  );
}

function Credits({ plan }: { plan: PublicPlan }) {
  const monthly = formatCredits(plan.monthlyCredits);
  const points = [
    {
      icon: Wrench,
      t: "What credits are for",
      p: "Building a course from your own topic or material uses credits. Learning from courses never does.",
    },
    {
      icon: Coins,
      t: `${monthly} every month`,
      p: `${plan.name} adds ${monthly} credits to your balance each month.`,
    },
    {
      icon: Ticket,
      t: "Top-ups and coupons",
      p: "Need more in a busy month? Add a top-up pack. Have a coupon code? Redeem it in the app.",
    },
  ];
  return (
    <section className={BREAK}>
      <Wrap>
        <div className="rounded-[28px] bg-panel p-6 sm:p-10 lg:p-14">
          <SectionHead
            title="How building with credits works"
            body="Credits are only for making new courses. Bigger and more detailed courses use more."
          />
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {points.map((c) => (
              <li key={c.t}>
                <span className="grid size-11 place-items-center rounded-xl bg-white text-accent">
                  <c.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">{c.t}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-soft">{c.p}</p>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

function Packs({ packs, currency }: { packs: PublicPack[]; currency: string }) {
  return (
    <section className={BREAK}>
      <Wrap>
        <SectionHead title="Top-up packs" body="Need more credits in a busy month? Each pack adds credits to your balance." />
        <ul className={`${HEAD_GAP} grid gap-4 md:grid-cols-3 md:gap-5`}>
          {packs.map((k) => (
            <li key={k.id} className="flex flex-col rounded-[22px] border border-line bg-white p-7 sm:p-8">
              <p className="text-[18px] font-semibold">{k.name}</p>
              <p className="mt-7 text-[40px] font-semibold leading-none tracking-[-0.03em]">{formatPrice(k.priceCents, k.currency || currency)}</p>
              {k.name.includes(formatCredits(k.credits)) ? null : <p className="mt-3 text-[15px] text-faint">{formatCredits(k.credits)} credits</p>}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/* Plan names and descriptions come from the API; only the questions and general answers are written here. */
function faqItems(plans: PublicPlan[]) {
  const free = plans.find((p) => p.isFree);
  const paid = plans.filter((p) => !p.isFree);
  const first = paid[0];
  const last = paid[paid.length - 1];
  const items: { q: string; a: string }[] = [];
  if (free) {
    items.push({
      q: `Is the ${free.name} plan really free?`,
      a: `Yes. ${free.name} opens ${lower(shareLong(free.lessonFraction))}, with the full lesson experience. Upgrade only when you want the rest.`,
    });
  }
  if (first && last && first !== last) {
    items.push({
      q: `What is the difference between ${first.name} and ${last.name}?`,
      a: `${first.name}: ${first.description} ${last.name}: ${last.description}`,
    });
  }
  items.push(
    {
      q: "Do lessons cost credits?",
      a: "No. Credits are only used when you build a new course. Watching lessons and answering quick checks never uses them.",
    },
    {
      q: "What happens if I run out of credits?",
      a: "Your courses and lessons stay. You can buy a top-up pack, or wait for next month's credits.",
    },
    {
      q: "Can I use one plan on all my devices?",
      a: "Yes. Your plan works on the web and in the apps for iPhone and iPad.",
    },
    {
      q: "Do you offer plans for schools or groups?",
      a: "Get in touch through the contact page and tell us what you need.",
    },
  );
  return items;
}

async function Prices() {
  const prices = await getPrices();
  if (!prices) {
    return (
      <section className="pt-12 sm:pt-16">
        <Wrap>
          <p className="text-center text-[15px] text-faint">
            Prices are unavailable right now. Please try again soon, or <TextLink href="/contact">contact us</TextLink>.
          </p>
        </Wrap>
      </section>
    );
  }
  const { plans, packs } = prices;
  const currency = plans[0]?.currency ?? "USD";
  const credit = creditPlanOf(plans);
  return (
    <>
      <section className="pt-12 sm:pt-16">
        <Wrap>
          <PlanCards plans={plans} />
          <p className="mt-6 text-center text-[14px] text-faint">
            {currency === "USD" ? "Prices in US dollars" : `Prices in ${currency}`}, billed monthly.
          </p>
        </Wrap>
      </section>
      <Compare plans={plans} />
      {credit ? <Credits plan={credit} /> : null}
      {packs.length ? <Packs packs={packs} currency={currency} /> : null}
      <FaqSection title="Billing questions" items={faqItems(plans)} />
    </>
  );
}

export default function PricingPage() {
  return (
    <main>
      <PageHero
        center
        actions={false}
        title="Simple plans, free to start"
        body="Begin any course for nothing. Upgrade when you want every lesson, or to build courses from your own material."
      />
      <Suspense fallback={null}>
        <Prices />
      </Suspense>
    </main>
  );
}
