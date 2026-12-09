import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Play } from "lucide-react";
import { APP_URL, pillDark } from "@/components/site/chrome";
import { CourseSocialSection } from "@/components/creators/CourseSocialSection";
import { coverUrl, displayTitle, formatDuration, getCourse, getCourses, languageLabel, levelLabel } from "@/lib/courses-api";
import { JsonLd, SITE_NAME, SITE_URL, absoluteUrl, breadcrumbs, pageMeta, snippet } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/courses/[id]">): Promise<Metadata> {
  const { id } = await params;
  const data = await getCourse(id);
  if (!data) notFound();
  const { course, about } = data;
  const title = displayTitle(course);
  const description = snippet(
    about ??
      course.coverSubtitle ??
      `${title}: a ${course.lessonCount}-lesson course taught out loud by your AI tutor on a live whiteboard. Start free on Edbard.`,
  );
  return pageMeta({
    title,
    description,
    path: `/courses/${encodeURIComponent(course.id)}`,
    image: course.hasCover ? { url: coverUrl(course.id), alt: title } : undefined,
  });
}

export async function generateStaticParams() {
  const ids: { id: string }[] = [];
  for (let offset = 0; offset < 5000; offset += 50) {
    const data = await getCourses({ sort: "newest", offset, limit: 50 });
    if (!data || data.items.length === 0) break;
    ids.push(...data.items.map((c) => ({ id: c.id })));
    if (!data.hasMore) break;
  }
  /* A static export needs at least one path; the live API can be empty or down at build time. */
  return ids.length ? ids : [{ id: "_" }];
}

export default function CoursePage({ params }: PageProps<"/courses/[id]">) {
  return (
    <main className="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-10 sm:px-8 sm:pb-32 sm:pt-14">
      <Link href="/courses" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-soft hover:text-ink">
        <ArrowLeft className="size-4" strokeWidth={2} />
        All courses
      </Link>
      <Suspense fallback={<p className="mt-12 text-soft">Loading course...</p>}>
        <CourseBody params={params} />
      </Suspense>
    </main>
  );
}

async function CourseBody({ params }: { params: PageProps<"/courses/[id]">["params"] }) {
  const { id } = await params;
  const data = await getCourse(id);
  if (!data) notFound();
  const { course, about, lessons } = data;
  const path = `/courses/${encodeURIComponent(course.id)}`;
  const lang = languageLabel(course.language) ? course.language : "en";
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: displayTitle(course),
    description: about ?? course.coverSubtitle ?? `A ${course.lessonCount}-lesson course taught out loud by an AI tutor on Edbard.`,
    url: absoluteUrl(path),
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    inLanguage: lang,
    ...(course.subject ? { about: course.subject } : {}),
    ...(levelLabel(course.level) ? { educationalLevel: levelLabel(course.level) } : {}),
    ...(course.hasCover ? { image: coverUrl(course.id) } : {}),
    ...(course.totalMs > 0 ? { timeRequired: `PT${Math.max(1, Math.round(course.totalMs / 60_000))}M` } : {}),
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `${course.lessonCount} lessons` },
  };
  return (
    <article className="mt-8 max-w-[820px]">
      <JsonLd
        data={[
          courseLd,
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
            { name: displayTitle(course), path },
          ]),
        ]}
      />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[48px]">{displayTitle(course)}</h1>
          <p className="mt-3 text-[15px] text-soft">
            {[course.subject, levelLabel(course.level), `${course.lessonCount} lessons`, formatDuration(course.totalMs)]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        <a href={APP_URL} className={`${pillDark} h-11 shrink-0 px-6 text-[15px]`}>
          <Play className="size-4 fill-current" aria-hidden />
          Start course free
        </a>
      </div>

      {course.hasCover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={coverUrl(course.id)} alt={`Cover of ${displayTitle(course)}`} className="mt-8 w-full rounded-2xl" />
      ) : null}

      {about ? <p className="mt-8 text-[17px] leading-[1.65] text-soft">{about}</p> : null}

      <h2 className="mt-12 text-[24px] font-semibold tracking-[-0.025em]">Lessons</h2>
      <ol className="mt-4 divide-y divide-[#eceef2]">
        {lessons.map((l) => (
          <li key={l.index} className="py-4">
            <p className="font-medium">
              {l.index + 1}. {l.title} <span className="font-normal text-soft">· {l.minutes} min</span>
            </p>
            {l.summary ? <p className="mt-1 text-[15px] leading-[1.55] text-soft">{l.summary}</p> : null}
          </li>
        ))}
      </ol>

      <CourseSocialSection
        courseId={course.id}
        courseTitle={displayTitle(course)}
        channelId={course.channelId}
        channelHandle={course.channelHandle}
        channelName={course.channelName ?? course.creatorName}
        channelAvatarUrl={course.channelAvatarUrl}
        channelVerified={course.channelVerified}
        subscriberCount={course.subscriberCount}
        likeCount={course.likeCount}
        commentsEnabled={course.commentsEnabled}
      />
    </article>
  );
}
