import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Users } from "lucide-react";
import { CREATOR_STUDIO_URL, Wrap, pillDark, pillLight } from "@/components/site/chrome";
import { ChannelPageClient } from "@/components/creators/ChannelPageClient";
import {
  channelHref,
  cleanHandle,
  resolveMediaUrl,
} from "@/lib/creators-api";
import { getPublicChannelByHandle, getPublicChannels } from "@/lib/creators-server";
import { JsonLd, absoluteUrl, breadcrumbs, pageMeta, snippet } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle: rawHandle } = await params;
  const handle = cleanHandle(rawHandle);
  const channel = await getPublicChannelByHandle(handle);

  if (!channel) {
    return pageMeta({
      title: handle ? `@${handle}` : "Creator channel",
      description: "Discover verified educators and interactive whiteboard courses on Creators of Edbard.",
      path: handle ? channelHref(handle) : "/creators",
      noindex: true,
    });
  }

  const description = snippet(
    channel.tagline ??
      channel.bio ??
      `${channel.displayName} (@${channel.handle}) teaches ${channel.stats.publishedCourses} interactive courses and ${channel.stats.publishedVideos} board lectures on Edbard.`,
  );
  const shareImage = resolveMediaUrl(channel.bannerUrl) ?? resolveMediaUrl(channel.avatarUrl);

  return pageMeta({
    title: `${channel.displayName} (@${channel.handle})`,
    description,
    path: channelHref(channel.handle),
    image: shareImage ? { url: shareImage, alt: channel.displayName } : undefined,
  });
}

export async function generateStaticParams() {
  const handles: { handle: string }[] = [];
  for (let offset = 0; offset < 5000; offset += 50) {
    const data = await getPublicChannels({ limit: 50, offset });
    if (!data || data.channels.length === 0) break;
    handles.push(...data.channels.map((c) => ({ handle: c.handle })));
    if (handles.length >= data.total) break;
  }
  /* A static export needs at least one path; the live API can be empty or down at build time. */
  return handles.length ? handles : [{ handle: "_" }];
}

export default function PublicChannelPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  return (
    <main>
      <Suspense fallback={<ChannelSkeleton />}>
        <ChannelBody params={params} />
      </Suspense>
    </main>
  );
}

async function ChannelBody({ params }: { params: Promise<{ handle: string }> }) {
  const { handle: rawHandle } = await params;
  const handle = cleanHandle(rawHandle);
  const channel = await getPublicChannelByHandle(handle);

  if (!channel) {
    return (
      <Wrap className="pb-24 pt-14 sm:pb-32 sm:pt-20">
        <Link href="/creators" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-soft hover:text-ink">
          <ArrowLeft className="size-4" strokeWidth={2} />
          Explore creators
        </Link>
        <div className="mt-10 flex flex-col items-center rounded-[28px] bg-panel px-6 py-16 text-center sm:py-24">
          <span className="grid size-14 place-items-center rounded-2xl bg-white text-accent">
            <Users className="size-6" strokeWidth={1.75} aria-hidden />
          </span>
          <h1 className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-ink sm:text-[36px]">
            Channel {handle ? `@${handle}` : ""} not found
          </h1>
          <p className="mt-3 max-w-[480px] text-[16px] leading-[1.6] text-soft text-balance">
            This creator handle isn&apos;t active yet or may have moved. Browse verified teaching channels or claim this handle in Creator Studio.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/creators" className={`${pillDark} h-11 px-6 text-[15px]`}>
              Explore creators
            </Link>
            <a
              href={CREATOR_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pillLight} h-11 bg-white px-6 text-[15px] ring-1 ring-line`}
            >
              Open Creator Studio
            </a>
          </div>
        </div>
      </Wrap>
    );
  }

  const path = channelHref(channel.handle);
  const profileLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "Person",
      name: channel.displayName,
      alternateName: `@${channel.handle}`,
      description: channel.tagline ?? channel.bio ?? undefined,
      image: resolveMediaUrl(channel.avatarUrl) ?? undefined,
      url: absoluteUrl(path),
    },
  };

  return (
    <>
      <JsonLd
        data={[
          profileLd,
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Creators", path: "/creators" },
            { name: channel.displayName, path },
          ]),
        ]}
      />
      <ChannelPageClient channel={channel} />
    </>
  );
}

function ChannelSkeleton() {
  return (
    <Wrap className="pb-24 pt-8">
      <div className="aspect-[16/4.2] min-h-[160px] w-full animate-pulse rounded-[24px] bg-panel" />
      <div className="mt-6 flex items-center gap-5">
        <div className="size-24 animate-pulse rounded-[22px] bg-panel" />
        <div className="space-y-2.5">
          <div className="h-8 w-56 animate-pulse rounded-lg bg-panel" />
          <div className="h-4 w-72 animate-pulse rounded-lg bg-panel" />
        </div>
      </div>
    </Wrap>
  );
}
