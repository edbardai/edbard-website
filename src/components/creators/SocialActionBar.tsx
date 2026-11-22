"use client";

import { useState, useSyncExternalStore } from "react";
import { Bookmark, Check, Flag, Heart, Share2 } from "lucide-react";
import { formatCount, getStoredAuthToken, toggleLikeRemote } from "@/lib/creators-api";
import { SignInPromptModal } from "@/components/creators/SignInPromptModal";
import { ReportModal } from "@/components/creators/ReportModal";

const BOOKMARK_STORAGE_KEY = "edbard_saved_items_v1";
const bookmarkListeners = new Set<() => void>();

function subscribeBookmarks(cb: () => void) {
  bookmarkListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === BOOKMARK_STORAGE_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    bookmarkListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function readBookmarkFlag(storageKey: string): boolean {
  try {
    const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw) as string[];
    return Array.isArray(list) && list.includes(storageKey);
  } catch {
    return false;
  }
}

export function SocialActionBar({
  targetType,
  targetId,
  targetTitle,
  initialLikeCount = 0,
  currentTimestampMs,
}: {
  targetType: "course" | "video" | "lesson";
  targetId: string;
  targetTitle: string;
  initialLikeCount?: number;
  currentTimestampMs?: number | null;
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.max(0, initialLikeCount));
  const [likeBusy, setLikeBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const storageKey = `${targetType}:${targetId}`;
  const saved = useSyncExternalStore(
    subscribeBookmarks,
    () => readBookmarkFlag(storageKey),
    () => false,
  );

  async function handleLike() {
    const token = getStoredAuthToken();
    if (!token) {
      setSignInOpen(true);
      return;
    }
    if (likeBusy) return;
    setLikeBusy(true);
    const prevLiked = liked;
    const prevCount = likeCount;
    setLiked(!prevLiked);
    setLikeCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);
    try {
      await toggleLikeRemote(targetType, targetId, !prevLiked, token);
    } catch {
      setLiked(prevLiked);
      setLikeCount(prevCount);
    } finally {
      setLikeBusy(false);
    }
  }

  function handleBookmark() {
    const next = !saved;
    try {
      const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const set = new Set(Array.isArray(list) ? list : []);
      if (next) set.add(storageKey);
      else set.delete(storageKey);
      window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify([...set]));
      bookmarkListeners.forEach((fn) => fn());
    } catch {
      // ignore
    }
  }

  async function handleShare() {
    const url = new URL(window.location.href);
    if (typeof currentTimestampMs === "number" && currentTimestampMs > 1000) {
      url.searchParams.set("t", String(Math.floor(currentTimestampMs / 1000)));
    }
    const shareUrl = url.toString();
    try {
      if (navigator.share) {
        await navigator.share({ title: targetTitle, url: shareUrl });
        return;
      }
    } catch {
      // fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleLike}
          disabled={likeBusy}
          aria-pressed={liked}
          className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors ${
            liked
              ? "border-red/25 bg-red-wash text-red"
              : "border-line bg-white text-ink hover:bg-panel"
          }`}
        >
          <Heart className={`size-4 ${liked ? "fill-current" : ""}`} strokeWidth={1.85} aria-hidden />
          <span>{formatCount(likeCount)}</span>
        </button>

        <button
          type="button"
          onClick={handleBookmark}
          aria-pressed={saved}
          className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors ${
            saved
              ? "border-accent/30 bg-accent-wash text-accent"
              : "border-line bg-white text-ink hover:bg-panel"
          }`}
        >
          <Bookmark className={`size-4 ${saved ? "fill-current" : ""}`} strokeWidth={1.85} aria-hidden />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[14px] font-medium text-ink transition-colors hover:bg-panel"
        >
          {copied ? (
            <>
              <Check className="size-4 text-green" strokeWidth={2.2} aria-hidden />
              <span>Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="size-4 text-soft" strokeWidth={1.85} aria-hidden />
              <span>Share</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setReportOpen(true)}
          aria-label={`Report ${targetType}`}
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[14px] font-medium text-soft transition-colors hover:bg-panel hover:text-ink"
        >
          <Flag className="size-4" strokeWidth={1.75} aria-hidden />
          <span className="hidden sm:inline">Report</span>
        </button>
      </div>

      <SignInPromptModal
        open={signInOpen}
        actionLabel={`like this ${targetType}`}
        onClose={() => setSignInOpen(false)}
      />

      <ReportModal
        open={reportOpen}
        targetType={targetType}
        targetId={targetId}
        targetLabel={targetType}
        onClose={() => setReportOpen(false)}
      />
    </>
  );
}
