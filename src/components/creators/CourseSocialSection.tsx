"use client";

import { useEffect, useState } from "react";
import { CreatorAttributionBar } from "@/components/creators/CreatorAttributionBar";
import { SocialActionBar } from "@/components/creators/SocialActionBar";
import { CommentsSection } from "@/components/creators/CommentsSection";
import { fetchPublicChannelClient, type PublicChannel } from "@/lib/creators-api";

export function CourseSocialSection({
  courseId,
  courseTitle,
  channelId,
  channelHandle,
  channelName,
  channelAvatarUrl,
  channelVerified,
  subscriberCount,
  likeCount = 0,
  commentsEnabled = true,
}: {
  courseId: string;
  courseTitle: string;
  channelId?: string | null;
  channelHandle?: string | null;
  channelName?: string | null;
  channelAvatarUrl?: string | null;
  channelVerified?: boolean | null;
  subscriberCount?: number | null;
  likeCount?: number | null;
  commentsEnabled?: boolean | null;
}) {
  const [channel, setChannel] = useState<PublicChannel | null>(null);

  useEffect(() => {
    if (!channelHandle) return;
    let active = true;
    fetchPublicChannelClient(channelHandle).then((ch) => {
      if (active && ch) setChannel(ch);
    });
    return () => {
      active = false;
    };
  }, [channelHandle]);

  const resolvedChannelId = channel?.id ?? channelId;
  const resolvedHandle = channel?.handle ?? channelHandle;
  const resolvedName = channel?.displayName ?? channelName ?? "Edbard";
  const resolvedAvatar = channel?.avatarUrl ?? channelAvatarUrl;
  const resolvedVerified = Boolean(channel?.verifiedBadge ?? channelVerified);
  const resolvedSubCount = channel?.stats.subscriberCount ?? subscriberCount ?? 0;

  return (
    <div className="mt-8">
      {/* Creator Attribution + Social Actions */}
      <div className="flex flex-col gap-4 rounded-[22px] border border-line bg-panel/60 p-4 sm:p-5">
        <CreatorAttributionBar
          channelId={resolvedChannelId}
          handle={resolvedHandle}
          displayName={resolvedName}
          avatarUrl={resolvedAvatar}
          accentColor={channel?.accentColor}
          verified={resolvedVerified}
          subscriberCount={resolvedSubCount}
          initialSubscribed={channel?.isSubscribed ?? false}
        />
        <div className="border-t border-line pt-4">
          <SocialActionBar
            targetType="course"
            targetId={courseId}
            targetTitle={courseTitle}
            initialLikeCount={likeCount ?? 0}
          />
        </div>
      </div>

      {/* Threaded Comments */}
      <CommentsSection
        targetType="course"
        targetId={courseId}
        commentsEnabled={commentsEnabled ?? true}
        creatorName={resolvedName}
      />
    </div>
  );
}
