import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, PlaySquare } from "lucide-react";
import { Wrap, pillDark, pillLight } from "@/components/site/chrome";
import { VideoWatchClient } from "@/components/creators/VideoWatchClient";
import { resolveMediaUrl } from "@/lib/creators-api";
import { getPublicVideo, getPublicVideos } from "@/lib/creators-server";
import { JsonLd, SITE_NAME, SITE_URL, absoluteUrl, breadcrumbs, pageMeta, snippet } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const video = await getPublicVideo(id);

  if (!video) {
    return pageMeta({
      title: "Interactive Lecture",
      description: "Watch standalone interactive whiteboard lectures by verified educators on Edbard.",
      path: `/videos/${encodeURIComponent(id)}`,
      noindex: true,
    });
  }

  const description = snippet(
    video.description ??
      `${video.title}${video.channelName ? ` by ${video.channelName}` : ""} — an interactive narrated whiteboard lecture on Edbard.`,
  );
  const thumb = resolveMediaUrl(video.thumbnailUrl);

  return pageMeta({
    title: video.title,
    description,
    path: `/videos/${encodeURIComponent(video.id)}`,
    image: thumb ? { url: thumb, alt: video.title } : undefined,
  });
}

export async function generateStaticParams() {
  const ids: { id: string }[] = [];
  for (let offset = 0; offset < 5000; offset += 50) {
    const data = await getPublicVideos({ limit: 50, offset });
    if (!data || data.videos.length === 0) break;
    ids.push(...data.videos.map((v) => ({ id: v.id })));
    if (ids.length >= data.total) break;
  }
  /* A static export needs at least one path; the live API can be empty or down at build time. */
  return ids.length ? ids : [{ id: "_" }];
}

export default function VideoWatchPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main>
      <Wrap>
        <Suspense fallback={<WatchSkeleton />}>
          <WatchBody params={params} />
        </Suspense>
      </Wrap>
    </main>
  );
}

async function WatchBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const video = await getPublicVideo(id);

  if (!video) {
    return (
      <div className="pb-24 pt-12 sm:pb-32 sm:pt-16">
        <Link href="/creators" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-soft hover:text-ink">
          <ArrowLeft className="size-4" strokeWidth={2} />
          Explore creators
        </Link>
        <div className="mt-10 flex flex-col items-center rounded-[28px] bg-panel px-6 py-16 text-center sm:py-24">
          <span className="grid size-14 place-items-center rounded-2xl bg-white text-accent">
            <PlaySquare className="size-6" strokeWidth={1.75} aria-hidden />
          </span>
          <h1 className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-ink sm:text-[36px]">
            Interactive lecture not found
          </h1>
          <p className="mt-3 max-w-[480px] text-[16px] leading-[1.6] text-soft text-balance">
            This standalone board lecture may still be in draft review or is no longer published.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/creators" className={`${pillDark} h-11 px-6 text-[15px]`}>
              Explore creators
            </Link>
            <Link href="/courses" className={`${pillLight} h-11 bg-white px-6 text-[15px] ring-1 ring-line`}>
              Browse courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const path = `/videos/${encodeURIComponent(video.id)}`;
  const thumb = resolveMediaUrl(video.thumbnailUrl);

  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description ?? `${video.title} — interactive whiteboard lecture on Edbard.`,
    url: absoluteUrl(path),
    ...(thumb ? { thumbnailUrl: thumb } : {}),
    ...(video.publishedAt ? { uploadDate: video.publishedAt } : {}),
    ...(video.durationMs && video.durationMs > 0
      ? { duration: `PT${Math.max(1, Math.round(video.durationMs / 1000))}S` }
      : {}),
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <>
      <JsonLd
        data={[
          videoLd,
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Creators", path: "/creators" },
            { name: video.title, path },
          ]),
        ]}
      />
      <VideoWatchClient video={video} />
    </>
  );
}

function WatchSkeleton() {
  return (
    <div className="pb-24 pt-8">
      <div className="aspect-[16/9] w-full animate-pulse rounded-[24px] bg-panel" />
      <div className="mt-6 h-9 w-2/3 animate-pulse rounded-xl bg-panel" />
      <div className="mt-4 h-24 w-full animate-pulse rounded-2xl bg-panel" />
    </div>
  );
}
