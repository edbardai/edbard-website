import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/courses-api";

/** A plan as the public API returns it (`GET /public/plans`). */
export type PublicPlan = {
  id: number;
  code: string;
  name: string;
  description: string;
  priceCents: number;
  currency: string;
  interval: string;
  monthlyCredits: number;
  lessonFraction: number;
  canCreateCourses: boolean;
  canBuyCredits: boolean;
  isFree: boolean;
};
export type PublicPack = { id: number; name: string; credits: number; priceCents: number; currency: string };
export type PublicPrices = { plans: PublicPlan[]; packs: PublicPack[] };

/** The active plans and top-up packs, in display order. Null when the API is unreachable, so pages can say so instead of failing. */
export async function getPrices(): Promise<PublicPrices | null> {
  "use cache";
  cacheLife("minutes");
  try {
    const res = await fetch(`${API_URL}/public/plans`);
    return res.ok ? ((await res.json()) as PublicPrices) : null;
  } catch {
    return null;
  }
}

/** "$5", "$15", "$4.50": whole amounts drop the cents. */
export function formatPrice(cents: number, currency: string): string {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export const formatCredits = (n: number) => n.toLocaleString("en-US");

/** The share of each course a plan opens, as a full sentence: "The first half of every course". */
export function shareLong(fraction: number): string {
  if (fraction >= 1) return "Every lesson of every course";
  if (fraction === 0.5) return "The first half of every course";
  return `The first ${Math.round(fraction * 100)}% of every course`;
}

/** The same share, short, for a comparison table cell: "First half of each". */
export function shareShort(fraction: number): string {
  if (fraction >= 1) return "Every lesson";
  if (fraction === 0.5) return "First half of each";
  return `First ${Math.round(fraction * 100)}% of each`;
}

/** The plan that comes with a monthly credit allowance (the one that builds courses), if any. */
export const creditPlanOf = (plans: PublicPlan[]) => plans.filter((p) => p.monthlyCredits > 0).pop();

/**
 * What each plan lists on its card, in order. A plan starts from the one below it ("Everything in Free"),
 * then lists only what it adds: a bigger share of courses, credits, top-ups, and the apps once a paid plan follows Free.
 */
export function planPoints(plans: PublicPlan[]): string[][] {
  return plans.map((p, i) => {
    const prev = plans[i - 1];
    const points: string[] = [];
    if (prev) points.push(`Everything in ${prev.name}`);
    if (!prev || p.lessonFraction !== prev.lessonFraction) points.push(shareLong(p.lessonFraction));
    if (!prev) points.push("Lessons taught out loud at the board", "Quick checks and Explain it another way");
    if (prev?.isFree && !p.isFree) points.push("Web, iPhone and iPad");
    if (p.monthlyCredits > 0) points.push(`${formatCredits(p.monthlyCredits)} credits a month to build courses`);
    if (p.canBuyCredits) points.push("Top-up packs when you need more");
    return points;
  });
}
