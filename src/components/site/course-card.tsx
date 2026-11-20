import Link from "next/link";
import { BookOpen, Clock, type LucideIcon } from "lucide-react";
import { Ripple, Wordmark } from "@/components/ripple";
import { courseKind, coverUrl, displayTitle, formatDuration, type PublicCourse } from "@/lib/courses-api";

/* The course card used on the homepage and the courses page. */

/**
 * A course thumbnail in the app's cover style: soft gradient, the wordmark, the title with its last word in brand blue,
 * a subtitle and the Ripple. Sizes follow the card width (container units), so it reads the same at any size.
 */
export function CourseThumb({ title, subtitle }: { title: string; subtitle?: string | null }) {
  const words = title.trim().split(/\s+/);
  // Fit the longest word on one line of the text column (about 50% of the card at roughly 0.6em per letter).
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(7.6, 82 / Math.max(longest, 1));
  const last = words.length > 1 ? words.pop() : null;
  return (
    <div className="@container relative size-full overflow-hidden bg-[linear-gradient(115deg,#e6e9fb_0%,#f6f6fa_48%,#fbf3e7_100%)]" aria-hidden>
      <div className="absolute right-[-2%] top-1/2 aspect-square h-[92%] -translate-y-1/2">
        <span className="absolute inset-[18%] rounded-full bg-[#c9d1f6]/60 blur-[6cqw]" />
        <Ripple className="relative size-full [&_circle[data-ring='1']]:fill-[#1f2229] [&_circle[data-ring='2']]:fill-[#61677a] [&_circle[data-ring='3']]:fill-[#b3b8c4]" />
      </div>
      <div className="relative flex h-full w-[62%] flex-col justify-between p-[6cqw]">
        <span className="text-[4.4cqw] leading-none text-ink">
          <Wordmark />
        </span>
        <div>
          <p className="line-clamp-3 font-bold leading-[1.04] tracking-[-0.035em] text-ink" style={{ fontSize: `${size}cqw` }}>
            {words.join(" ")}
            {last ? (
              <>
                {" "}
                <span className="text-accent">{last}</span>
              </>
            ) : null}
          </p>
          {subtitle ? <p className="mt-[2.2cqw] line-clamp-2 text-[3.4cqw] leading-[1.3] text-soft">{subtitle}</p> : null}
        </div>
      </div>
    </div>
  );
}

/** The cover: the uploaded image when the course has one, otherwise the drawn thumbnail. */
export function CourseCover({ c, className = "" }: { c: PublicCourse; className?: string }) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden bg-panel ring-1 ring-inset ring-line ${className}`}>
      <div className="size-full transition-transform duration-300 group-hover:scale-[1.03]">
        {c.hasCover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverUrl(c.id)} alt="" loading="lazy" className="size-full object-cover" />
        ) : (
          <CourseThumb title={displayTitle(c)} subtitle={c.coverSubtitle} />
        )}
      </div>
    </div>
  );
}

/** Lessons and length, with icons. */
export function CourseFacts({ c, className = "" }: { c: PublicCourse; className?: string }) {
  const facts: { icon: LucideIcon; t: string }[] = [
    { icon: BookOpen, t: `${c.lessonCount} ${c.lessonCount === 1 ? "lesson" : "lessons"}` },
    ...(c.totalMs > 0 ? [{ icon: Clock, t: formatDuration(c.totalMs) }] : []),
  ];
  return (
    <p className={`flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-soft ${className}`}>
      {facts.map((m) => (
        <span key={m.t} className="inline-flex items-center gap-1.5">
          <m.icon className="size-4 text-faint" strokeWidth={1.75} aria-hidden />
          {m.t}
        </span>
      ))}
    </p>
  );
}

/** Cover, what kind of course, its name, then lessons and length. */
export function CourseCard({ c }: { c: PublicCourse }) {
  const kind = courseKind(c);
  const name = displayTitle(c);
  return (
    <Link href={`/courses/${c.id}`} className="group block">
      <CourseCover c={c} className="rounded-[18px]" />
      {kind ? <p className="mt-4 truncate text-[13px] text-faint">{kind}</p> : null}
      <h3 className={`${kind ? "mt-1" : "mt-4"} line-clamp-2 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] group-hover:text-accent`}>{name}</h3>
      {name !== c.title ? <p className="mt-1 line-clamp-1 text-[14px] text-faint">{c.title}</p> : null}
      <CourseFacts c={c} className="mt-3" />
    </Link>
  );
}

/** A stand-in card shown while the catalog has too few courses. */
export function SampleCourseCard({
  thumbTitle,
  thumbSubtitle,
  subject,
  title,
  href = "/courses",
}: {
  thumbTitle: string;
  thumbSubtitle: string;
  subject: string;
  title: string;
  href?: string;
}) {
  return (
    <Link href={href} className="group block">
      <div className="aspect-[16/10] overflow-hidden rounded-[18px] ring-1 ring-inset ring-line">
        <div className="size-full transition-transform duration-300 group-hover:scale-[1.03]">
          <CourseThumb title={thumbTitle} subtitle={thumbSubtitle} />
        </div>
      </div>
      <p className="mt-4 truncate text-[13px] text-faint">{subject}</p>
      <h3 className="mt-1 line-clamp-2 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] group-hover:text-accent">{title}</h3>
    </Link>
  );
}
