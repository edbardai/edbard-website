import type { MetadataRoute } from "next";
import { getCourses, type PublicCourse } from "@/lib/courses-api";
import { SITE_URL } from "@/lib/seo";

/* Static pages. No lastModified: there is no honest date for them, and a wrong one is worse than none. */
const PAGES: { path: string; changeFrequency: "daily" | "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/courses", changeFrequency: "daily", priority: 0.9 },
  { path: "/creators", changeFrequency: "daily", priority: 0.9 },
  { path: "/how-it-works", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ai-tutor", changeFrequency: "monthly", priority: 0.8 },
  { path: "/exam-preparation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/learn-from-your-notes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/personalized-learning", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "yearly", priority: 0.5 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
];

const PAGE_SIZE = 50;

/** Every published course, paging through the catalog. Stops early if the API fails. */
async function allCourses(): Promise<PublicCourse[]> {
  const out: PublicCourse[] = [];
  for (let offset = 0; offset < 5000; offset += PAGE_SIZE) {
    const data = await getCourses({ sort: "newest", offset, limit: PAGE_SIZE });
    if (!data) break;
    out.push(...data.items);
    if (!data.hasMore || data.items.length === 0) break;
  }
  return out;
}

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await allCourses();
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p.path === "/" ? "" : p.path}`, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...courses.map((c) => ({
      url: `${SITE_URL}/courses/${encodeURIComponent(c.id)}`,
      lastModified: new Date(c.createdAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
