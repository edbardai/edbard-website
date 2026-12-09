import type { BoardLesson } from "@/lib/board-types";

/** Public Edbard API base URL (client- and server-safe, no next/cache import). */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://edbard-server-281006103507.us-central1.run.app").replace(/\/$/, "");

const LEVELS: Record<string, string> = {
  school: "School",
  undergraduate: "College",
  postgraduate: "Postgraduate",
  professional: "Self-learner",
};
const LANGUAGES: Record<string, string> = {
  en: "English",
  ml: "Malayalam",
  hi: "Hindi",
  ta: "Tamil",
  te: "Telugu",
  kn: "Kannada",
  ar: "Arabic",
};

export const creatorLevelLabel = (id: string | null | undefined) =>
  id ? (LEVELS[id] ?? id.charAt(0).toUpperCase() + id.slice(1)) : null;

export const creatorLanguageLabel = (id: string | null | undefined) => {
  const key = id?.trim().toLowerCase();
  if (!key || key === "en" || key === "english") return null;
  return LANGUAGES[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
};

/* ---------------------------------- Types ---------------------------------- */

export type PublicChannelSummary = {
  id: string;
  handle: string;
  displayName: string;
  tagline: string | null;
  avatarUrl: string | null;
  bannerUrl: string | null;
  accentColor: string;
  subjects: string[];
  subscriberCount: number;
  verifiedBadge: boolean;
  courseCount: number;
  videoCount: number;
};

export type PublicChannelList = {
  channels: PublicChannelSummary[];
  total: number;
};

export type PublicChannelStats = {
  subscriberCount: number;
  publishedCourses: number;
  publishedVideos: number;
  totalViews: number;
};

export type PublicCreatorCourse = {
  id: string;
  channelId: string | null;
  title: string;
  subject: string | null;
  description: string | null;
  level: string;
  language: string;
  lessonCount: number;
  likeCount: number;
  commentCount: number;
  viewCount: number;
  thumbnailUrl: string | null;
  publishedAt: string | null;
};

export type PublicVideoSummary = {
  id: string;
  channelId: string | null;
  channelHandle: string | null;
  channelName: string | null;
  channelVerified: boolean;
  title: string;
  description: string | null;
  subject: string | null;
  language: string;
  durationMs: number | null;
  likeCount: number;
  commentCount: number;
  viewCount: number;
  commentsEnabled: boolean;
  thumbnailUrl: string | null;
  publishedAt: string | null;
};

export type PublicVideoList = {
  videos: PublicVideoSummary[];
  total: number;
};

export type PlaylistItem = {
  id: string;
  itemType: "course" | "video" | string;
  itemId: string;
  position: number;
  addedAt: string;
};

export type Playlist = {
  id: string;
  channelId: string;
  title: string;
  description: string | null;
  visibility: string;
  items: PlaylistItem[];
  createdAt: string;
  updatedAt: string;
};

export type CommunityPost = {
  id: string;
  channelId: string;
  body: string;
  poll: Record<string, unknown> | null;
  attachmentUrl: string | null;
  likeCount: number;
  pinned: boolean;
  createdAt: string;
};

export type PublicChannel = {
  id: string;
  handle: string;
  displayName: string;
  tagline: string | null;
  bio: string | null;
  avatarUrl: string | null;
  bannerUrl: string | null;
  accentColor: string;
  subjects: string[];
  socialLinks: Record<string, string> | null;
  verifiedBadge: boolean;
  verificationStatus: string;
  stats: PublicChannelStats;
  featuredCourses: PublicCreatorCourse[];
  publishedCourses: PublicCreatorCourse[];
  publishedVideos: PublicVideoSummary[];
  playlists: Playlist[];
  communityPosts: CommunityPost[];
  isSubscribed: boolean;
  createdAt?: string | null;
};

export type ViewerChannelState = {
  channelId: string;
  isSubscribed: boolean;
  notifyLevel: "all" | "personalized" | "highlights" | "none" | string | null;
  subscriberCount: number;
};

export type SocialComment = {
  id: string;
  studentId: number;
  authorName: string;
  authorAvatarUrl: string | null;
  targetType: string;
  targetId: string;
  parentId: string | null;
  body: string;
  sceneId: string | null;
  timestampMs: number | null;
  likeCount: number;
  pinned: boolean;
  hearted: boolean;
  hidden: boolean;
  editedAt: string | null;
  createdAt: string;
  isCreator?: boolean;
  replies: SocialComment[];
};

export type CommentList = {
  comments: SocialComment[];
  total: number;
};

export type SocialTargetType = "course" | "lesson" | "video" | "comment";

/* --------------------------------- Helpers --------------------------------- */

/** Resolve relative `/public/...` API URLs against `API_URL`; leave absolute URLs intact. */
export function resolveMediaUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:")) {
    return trimmed;
  }
  return `${API_URL}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
}

export function cleanHandle(raw: string): string {
  return decodeURIComponent(raw).trim().replace(/^@+/, "").toLowerCase();
}

export function channelHref(handle: string): string {
  return `/c/${encodeURIComponent(handle.replace(/^@+/, ""))}/`;
}

export function formatCount(value: number | null | undefined): string {
  const n = Math.max(0, Number(value ?? 0) || 0);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, "")}K`;
  return String(n);
}

