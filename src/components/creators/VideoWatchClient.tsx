"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Eye, Globe, Loader2, Sparkles } from "lucide-react";
import { InteractiveBoardViewer } from "@/components/creators/InteractiveBoardViewer";
import { CreatorAttributionBar } from "@/components/creators/CreatorAttributionBar";
import { SocialActionBar } from "@/components/creators/SocialActionBar";
import { CommentsSection } from "@/components/creators/CommentsSection";
import { InteractiveVideoCard } from "@/components/creators/ChannelPageClient";
import type { BoardLesson } from "@/lib/board-types";
import {
  channelHref,
  creatorLanguageLabel,
  fetchPublicChannelClient,
  fetchPublicVideoBoardClient,
  formatCount,
  formatShortDate,
  type PublicChannel,
  type PublicVideoSummary,
} from "@/lib/creators-api";

export function VideoWatchClient({ video }: { video: PublicVideoSummary }) {
  const [boardResult, setBoardResult] = useState<{
    videoId: string;
    lesson: BoardLesson | null;
    status: "ready" | "error";
  } | null>(null);
  const [channel, setChannel] = useState<PublicChannel | null>(null);
  const [currentTimeMs, setCurrentTimeMs] = useState(0);
  const [currentSceneId, setCurrentSceneId] = useState<string | null>(null);
  const [seekRequest, setSeekRequest] = useState<{ ms: number; nonce: number } | null>(null);
  const [descExpanded, setDescExpanded] = useState(false);

  // Static export has no request query: read a shared ?t=<seconds> deep link in the browser.
  useEffect(() => {
    const t = Number.parseInt(new URLSearchParams(window.location.search).get("t") ?? "", 10);
    if (Number.isFinite(t) && t > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
      setCurrentTimeMs(t * 1000);
      setSeekRequest({ ms: t * 1000, nonce: 1 });
    }
  }, []);

  // Fetch fresh signed BoardLesson JSON client-side so signed audio/media URLs are always valid
  useEffect(() => {
    let active = true;
    fetchPublicVideoBoardClient(video.id).then((lesson) => {
      if (!active) return;
      setBoardResult({
        videoId: video.id,
        lesson,
        status: lesson ? "ready" : "error",
      });
    });
    return () => {
      active = false;
    };
  }, [video.id]);

  const board = boardResult?.videoId === video.id ? boardResult.lesson : null;
  const boardState: "loading" | "ready" | "error" =
    boardResult?.videoId === video.id ? boardResult.status : "loading";

  // Fetch channel details for avatar, subscriber count, and "More from this creator"
  useEffect(() => {
    if (!video.channelHandle) return;
    let active = true;
    fetchPublicChannelClient(video.channelHandle).then((ch) => {
      if (active && ch) setChannel(ch);
    });
    return () => {
      active = false;
    };
  }, [video.channelHandle]);

  const handleTimeUpdate = useCallback((ms: number, sceneId: string | null) => {
    setCurrentTimeMs(ms);
    setCurrentSceneId(sceneId);
  }, []);

  const handleSeekTimestamp = useCallback((ms: number) => {
    setSeekRequest({ ms, nonce: Date.now() });
  }, []);

  const moreVideos = (channel?.publishedVideos ?? []).filter((v) => v.id !== video.id).slice(0, 5);
  const langName = creatorLanguageLabel(video.language);

  return (
    <div className="pb-24 pt-6 sm:pb-32 sm:pt-8">
      {/* Top Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={video.channelHandle ? channelHref(video.channelHandle) : "/creators"}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-soft transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
          {video.channelName ? `Back to ${video.channelName}` : "Explore creators"}
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-3 py-1 text-[12px] font-semibold text-accent">
          <Sparkles className="size-3.5" aria-hidden />
          Live Interactive Board Lecture
        </span>
      </div>

      {/* Main Watch Grid */}
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          {/* Interactive Board Player */}
          {boardState === "loading" ? (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-[24px] border border-line bg-[#13161f] text-white">
              <Loader2 className="size-7 animate-spin text-sky-300" aria-hidden />
              <p className="mt-3 text-[15px] font-medium text-white/85">Loading interactive whiteboard...</p>
            </div>
          ) : boardState === "ready" && board ? (
            <InteractiveBoardViewer
              lesson={board}
              accentColor={channel?.accentColor}
              seekRequest={seekRequest}
              onTimeUpdate={handleTimeUpdate}
            />
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-[24px] border border-line bg-panel px-6 text-center">
              <Sparkles className="size-8 text-accent" strokeWidth={1.75} aria-hidden />
              <h2 className="mt-4 text-[20px] font-semibold text-ink">Interactive board unavailable right now</h2>
              <p className="mt-1.5 max-w-[440px] text-[15px] text-soft">
                This interactive lecture could not be loaded just now. Please refresh in a moment.
              </p>
            </div>
          )}

          {/* Title & Metadata */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              {video.subject ? (
                <span className="rounded-full bg-panel px-3 py-1 text-[12px] font-semibold text-soft">
                  {video.subject}
                </span>
              ) : null}
              {langName ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-panel px-3 py-1 text-[12px] font-medium text-soft">
                  <Globe className="size-3 text-faint" aria-hidden />
                  {langName}
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[34px]">
              {video.title}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-faint">
              <span className="inline-flex items-center gap-1.5">
                <Eye className="size-4" strokeWidth={1.75} aria-hidden />
                {formatCount(video.viewCount)} views
              </span>
              {video.publishedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4" strokeWidth={1.75} aria-hidden />
                  Published {formatShortDate(video.publishedAt)}
                </span>
              ) : null}
            </div>
          </div>

          {/* Creator Attribution + Social Actions */}
          <div className="mt-6 flex flex-col gap-5 rounded-[22px] border border-line bg-panel/60 p-4 sm:p-5">
            {video.channelName ? (
              <CreatorAttributionBar
                channelId={video.channelId}
                handle={video.channelHandle}
                displayName={video.channelName}
                avatarUrl={channel?.avatarUrl}
                accentColor={channel?.accentColor}
                verified={video.channelVerified}
                subscriberCount={channel?.stats.subscriberCount ?? 0}
                initialSubscribed={channel?.isSubscribed ?? false}
              />
            ) : null}

            <div className={video.channelName ? "border-t border-line pt-4" : ""}>
              <SocialActionBar
                targetType="video"
                targetId={video.id}
                targetTitle={video.title}
                initialLikeCount={video.likeCount}
                currentTimestampMs={currentTimeMs}
              />
            </div>
          </div>

          {/* Description */}
          {video.description ? (
            <div className="mt-6 rounded-[20px] border border-line bg-white p-5">
              <p
                className={`whitespace-pre-wrap text-[15px] leading-[1.65] text-soft ${
                  descExpanded ? "" : "line-clamp-3"
                }`}
              >
                {video.description}
              </p>
              {video.description.length > 180 ? (
                <button
                  type="button"
                  onClick={() => setDescExpanded((v) => !v)}
                  className="mt-2 text-[14px] font-semibold text-ink hover:text-accent"
                >
                  {descExpanded ? "Show less" : "Show more"}
                </button>
              ) : null}
            </div>
          ) : null}

          {/* Timestamped Threaded Comments */}
          <CommentsSection
            targetType="video"
            targetId={video.id}
            commentsEnabled={video.commentsEnabled}
            creatorName={video.channelName}
            currentTimestampMs={currentTimeMs}
            currentSceneId={currentSceneId}
            onSeekTimestamp={handleSeekTimestamp}
          />
        </div>

        {/* Sidebar: More from Creator */}
        <aside className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
              {video.channelName ? `More from ${video.channelName}` : "Up next"}
            </h2>
            {video.channelHandle ? (
              <Link
                href={channelHref(video.channelHandle)}
                className="text-[13px] font-medium text-accent hover:text-brand"
              >
                Channel
              </Link>
            ) : null}
          </div>

          {moreVideos.length > 0 ? (
            <div className="space-y-6">
              {moreVideos.map((item) => (
                <InteractiveVideoCard key={item.id} video={item} accent={channel?.accentColor} />
              ))}
            </div>
          ) : (
            <div className="rounded-[20px] border border-line bg-panel p-5 text-[14px] leading-[1.6] text-soft">
              <p className="font-medium text-ink">Explore more interactive lectures</p>
              <p className="mt-1">
                Browse verified educators and full interactive whiteboard courses across subjects.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/creators"
                  className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-white hover:bg-[#262a33]"
                >
                  Explore creators
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex h-9 items-center rounded-full bg-white px-4 text-[13px] font-medium text-ink ring-1 ring-line hover:bg-panel"
                >
                  All courses
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
