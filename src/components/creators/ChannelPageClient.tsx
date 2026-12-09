"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  BookOpen,
  Calendar,
  Check,
  Eye,
  ExternalLink,
  Flag,
  Globe,
  Heart,
  Layers,
  ListMusic,
  MessageSquare,
  Pin,
  Play,
  PlaySquare,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
import { Wrap, pillLight } from "@/components/site/chrome";
import { Ripple, Wordmark } from "@/components/ripple";
import { SubscribeButton } from "@/components/creators/SubscribeButton";
import { ReportModal } from "@/components/creators/ReportModal";
import {
  creatorLanguageLabel,
  creatorLevelLabel,
  formatCount,
  formatRelativeDate,
  formatShortDate,
  formatTimestamp,
  initialsFor,
  resolveMediaUrl,
  safeAccentColor,
  type CommunityPost,
  type Playlist,
  type PublicChannel,
  type PublicCreatorCourse,
  type PublicVideoSummary,
} from "@/lib/creators-api";

type TabId = "home" | "courses" | "videos" | "playlists" | "community" | "about";

const TABS: { id: TabId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "courses", label: "Courses" },
  { id: "videos", label: "Videos" },
  { id: "playlists", label: "Playlists" },
  { id: "community", label: "Community" },
  { id: "about", label: "About" },
];