export function formatTimestamp(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function formatRelativeDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  const diffMo = Math.floor(diffDay / 30);
  if (diffMo < 12) return `${diffMo}mo ago`;
  const diffYr = Math.floor(diffDay / 365);
  return `${diffYr}y ago`;
}

export function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function safeAccentColor(hex: string | null | undefined): string {
  if (!hex) return "#001E8B";
  return /^#[0-9A-Fa-f]{6}$/.test(hex.trim()) ? hex.trim() : "#001E8B";
}

export function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "E";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ----------------------------- Client Helpers ------------------------------ */

const TOKEN_KEYS = ["edbard_id_token", "firebase_id_token", "edbard_token", "edbard_auth_token"] as const;

/** Reads an optional learner bearer token stored by the EdBard session, if present. */
export function getStoredAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  for (const key of TOKEN_KEYS) {
    try {
      const value = window.localStorage.getItem(key);
      if (value && value.trim()) return value.trim();
    } catch {
      // ignore storage errors
    }
  }
  return null;
}

function authHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

export async function fetchPublicVideoBoardClient(videoId: string): Promise<BoardLesson | null> {
  try {
    const res = await fetch(`${API_URL}/public/videos/${encodeURIComponent(videoId)}/board`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const raw = (await res.json()) as Record<string, unknown>;
    // Endpoint returns rewritten BoardLesson directly (or occasionally wrapped in { lesson })
    const lesson = (raw.lesson && typeof raw.lesson === "object" ? raw.lesson : raw) as BoardLesson;
    if (!lesson || !Array.isArray(lesson.scenes)) return null;
    return lesson;
  } catch {
    return null;
  }
}

export async function fetchPublicChannelClient(rawHandle: string): Promise<PublicChannel | null> {
  const handle = cleanHandle(rawHandle);
  if (!handle) return null;
  try {
    const res = await fetch(`${API_URL}/public/channels/@${encodeURIComponent(handle)}`);
    return res.ok ? ((await res.json()) as PublicChannel) : null;
  } catch {
    return null;
  }
}

export async function fetchViewerChannelState(channelId: string, token: string): Promise<ViewerChannelState | null> {
  try {
    const res = await fetch(`${API_URL}/channels/${encodeURIComponent(channelId)}/viewer-state`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok ? ((await res.json()) as ViewerChannelState) : null;
  } catch {
    return null;
  }
}

export async function subscribeToChannel(
  channelId: string,
  notifyLevel: "all" | "personalized" | "highlights" | "none",
  token: string,
): Promise<ViewerChannelState | null> {
  const wireLevel = notifyLevel === "highlights" ? "personalized" : notifyLevel;
  const res = await fetch(`${API_URL}/channels/${encodeURIComponent(channelId)}/subscribe`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ notifyLevel: wireLevel }),
  });
  if (!res.ok) throw new Error("Failed to subscribe");
  return res.status === 204 ? null : ((await res.json()) as ViewerChannelState);
}

export async function unsubscribeFromChannel(channelId: string, token: string): Promise<void> {
  const res = await fetch(`${API_URL}/channels/${encodeURIComponent(channelId)}/subscribe`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to unsubscribe");
}

export async function toggleLikeRemote(
  targetType: SocialTargetType,
  targetId: string,
  shouldLike: boolean,
  token: string,
): Promise<void> {
  const url = shouldLike
    ? `${API_URL}/social/likes`
    : `${API_URL}/social/likes?${new URLSearchParams({ targetType, targetId })}`;
  const res = await fetch(url, {
    method: shouldLike ? "POST" : "DELETE",
    headers: shouldLike ? authHeaders(token) : { Authorization: `Bearer ${token}` },
    body: shouldLike ? JSON.stringify({ targetType, targetId }) : undefined,
  });
  if (!res.ok) throw new Error("Failed to update like");
}

export async function fetchPublicCommentsClient(params: {
  targetType: "course" | "lesson" | "video";
  targetId: string;
  sort?: "top" | "newest";
  limit?: number;
  offset?: number;
}): Promise<CommentList> {
  const qs = new URLSearchParams({
    targetType: params.targetType,
    targetId: params.targetId,
    sort: params.sort ?? "top",
    limit: String(params.limit ?? 30),
    offset: String(params.offset ?? 0),
  });
  const res = await fetch(`${API_URL}/public/social/comments?${qs}`, { cache: "no-store" });
  if (!res.ok) return { comments: [], total: 0 };
  return (await res.json()) as CommentList;
}

export async function postCommentRemote(
  payload: {
    targetType: "course" | "lesson" | "video";
    targetId: string;
    parentId?: string | null;
    body: string;
    sceneId?: string | null;
    timestampMs?: number | null;
  },
  token: string,
): Promise<SocialComment> {
  const res = await fetch(`${API_URL}/social/comments`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message ?? "Could not post comment");
  }
  return (await res.json()) as SocialComment;
}

export async function reportContentRemote(
  payload: {
    targetType: "channel" | "course" | "lesson" | "video" | "comment";
    targetId: string;
    reason: string;
    detail?: string;
  },
  token: string,
): Promise<void> {
  const res = await fetch(`${API_URL}/social/reports`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message ?? "Could not submit report");
  }
}
