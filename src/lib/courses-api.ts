import { cacheLife } from "next/cache";

/** Public Edbard API (no sign-in). Used on the server for SSR and by the browser for cover images. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://edbard-server-lpfouhmolq-uc.a.run.app").replace(/\/$/, "");

export type Facet = { id: string; label: string; count: number };
export type PublicCourse = {
  id: string;
  title: string;
  subject: string | null;
  level: string | null;
  language: string | null;
  lessonCount: number;
  totalMs: number;
  coverTitle: string | null;
  coverSubtitle: string | null;
  hasCover: boolean;
  createdAt: string;
  creatorName?: string | null;
  channelId?: string | null;
  channelHandle?: string | null;
  channelName?: string | null;
  channelAvatarUrl?: string | null;
  channelVerified?: boolean | null;
  subscriberCount?: number | null;
  likeCount?: number | null;
  commentCount?: number | null;
  viewCount?: number | null;
  commentsEnabled?: boolean | null;
};
export type PublicLesson = { index: number; title: string; summary: string | null; kind: string; minutes: number };
export type PublicCourseDetail = { course: PublicCourse; about: string | null; lessons: PublicLesson[] };
export type PublicExplore = {
  items: PublicCourse[];
  total: number;
  offset: number;
  hasMore: boolean;
  facets: { languages: Facet[]; levels: Facet[]; subjects: Facet[]; durations: Facet[] };
};

export const coverUrl = (id: string) => `${API_URL}/public/courses/${encodeURIComponent(id)}/cover`;

const LEVELS: Record<string, string> = { school: "School", undergraduate: "College", postgraduate: "Postgraduate", professional: "Self-learner" };
const LANGUAGES: Record<string, string> = { en: "English", ml: "Malayalam", hi: "Hindi", ta: "Tamil", te: "Telugu", kn: "Kannada", ar: "Arabic" };

/** The words learners see for a level id ("undergraduate" reads as "College", as in the app). */
export const levelLabel = (id: string | null) => (id ? (LEVELS[id] ?? id.charAt(0).toUpperCase() + id.slice(1)) : null);
/** A language id as a name; English is the default, so it is not worth showing. */
export const languageLabel = (id: string | null) => {
  const key = id?.trim().toLowerCase();
  if (!key || key === "en" || key === "english") return null;
  return LANGUAGES[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
};

/** The friendlier of a course's two names: the cover title when there is one, otherwise its title. */
export const displayTitle = (c: PublicCourse) => c.coverTitle?.trim() || c.title;

/** One line of what kind of course this is, e.g. "Computer science · College · Malayalam". */
export const courseKind = (c: PublicCourse) => [c.subject, levelLabel(c.level), languageLabel(c.language)].filter(Boolean).join(" · ");

export function formatDuration(ms: number): string {
  const min = Math.round(ms / 60_000);
  if (min < 60) return `${Math.max(min, 1)} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export type CourseQuery = {
  q?: string;
  subject?: string;
  level?: string;
  duration?: string;
  language?: string;
  sort?: "relevance" | "newest" | "shortest" | "longest" | "title";
  offset?: number;
  limit?: number;
};

/** Published courses, searched and filtered. Returns null when the API is unreachable so pages can degrade instead of failing. */
export async function getCourses(params: CourseQuery = {}): Promise<PublicExplore | null> {
  "use cache";
  cacheLife("minutes");
  const qs = new URLSearchParams();
  for (const k of ["q", "subject", "level", "duration", "language", "sort"] as const) {
    const v = params[k];
    if (v) qs.set(k, v);
  }
  if (params.offset) qs.set("offset", String(params.offset));
  qs.set("limit", String(params.limit ?? 24));
  try {
    const res = await fetch(`${API_URL}/public/courses?${qs}`);
    return res.ok ? ((await res.json()) as PublicExplore) : null;
  } catch {
    return null;
  }
}

/** One published course, or null when it does not exist or the API is unreachable. */
export async function getCourse(id: string): Promise<PublicCourseDetail | null> {
  "use cache";
  cacheLife("minutes");
  try {
    const res = await fetch(`${API_URL}/public/courses/${encodeURIComponent(id)}`);
    return res.ok ? ((await res.json()) as PublicCourseDetail) : null;
  } catch {
    return null;
  }
}

/**
 * Featured courses for the homepage, chosen from the catalog rather than just the newest:
 * 1. Score each course: complete-looking courses (a cover, a real lesson count, a known length) score higher,
 *    and newer courses get a bonus that fades over about two months.
 * 2. Spread the picks across subjects: take the best course of each subject first, then fill with the next best.
 * Returns null when the API is unreachable, and fewer than `count` items when the catalog is small.
 */
export async function getFeaturedCourses(count = 6): Promise<PublicCourse[] | null> {
  "use cache";
  cacheLife("minutes");
  const data = await getCourses({ sort: "newest", limit: 50 });
  if (!data) return null;
  const now = Date.now();
  const score = (c: PublicCourse) => {
    const ageDays = Math.max(0, (now - Date.parse(c.createdAt)) / 86_400_000) || 0;
    const fresh = Math.exp(-ageDays / 60); // 1 when new, about 0.37 after two months
    const lessons = Math.min(c.lessonCount, 12) / 12; // a fuller course, up to a point
    return (c.hasCover ? 1 : 0) + lessons + (c.totalMs > 0 ? 0.5 : 0) + 1.5 * fresh;
  };
  const ranked = [...data.items].filter((c) => c.lessonCount > 0).sort((a, b) => score(b) - score(a));

  const picked: PublicCourse[] = [];
  const seen = new Set<string>();
  for (const c of ranked) {
    const subject = (c.subject ?? "").toLowerCase();
    if (picked.length < count && !seen.has(subject)) {
      picked.push(c);
      seen.add(subject);
    }
  }
  for (const c of ranked) if (picked.length < count && !picked.includes(c)) picked.push(c);
  return picked;
}
