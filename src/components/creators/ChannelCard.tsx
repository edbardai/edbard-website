import Link from "next/link";
import { BadgeCheck, BookOpen, PlaySquare, Users } from "lucide-react";
import {
  channelHref,
  formatCount,
  initialsFor,
  resolveMediaUrl,
  safeAccentColor,
  type PublicChannelSummary,
} from "@/lib/creators-api";

export function ChannelCard({ channel }: { channel: PublicChannelSummary }) {
  const accent = safeAccentColor(channel.accentColor);
  const avatar = resolveMediaUrl(channel.avatarUrl);
  const banner = resolveMediaUrl(channel.bannerUrl);

  return (
    <Link
      href={channelHref(channel.handle)}
      className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cfd3dc] hover:shadow-[0_18px_44px_-28px_rgba(15,17,21,0.28)]"
    >
      {/* Banner Preview */}
      <div
        className="relative aspect-[16/5] w-full overflow-hidden bg-panel"
        style={
          banner
            ? undefined
            : {
                background: `linear-gradient(125deg, ${accent} 0%, #0f172a 100%)`,
              }
        }
      >
        {banner ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={banner}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex size-full items-end justify-end overflow-hidden p-4" aria-hidden>
            <span
              className="pointer-events-none absolute -right-8 -top-10 size-40 rounded-full opacity-25 blur-2xl"
              style={{ background: "#ffffff" }}
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">
              @{channel.handle}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-0">
        {/* Overlapping Avatar */}
        <div className="-mt-7 flex items-end justify-between gap-3">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-sm ring-1 ring-line">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt={channel.displayName} loading="lazy" className="size-full object-cover" />
            ) : (
              <div
                className="grid size-full place-items-center text-[17px] font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                {initialsFor(channel.displayName)}
              </div>
            )}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-panel px-2.5 py-1 text-[12px] font-medium text-soft">
            <Users className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
            {formatCount(channel.subscriberCount)}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <h3 className="truncate text-[18px] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
            {channel.displayName}
          </h3>
          {channel.verifiedBadge ? (
            <BadgeCheck className="size-[18px] shrink-0 text-accent" strokeWidth={2} aria-label="Verified Educator" />
          ) : null}
        </div>
        <p className="text-[13px] text-faint">@{channel.handle}</p>

        {channel.tagline ? (
          <p className="mt-2.5 line-clamp-2 text-[14px] leading-[1.55] text-soft">{channel.tagline}</p>
        ) : null}

        {channel.subjects.length > 0 ? (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {channel.subjects.slice(0, 3).map((subj) => (
              <span
                key={subj}
                className="rounded-full bg-panel px-2.5 py-0.5 text-[12px] font-medium text-soft"
              >
                {subj}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex items-center gap-4 border-t border-[#eceef2] pt-3.5 text-[13px] text-soft">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
            {channel.courseCount} {channel.courseCount === 1 ? "course" : "courses"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <PlaySquare className="size-3.5 text-faint" strokeWidth={1.75} aria-hidden />
            {channel.videoCount} {channel.videoCount === 1 ? "video" : "videos"}
          </span>
        </div>
      </div>
    </Link>
  );
}
