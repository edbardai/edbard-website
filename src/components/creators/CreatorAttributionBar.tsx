"use client";

import { useState } from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { SubscribeButton } from "@/components/creators/SubscribeButton";
import { channelHref, formatCount, initialsFor, resolveMediaUrl, safeAccentColor } from "@/lib/creators-api";

export function CreatorAttributionBar({
  channelId,
  handle,
  displayName,
  avatarUrl,
  accentColor,
  verified = false,
  subscriberCount = 0,
  initialSubscribed = false,
}: {
  channelId?: string | null;
  handle?: string | null;
  displayName: string;
  avatarUrl?: string | null;
  accentColor?: string | null;
  verified?: boolean;
  subscriberCount?: number | null;
  initialSubscribed?: boolean;
}) {
  const [liveCount, setLiveCount] = useState(subscriberCount ?? 0);
  const resolvedAvatar = resolveMediaUrl(avatarUrl);
  const accent = safeAccentColor(accentColor);
  const href = handle ? channelHref(handle) : null;

  const avatarEl = (
    <div className="size-11 shrink-0 overflow-hidden rounded-full border border-line bg-panel">
      {resolvedAvatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={resolvedAvatar} alt={displayName} className="size-full object-cover" />
      ) : (
        <div
          className="grid size-full place-items-center text-[14px] font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          {initialsFor(displayName)}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        {href ? <Link href={href}>{avatarEl}</Link> : avatarEl}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            {href ? (
              <Link
                href={href}
                className="truncate text-[16px] font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-accent"
              >
                {displayName}
              </Link>
            ) : (
              <span className="truncate text-[16px] font-semibold tracking-[-0.01em] text-ink">{displayName}</span>
            )}
            {verified ? (
              <BadgeCheck className="size-4 shrink-0 text-accent" strokeWidth={2.2} aria-label="Verified Educator" />
            ) : null}
          </div>
          <p className="truncate text-[13px] text-faint">
            {[
              handle ? `@${handle.replace(/^@/, "")}` : null,
              channelId ? `${formatCount(liveCount)} ${liveCount === 1 ? "subscriber" : "subscribers"}` : "EdBard Educator",
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </div>

      {channelId ? (
        <SubscribeButton
          channelId={channelId}
          channelName={displayName}
          initialSubscribed={initialSubscribed}
          initialSubscriberCount={liveCount}
          onCountChange={setLiveCount}
          size="sm"
        />
      ) : null}
    </div>
  );
}