export function ChannelPageClient({ channel }: { channel: PublicChannel }) {
  const [tab, setTab] = useState<TabId>("home");
  const [subscriberCount, setSubscriberCount] = useState(channel.stats.subscriberCount);
  const [copied, setCopied] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const accent = safeAccentColor(channel.accentColor);
  const bannerUrl = resolveMediaUrl(channel.bannerUrl);
  const avatarUrl = resolveMediaUrl(channel.avatarUrl);
  const socialEntries = Object.entries(channel.socialLinks ?? {}).filter(([, url]) => Boolean(url?.trim()));

  async function handleShare() {
    const shareUrl = `${window.location.origin}/c/${channel.handle}/`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${channel.displayName} on Edbard`, url: shareUrl });
        return;
      }
    } catch {
      // fall through
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="pb-24 sm:pb-32">
      {/* Banner */}
      <Wrap className="pt-6 sm:pt-8">
        <div
          className="relative aspect-[16/4.2] min-h-[140px] w-full overflow-hidden rounded-[24px] border border-line bg-panel sm:min-h-[210px]"
          style={
            bannerUrl
              ? undefined
              : {
                  background: `linear-gradient(120deg, ${accent} 0%, #0f172a 72%, #1e293b 100%)`,
                }
          }
        >
          {bannerUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={bannerUrl} alt={`${channel.displayName} banner`} className="size-full object-cover" />
          ) : (
            <div className="relative flex size-full items-end justify-between p-6 sm:p-10" aria-hidden>
              <span className="pointer-events-none absolute -right-12 -top-16 size-72 rounded-full bg-white/15 blur-3xl" />
              <span className="pointer-events-none absolute -bottom-20 left-1/3 size-64 rounded-full bg-white/10 blur-3xl" />
              <div className="relative text-white">
                <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/65">
                  Creators of Edbard
                </p>
                <p className="mt-1 text-[24px] font-semibold tracking-[-0.03em] text-white/95 sm:text-[34px]">
                  {channel.displayName}
                </p>
              </div>
              <span className="relative hidden rounded-full bg-white/15 px-3.5 py-1.5 font-mono text-[12px] text-white/90 backdrop-blur-xs sm:inline-flex">
                @{channel.handle}
              </span>
            </div>
          )}
        </div>

        {/* Channel Header */}
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            {/* Avatar */}
            <div className="relative size-20 shrink-0 overflow-hidden rounded-[22px] border-2 border-white bg-white shadow-md ring-1 ring-line sm:size-28">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt={channel.displayName} className="size-full object-cover" />
              ) : (
                <div
                  className="grid size-full place-items-center text-[28px] font-semibold text-white sm:text-[36px]"
                  style={{ backgroundColor: accent }}
                >
                  {initialsFor(channel.displayName)}
                </div>
              )}
            </div>

            {/* Identity & Stats */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[38px]">
                  {channel.displayName}
                </h1>
                {channel.verifiedBadge ? (
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-accent-wash px-2.5 py-1 text-[12px] font-semibold text-accent"
                    title="Verified EdBard Educator"
                  >
                    <BadgeCheck className="size-4" strokeWidth={2.2} aria-hidden />
                    Verified Educator
                  </span>
                ) : null}
              </div>

              <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-soft">
                <span className="font-medium text-ink">@{channel.handle}</span>
                <span aria-hidden>·</span>
                <span>
                  {formatCount(subscriberCount)} {subscriberCount === 1 ? "subscriber" : "subscribers"}
                </span>
                <span aria-hidden>·</span>
                <span>
                  {channel.stats.publishedCourses} {channel.stats.publishedCourses === 1 ? "course" : "courses"}
                </span>
                <span aria-hidden>·</span>
                <span>
                  {channel.stats.publishedVideos} {channel.stats.publishedVideos === 1 ? "video" : "videos"}
                </span>
              </p>

              {channel.tagline ? (
                <p className="mt-3 max-w-[660px] text-[16px] leading-[1.55] text-soft">{channel.tagline}</p>
              ) : null}

              {socialEntries.length > 0 ? (
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {socialEntries.slice(0, 5).map(([label, href]) => (
                    <a
                      key={label}
                      href={normalizeExternalUrl(href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-medium capitalize text-soft transition-colors hover:border-[#cfd3dc] hover:text-ink"
                    >
                      <Globe className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
                      {label}
                      <ExternalLink className="size-3 text-mute" aria-hidden />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5 lg:pt-1">
            <SubscribeButton
              channelId={channel.id}
              channelName={channel.displayName}
              initialSubscribed={channel.isSubscribed}
              initialSubscriberCount={subscriberCount}
              onCountChange={setSubscriberCount}
            />
            <button
              type="button"
              onClick={handleShare}
              className={`${pillLight} h-11 border border-line bg-white px-4 text-[14px]`}
            >
              {copied ? (
                <>
                  <Check className="size-4 text-green" strokeWidth={2.2} aria-hidden />
                  Copied link
                </>
              ) : (
                <>
                  <Share2 className="size-4 text-soft" strokeWidth={1.85} aria-hidden />
                  Share
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setReportOpen(true)}
              aria-label="Report channel"
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-soft transition-colors hover:bg-panel hover:text-ink"
            >
              <Flag className="size-4" strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>
      </Wrap>

      {/* Sticky Tabs */}
      <div className="sticky top-[68px] z-30 mt-8 border-b border-line bg-white/95 backdrop-blur-md">
        <Wrap>
          <div role="tablist" aria-label="Channel sections" className="-mb-px flex gap-1 overflow-x-auto">
            {TABS.map((item) => {
              const active = tab === item.id;
              const badge =
                item.id === "courses"
                  ? channel.publishedCourses.length
                  : item.id === "videos"
                    ? channel.publishedVideos.length
                    : item.id === "playlists"
                      ? channel.playlists.length
                      : item.id === "community"
                        ? channel.communityPosts.length
                        : null;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`relative inline-flex shrink-0 items-center gap-2 px-4 py-3.5 text-[15px] font-medium transition-colors ${
                    active ? "text-ink" : "text-soft hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {badge !== null && badge > 0 ? (
                    <span className="rounded-full bg-panel px-2 py-0.5 text-[11px] font-medium text-faint">
                      {badge}
                    </span>
                  ) : null}
                  {active ? (
                    <span
                      className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </Wrap>
      </div>

      {/* Tab Content */}
      <Wrap className="pt-10">
        {tab === "home" ? (
          <HomeTab channel={channel} onNavigateTab={setTab} />
        ) : tab === "courses" ? (
          <CoursesTab courses={channel.publishedCourses} />
        ) : tab === "videos" ? (
          <VideosTab videos={channel.publishedVideos} accent={accent} />
        ) : tab === "playlists" ? (
          <PlaylistsTab playlists={channel.playlists} channel={channel} />
        ) : tab === "community" ? (
          <CommunityTab posts={channel.communityPosts} channel={channel} accent={accent} />
        ) : (
          <AboutTab channel={channel} subscriberCount={subscriberCount} />
        )}
      </Wrap>

      <ReportModal
        open={reportOpen}
        targetType="channel"
        targetId={channel.id}
        targetLabel="channel"
        onClose={() => setReportOpen(false)}
      />
    </div>
  );
}

/* ----------------------------- Tab Views ----------------------------- */

function HomeTab({
  channel,
  onNavigateTab,
}: {
  channel: PublicChannel;
  onNavigateTab: (t: TabId) => void;
}) {
  const featured =
    channel.featuredCourses.length > 0 ? channel.featuredCourses : channel.publishedCourses.slice(0, 6);
  const latestVideos = channel.publishedVideos.slice(0, 6);
  const featuredPlaylists = channel.playlists.slice(0, 3);
  const accent = safeAccentColor(channel.accentColor);

  const isEmpty = featured.length === 0 && latestVideos.length === 0 && featuredPlaylists.length === 0;
  if (isEmpty) {
    return (
      <EmptyTabState
        icon={Sparkles}
        title="New lessons are on the way"
        body={`${channel.displayName} is setting up their teaching channel. Subscribe to be notified when their first course or interactive video goes live.`}
      />
    );
  }

  return (
    <div className="space-y-14">
      {featured.length > 0 ? (
        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Featured courses</h2>
              <p className="mt-1 text-[15px] text-soft">Structured multi-lesson courses taught on an interactive whiteboard.</p>
            </div>
            {channel.publishedCourses.length > 3 ? (
              <button
                type="button"
                onClick={() => onNavigateTab("courses")}
                className="text-[14px] font-medium text-accent hover:text-brand"
              >
                View all ({channel.publishedCourses.length})
              </button>
            ) : null}
          </div>
          <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <CreatorCourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      ) : null}

      {latestVideos.length > 0 ? (
        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Latest interactive videos</h2>
              <p className="mt-1 text-[15px] text-soft">Standalone narrated board lectures you can watch and interact with right now.</p>
            </div>
            {channel.publishedVideos.length > 3 ? (
              <button
                type="button"
                onClick={() => onNavigateTab("videos")}
                className="text-[14px] font-medium text-accent hover:text-brand"
              >
                View all ({channel.publishedVideos.length})
              </button>
            ) : null}
          </div>
          <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {latestVideos.map((v) => (
              <InteractiveVideoCard key={v.id} video={v} accent={accent} />
            ))}
          </div>
        </section>
      ) : null}

      {featuredPlaylists.length > 0 ? (
        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Curated playlists</h2>
              <p className="mt-1 text-[15px] text-soft">Ordered learning paths assembled by {channel.displayName}.</p>
            </div>
            {channel.playlists.length > 3 ? (
              <button
                type="button"
                onClick={() => onNavigateTab("playlists")}
                className="text-[14px] font-medium text-accent hover:text-brand"
              >
                All playlists
              </button>
            ) : null}
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPlaylists.map((pl) => (
              <PlaylistCard key={pl.id} playlist={pl} channel={channel} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function CoursesTab({ courses }: { courses: PublicCreatorCourse[] }) {
  if (courses.length === 0) {
    return (
      <EmptyTabState
        icon={BookOpen}
        title="No published courses yet"
        body="This creator hasn't published any full courses yet. Check back soon or explore their interactive videos."
      />
    );
  }
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c) => (
        <CreatorCourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}

function VideosTab({ videos, accent }: { videos: PublicVideoSummary[]; accent: string }) {
  if (videos.length === 0) {
    return (
      <EmptyTabState
        icon={PlaySquare}
        title="No standalone videos yet"
        body="This creator hasn't published standalone interactive lectures yet."
      />
    );
  }
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <InteractiveVideoCard key={v.id} video={v} accent={accent} />
      ))}
    </div>
  );
}

function PlaylistsTab({ playlists, channel }: { playlists: Playlist[]; channel: PublicChannel }) {
  if (playlists.length === 0) {
    return (
      <EmptyTabState
        icon={ListMusic}
        title="No playlists yet"
        body="Curated learning paths created by this educator will appear here."
      />
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {playlists.map((pl) => (
        <PlaylistCard key={pl.id} playlist={pl} channel={channel} />
      ))}
    </div>
  );
}

function CommunityTab({
  posts,
  channel,
  accent,
}: {
  posts: CommunityPost[];
  channel: PublicChannel;
  accent: string;
}) {
  if (posts.length === 0) {
    return (
      <EmptyTabState
        icon={MessageSquare}
        title="No community posts yet"
        body="Announcements, study tips, and polls from this educator will show up here."
      />
    );
  }
  const avatar = resolveMediaUrl(channel.avatarUrl);
  return (
    <div className="mx-auto max-w-[760px] space-y-5">
      {posts.map((post) => {
        const attachment = resolveMediaUrl(post.attachmentUrl);
        const pollOptions = extractPollOptions(post.poll);
        return (
          <article key={post.id} className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
            {post.pinned ? (
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-panel px-2.5 py-0.5 text-[12px] font-medium text-soft">
                <Pin className="size-3 text-accent" strokeWidth={2} aria-hidden />
                Pinned announcement
              </div>
            ) : null}

            <div className="flex items-center gap-3">
              <div className="size-10 shrink-0 overflow-hidden rounded-full border border-line bg-panel">
                {avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatar} alt={channel.displayName} className="size-full object-cover" />
                ) : (
                  <div
                    className="grid size-full place-items-center text-[13px] font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {initialsFor(channel.displayName)}
                  </div>
                )}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-semibold text-ink">{channel.displayName}</span>
                  {channel.verifiedBadge ? <BadgeCheck className="size-4 text-accent" strokeWidth={2.2} /> : null}
                </div>
                <p className="text-[12px] text-faint">{formatRelativeDate(post.createdAt)}</p>
              </div>
            </div>

            <p className="mt-4 whitespace-pre-wrap text-[15px] leading-[1.65] text-ink">{post.body}</p>

            {pollOptions.length > 0 ? (
              <div className="mt-4 space-y-2 rounded-2xl bg-panel p-4">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">Community poll</p>
                {pollOptions.map((opt, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink"
                  >
                    <span>{opt}</span>
                  </div>
                ))}
              </div>
            ) : null}

            {attachment ? (
              <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-panel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={attachment} alt="" className="max-h-[380px] w-full object-cover" />
              </div>
            ) : null}

            <div className="mt-4 flex items-center gap-4 border-t border-[#eceef2] pt-3 text-[13px] text-faint">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="size-3.5" strokeWidth={1.85} aria-hidden />
                {formatCount(post.likeCount)} likes
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function AboutTab({
  channel,
  subscriberCount,
}: {
  channel: PublicChannel;
  subscriberCount: number;
}) {
  const socialEntries = Object.entries(channel.socialLinks ?? {}).filter(([, url]) => Boolean(url?.trim()));

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="space-y-8">
        <section>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">About {channel.displayName}</h2>
          <p className="mt-3 whitespace-pre-wrap text-[16px] leading-[1.7] text-soft">
            {channel.bio?.trim() ||
              channel.tagline?.trim() ||
              `${channel.displayName} creates interactive whiteboard courses and lectures on Edbard.`}
          </p>
        </section>

        {channel.subjects.length > 0 ? (
          <section>
            <h3 className="text-[16px] font-semibold text-ink">Subjects taught</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {channel.subjects.map((subject) => (
                <Link
                  key={subject}
                  href={`/creators?subject=${encodeURIComponent(subject)}`}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[14px] font-medium text-soft transition-colors hover:border-accent hover:text-accent"
                >
                  {subject}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {socialEntries.length > 0 ? (
          <section>
            <h3 className="text-[16px] font-semibold text-ink">Links</h3>
            <ul className="mt-3 space-y-2.5">
              {socialEntries.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={normalizeExternalUrl(href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-accent hover:text-brand"
                  >
                    <Globe className="size-4" strokeWidth={1.75} aria-hidden />
                    <span className="capitalize">{label}</span>
                    <span className="text-faint">· {href.replace(/^https?:\/\//, "")}</span>
                    <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {/* Stats Card */}
      <aside className="h-fit rounded-[22px] border border-line bg-panel p-6">
        <h3 className="text-[16px] font-semibold text-ink">Channel stats</h3>
        <dl className="mt-4 divide-y divide-line text-[15px]">
          <div className="flex items-center justify-between py-3">
            <dt className="inline-flex items-center gap-2 text-soft">
              <Users className="size-4 text-faint" aria-hidden />
              Subscribers
            </dt>
            <dd className="font-semibold text-ink">{formatCount(subscriberCount)}</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="inline-flex items-center gap-2 text-soft">
              <Eye className="size-4 text-faint" aria-hidden />
              Total views
            </dt>
            <dd className="font-semibold text-ink">{formatCount(channel.stats.totalViews)}</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="inline-flex items-center gap-2 text-soft">
              <BookOpen className="size-4 text-faint" aria-hidden />
              Published courses
            </dt>
            <dd className="font-semibold text-ink">{channel.stats.publishedCourses}</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="inline-flex items-center gap-2 text-soft">
              <PlaySquare className="size-4 text-faint" aria-hidden />
              Interactive videos
            </dt>
            <dd className="font-semibold text-ink">{channel.stats.publishedVideos}</dd>
          </div>
          {channel.createdAt ? (
            <div className="flex items-center justify-between py-3">
              <dt className="inline-flex items-center gap-2 text-soft">
                <Calendar className="size-4 text-faint" aria-hidden />
                Joined
              </dt>
              <dd className="font-medium text-ink">{formatShortDate(channel.createdAt)}</dd>
            </div>
          ) : null}
        </dl>
      </aside>
    </div>
  );
}

/* ----------------------------- Shared Cards ----------------------------- */

export function CreatorCourseCard({ course }: { course: PublicCreatorCourse }) {
  const thumb = resolveMediaUrl(course.thumbnailUrl);
  const meta = [course.subject, creatorLevelLabel(course.level), creatorLanguageLabel(course.language)].filter(Boolean).join(" · ");

  return (
    <Link href={`/courses/${encodeURIComponent(course.id)}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-panel ring-1 ring-inset ring-line">
        <div className="size-full transition-transform duration-300 group-hover:scale-[1.03]">
          {thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumb} alt="" loading="lazy" className="size-full object-cover" />
          ) : (
            <DrawnCourseThumb title={course.title} subtitle={course.description} />
          )}
        </div>
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
          <BookOpen className="size-3" aria-hidden />
          {course.lessonCount} {course.lessonCount === 1 ? "lesson" : "lessons"}
        </span>
      </div>

      {meta ? <p className="mt-3.5 truncate text-[13px] text-faint">{meta}</p> : null}
      <h3 className="mt-1 line-clamp-2 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
        {course.title}
      </h3>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-soft">
        <span className="inline-flex items-center gap-1">
          <Heart className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
          {formatCount(course.likeCount)}
        </span>
        <span className="inline-flex items-center gap-1">
          <Eye className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
          {formatCount(course.viewCount)}
        </span>
        {course.publishedAt ? <span className="text-faint">{formatRelativeDate(course.publishedAt)}</span> : null}
      </div>
    </Link>
  );
}

export function InteractiveVideoCard({
  video,
  accent = "#001E8B",
}: {
  video: PublicVideoSummary;
  accent?: string;
}) {
  const thumb = resolveMediaUrl(video.thumbnailUrl);

  return (
    <Link href={`/videos/${encodeURIComponent(video.id)}`} className="group block">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] bg-panel ring-1 ring-inset ring-line">
        <div className="size-full transition-transform duration-300 group-hover:scale-[1.03]">
          {thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumb} alt="" loading="lazy" className="size-full object-cover" />
          ) : (
            <div
              className="relative flex size-full flex-col justify-between p-5 text-white"
              style={{
                background: `linear-gradient(135deg, ${accent} 0%, #0f172a 100%)`,
              }}
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur-xs">
                <Sparkles className="size-3 text-sky-200" aria-hidden />
                Interactive Board
              </span>
              <div>
                <p className="line-clamp-2 text-[19px] font-semibold leading-[1.2] tracking-[-0.02em]">
                  {video.title}
                </p>
                {video.subject ? <p className="mt-1 text-[12px] text-white/70">{video.subject}</p> : null}
              </div>
            </div>
          )}
        </div>

        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
          <Play className="size-3 fill-current" aria-hidden />
          Interactive
        </span>

        {video.durationMs && video.durationMs > 0 ? (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-ink/85 px-2 py-0.5 font-mono text-[11px] font-medium text-white">
            {formatTimestamp(video.durationMs)}
          </span>
        ) : null}
      </div>

      {video.subject ? <p className="mt-3.5 truncate text-[13px] text-faint">{video.subject}</p> : null}
      <h3 className="mt-1 line-clamp-2 text-[17px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
        {video.title}
      </h3>
      <div className="mt-2 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[13px] text-soft">
        <span className="inline-flex items-center gap-1">
          <Eye className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
          {formatCount(video.viewCount)} views
        </span>
        <span className="inline-flex items-center gap-1">
          <Heart className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
          {formatCount(video.likeCount)}
        </span>
        {video.publishedAt ? <span className="text-faint">{formatRelativeDate(video.publishedAt)}</span> : null}
      </div>
    </Link>
  );
}

function PlaylistCard({ playlist, channel }: { playlist: Playlist; channel: PublicChannel }) {
  const courseMap = new Map(channel.publishedCourses.map((c) => [c.id, c]));
  const videoMap = new Map(channel.publishedVideos.map((v) => [v.id, v]));

  return (
    <div className="flex flex-col rounded-[22px] border border-line bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent">
          <Layers className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="rounded-full bg-panel px-2.5 py-1 text-[12px] font-medium text-soft">
          {playlist.items.length} {playlist.items.length === 1 ? "item" : "items"}
        </span>
      </div>

      <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.015em] text-ink">{playlist.title}</h3>
      {playlist.description ? (
        <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.55] text-soft">{playlist.description}</p>
      ) : null}

      {playlist.items.length > 0 ? (
        <ol className="mt-4 space-y-2 border-t border-[#eceef2] pt-3.5">
          {playlist.items.slice(0, 4).map((item, idx) => {
            const isVideo = item.itemType === "video";
            const resolvedTitle = isVideo
              ? videoMap.get(item.itemId)?.title ?? "Interactive Video"
              : courseMap.get(item.itemId)?.title ?? "Course";
            const href = isVideo
              ? `/videos/${encodeURIComponent(item.itemId)}`
              : `/courses/${encodeURIComponent(item.itemId)}`;
            return (
              <li key={item.id}>
                <Link
                  href={href}
                  className="flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] text-soft transition-colors hover:bg-panel hover:text-accent"
                >
                  <span className="font-mono text-[11px] text-faint">{idx + 1}.</span>
                  <span className="truncate font-medium text-ink">{resolvedTitle}</span>
                  <span className="ml-auto shrink-0 rounded bg-panel px-1.5 py-0.5 text-[10px] uppercase text-faint">
                    {isVideo ? "Video" : "Course"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      ) : null}
    </div>
  );
}

function EmptyTabState({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof BookOpen;
  title: string;
  body: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-[24px] bg-panel px-6 py-16 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-white text-accent">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-2 max-w-[460px] text-[15px] leading-[1.6] text-soft text-balance">{body}</p>
    </div>
  );
}

function DrawnCourseThumb({ title, subtitle }: { title: string; subtitle?: string | null }) {
  const words = title.trim().split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length), 1);
  const size = Math.min(7.6, 82 / longest);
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

function normalizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://${trimmed}`;
}

function extractPollOptions(poll: Record<string, unknown> | null): string[] {
  if (!poll) return [];
  const raw = poll.options;
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object" && "label" in item) return String((item as { label: unknown }).label);
      if (item && typeof item === "object" && "text" in item) return String((item as { text: unknown }).text);
      return "";
    })
    .filter(Boolean);
}
