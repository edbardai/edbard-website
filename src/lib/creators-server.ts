import { cacheLife } from "next/cache";
import {
  API_URL,
  cleanHandle,
  type PublicChannel,
  type PublicChannelList,
  type PublicVideoList,
  type PublicVideoSummary,
} from "@/lib/creators-api";

export async function getPublicChannels(params: {
  q?: string;
  subject?: string;
  limit?: number;
  offset?: number;
} = {}): Promise<PublicChannelList | null> {
  "use cache";
  cacheLife("minutes");
  const qs = new URLSearchParams();
  if (params.q) qs.set("q", params.q);
  if (params.subject) qs.set("subject", params.subject);
  qs.set("limit", String(params.limit ?? 24));
  if (params.offset) qs.set("offset", String(params.offset));
  try {
    const res = await fetch(`${API_URL}/public/channels?${qs}`);
    return res.ok ? ((await res.json()) as PublicChannelList) : null;
  } catch {
    return null;
  }
}

export async function getPublicChannelByHandle(rawHandle: string): Promise<PublicChannel | null> {
  "use cache";
  cacheLife("minutes");
  const handle = cleanHandle(rawHandle);
  if (!handle) return null;
  try {
    const res = await fetch(`${API_URL}/public/channels/@${encodeURIComponent(handle)}`);
    return res.ok ? ((await res.json()) as PublicChannel) : null;
  } catch {
    return null;
  }
}

export async function getPublicVideos(params: {
  q?: string;
  subject?: string;
  channelId?: string;
  limit?: number;
  offset?: number;
} = {}): Promise<PublicVideoList | null> {
  "use cache";
  cacheLife("minutes");
  const qs = new URLSearchParams();
  if (params.q) qs.set("q", params.q);
  if (params.subject) qs.set("subject", params.subject);
  if (params.channelId) qs.set("channelId", params.channelId);
  qs.set("limit", String(params.limit ?? 12));
  if (params.offset) qs.set("offset", String(params.offset));
  try {
    const res = await fetch(`${API_URL}/public/videos?${qs}`);
    return res.ok ? ((await res.json()) as PublicVideoList) : null;
  } catch {
    return null;
  }
}

export async function getPublicVideo(id: string): Promise<PublicVideoSummary | null> {
  "use cache";
  cacheLife("minutes");
  try {
    const res = await fetch(`${API_URL}/public/videos/${encodeURIComponent(id)}`);
    return res.ok ? ((await res.json()) as PublicVideoSummary) : null;
  } catch {
    return null;
  }
}
