"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Clock,
  Flag,
  Heart,
  MessageSquare,
  Pin,
  Reply,
  Send,
  ThumbsUp,
} from "lucide-react";
import { pillDark, pillLight } from "@/components/site/chrome";
import {
  fetchPublicCommentsClient,
  formatCount,
  formatRelativeDate,
  formatTimestamp,
  getStoredAuthToken,
  initialsFor,
  postCommentRemote,
  resolveMediaUrl,
  toggleLikeRemote,
  type SocialComment,
} from "@/lib/creators-api";
import { SignInPromptModal } from "@/components/creators/SignInPromptModal";
import { ReportModal } from "@/components/creators/ReportModal";

export function CommentsSection({
  targetType,
  targetId,
  commentsEnabled = true,
  creatorName,
  currentTimestampMs,
  currentSceneId,
  onSeekTimestamp,
}: {
  targetType: "course" | "lesson" | "video";
  targetId: string;
  commentsEnabled?: boolean;
  creatorName?: string | null;
  currentTimestampMs?: number | null;
  currentSceneId?: string | null;
  onSeekTimestamp?: (ms: number) => void;
}) {
  const [sort, setSort] = useState<"top" | "newest">("top");
  const [comments, setComments] = useState<SocialComment[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(commentsEnabled);
  const [body, setBody] = useState("");
  const [attachTimestamp, setAttachTimestamp] = useState(false);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);
  const [signInAction, setSignInAction] = useState<string | null>(null);
  const [reportCommentId, setReportCommentId] = useState<string | null>(null);

  useEffect(() => {
    if (!commentsEnabled) return;
    let active = true;
    fetchPublicCommentsClient({ targetType, targetId, sort, limit: 30, offset: 0 })
      .then((data) => {
        if (!active) return;
        setComments(data.comments ?? []);
        setTotal(data.total ?? data.comments?.length ?? 0);
      })
      .catch(() => {
        if (!active) return;
        setComments([]);
        setTotal(0);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [commentsEnabled, targetType, targetId, sort]);

  async function handlePost(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = body.trim();
    if (!trimmed) return;
    const token = getStoredAuthToken();
    if (!token) {
      setSignInAction("post a comment");
      return;
    }
    setPosting(true);
    setPostError(null);
    try {
      const created = await postCommentRemote(
        {
          targetType,
          targetId,
          body: trimmed,
          timestampMs: attachTimestamp && typeof currentTimestampMs === "number" ? Math.round(currentTimestampMs) : null,
          sceneId: attachTimestamp ? currentSceneId ?? null : null,
        },
        token,
      );
      setComments((prev) => [created, ...prev]);
      setTotal((t) => t + 1);
      setBody("");
      setAttachTimestamp(false);
    } catch (err) {
      setPostError(err instanceof Error ? err.message : "Could not post comment.");
    } finally {
      setPosting(false);
    }
  }

  async function handleReply(parentId: string, replyBody: string) {
    const token = getStoredAuthToken();
    if (!token) {
      setSignInAction("reply to this comment");
      return false;
    }
    const created = await postCommentRemote(
      {
        targetType,
        targetId,
        parentId,
        body: replyBody,
      },
      token,
    );
    setComments((prev) =>
      prev.map((c) => (c.id === parentId ? { ...c, replies: [...(c.replies ?? []), created] } : c)),
    );
    setTotal((t) => t + 1);
    return true;
  }

  if (!commentsEnabled) {
    return (
      <section className="mt-10 rounded-[22px] border border-line bg-panel px-6 py-8 text-center">
        <p className="text-[15px] text-soft">Comments are turned off for this {targetType}.</p>
      </section>
    );
  }

  return (
    <section className="mt-10 border-t border-line pt-8" aria-label="Comments">
      {/* Header + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-ink">
            Discussion
          </h2>
          <span className="rounded-full bg-panel px-2.5 py-0.5 text-[13px] font-medium text-soft">
            {formatCount(total)}
          </span>
        </div>

        <div className="inline-flex rounded-full border border-line bg-panel p-1 text-[13px]">
          {(["top", "newest"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                if (mode !== sort) {
                  setLoading(true);
                  setSort(mode);
                }
              }}
              className={`rounded-full px-3.5 py-1 font-medium capitalize transition-colors ${
                sort === mode ? "bg-white text-ink shadow-xs" : "text-soft hover:text-ink"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Composer */}
      <form onSubmit={handlePost} className="mt-6 rounded-[20px] border border-line bg-white p-4">
        <label htmlFor={`comment-input-${targetId}`} className="sr-only">
          Add a comment or question
        </label>
        <textarea
          id={`comment-input-${targetId}`}
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={2000}
          placeholder={`Ask a question or share a takeaway about this ${targetType}...`}
          className="w-full resize-none bg-transparent text-[15px] leading-[1.55] text-ink outline-none placeholder:text-faint"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#eceef2] pt-3">
          <div>
            {typeof currentTimestampMs === "number" && onSeekTimestamp ? (
              <button
                type="button"
                onClick={() => setAttachTimestamp((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  attachTimestamp
                    ? "border-accent/35 bg-accent-wash text-accent"
                    : "border-line bg-panel text-soft hover:text-ink"
                }`}
              >
                <Clock className="size-3.5" strokeWidth={2} aria-hidden />
                {attachTimestamp
                  ? `Tagged at ${formatTimestamp(currentTimestampMs)}`
                  : `Comment at ${formatTimestamp(currentTimestampMs)}`}
              </button>
            ) : (
              <span className="text-[13px] text-faint">Be kind, curious, and helpful.</span>
            )}
          </div>

          <button
            type="submit"
            disabled={posting || !body.trim()}
            className={`${pillDark} h-9 px-4 text-[14px] disabled:opacity-45`}
          >
            <Send className="size-3.5" strokeWidth={2} aria-hidden />
            {posting ? "Posting..." : "Post"}
          </button>
        </div>
        {postError ? <p className="mt-2 text-[13px] text-red">{postError}</p> : null}
      </form>

      {/* Comments list */}
      <div className="mt-6 space-y-5">
        {loading ? (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="animate-pulse rounded-2xl border border-line bg-panel/60 p-4">
                <div className="h-4 w-40 rounded bg-line" />
                <div className="mt-3 h-3 w-full rounded bg-line" />
                <div className="mt-2 h-3 w-2/3 rounded bg-line" />
              </div>
            ))}
          </div>
        ) : comments.length === 0 ? (
          <div className="rounded-[20px] bg-panel px-6 py-10 text-center">
            <MessageSquare className="mx-auto size-6 text-faint" strokeWidth={1.75} aria-hidden />
            <p className="mt-3 text-[16px] font-semibold text-ink">No comments yet</p>
            <p className="mt-1 text-[14px] text-soft">
              Start the conversation — ask a question or note a favorite moment.
            </p>
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              creatorName={creatorName}
              onSeekTimestamp={onSeekTimestamp}
              onReply={handleReply}
              onRequireSignIn={(action) => setSignInAction(action)}
              onReport={(id) => setReportCommentId(id)}
            />
          ))
        )}
      </div>

      <SignInPromptModal
        open={Boolean(signInAction)}
        actionLabel={signInAction ?? "join the discussion"}
        onClose={() => setSignInAction(null)}
      />

      <ReportModal
        open={Boolean(reportCommentId)}
        targetType="comment"
        targetId={reportCommentId ?? ""}
        targetLabel="comment"
        onClose={() => setReportCommentId(null)}
      />
    </section>
  );
}

function CommentItem({
  comment,
  creatorName,
  isReply = false,
  onSeekTimestamp,
  onReply,
  onRequireSignIn,
  onReport,
}: {
  comment: SocialComment;
  creatorName?: string | null;
  isReply?: boolean;
  onSeekTimestamp?: (ms: number) => void;
  onReply?: (parentId: string, body: string) => Promise<boolean>;
  onRequireSignIn: (action: string) => void;
  onReport: (commentId: string) => void;
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(comment.likeCount);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyBody, setReplyBody] = useState("");
  const [replyBusy, setReplyBusy] = useState(false);
  const [showReplies, setShowReplies] = useState(true);

  const avatar = resolveMediaUrl(comment.authorAvatarUrl);
  const isCreatorAuthor =
    Boolean(comment.isCreator) ||
    Boolean(creatorName && comment.authorName.trim().toLowerCase() === creatorName.trim().toLowerCase());

  async function handleLikeComment() {
    const token = getStoredAuthToken();
    if (!token) {
      onRequireSignIn("like comments");
      return;
    }
    const prev = liked;
    const prevCount = likeCount;
    setLiked(!prev);
    setLikeCount(prev ? Math.max(0, prevCount - 1) : prevCount + 1);
    try {
      await toggleLikeRemote("comment", comment.id, !prev, token);
    } catch {
      setLiked(prev);
      setLikeCount(prevCount);
    }
  }

  async function submitReply(e: React.FormEvent) {
    e.preventDefault();
    if (!onReply || !replyBody.trim()) return;
    setReplyBusy(true);
    try {
      const ok = await onReply(comment.id, replyBody.trim());
      if (ok) {
        setReplyBody("");
        setReplyOpen(false);
        setShowReplies(true);
      }
    } finally {
      setReplyBusy(false);
    }
  }

  return (
    <article className={`${isReply ? "pl-3 sm:pl-4" : "rounded-[20px] border border-line bg-white p-4 sm:p-5"}`}>
      {comment.pinned && !isReply ? (
        <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-panel px-2.5 py-0.5 text-[12px] font-medium text-soft">
          <Pin className="size-3 text-accent" strokeWidth={2} aria-hidden />
          Pinned by {creatorName ?? "Creator"}
        </div>
      ) : null}

      <div className="flex items-start gap-3">
        <div className="size-9 shrink-0 overflow-hidden rounded-full border border-line bg-panel">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt={comment.authorName} className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center bg-accent-wash text-[12px] font-semibold text-accent">
              {initialsFor(comment.authorName)}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[14px] font-semibold text-ink">{comment.authorName}</span>
            {isCreatorAuthor ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-wash px-2 py-0.5 text-[11px] font-semibold text-accent">
                <BadgeCheck className="size-3" strokeWidth={2.2} aria-hidden />
                Creator
              </span>
            ) : null}
            <span className="text-[12px] text-faint">
              {formatRelativeDate(comment.createdAt)}
              {comment.editedAt ? " (edited)" : ""}
            </span>
          </div>

          <p className="mt-1.5 whitespace-pre-wrap text-[15px] leading-[1.6] text-ink">
            {typeof comment.timestampMs === "number" ? (
              <button
                type="button"
                onClick={() => onSeekTimestamp?.(comment.timestampMs!)}
                className="mr-2 inline-flex items-center gap-1 rounded-md bg-accent-wash px-2 py-0.5 font-mono text-[12px] font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
                title="Jump board player to this moment"
              >
                {formatTimestamp(comment.timestampMs)}
              </button>
            ) : null}
            {comment.body}
          </p>

          {/* Actions row */}
          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[13px] text-faint">
            <button
              type="button"
              onClick={handleLikeComment}
              className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                liked ? "text-accent" : "hover:text-ink"
              }`}
            >
              <ThumbsUp className={`size-3.5 ${liked ? "fill-current" : ""}`} strokeWidth={1.85} aria-hidden />
              <span>{likeCount > 0 ? formatCount(likeCount) : "Like"}</span>
            </button>

            {comment.hearted ? (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-red-wash px-2 py-0.5 text-[11px] font-medium text-red"
                title={`Hearted by ${creatorName ?? "the creator"}`}
              >
                <Heart className="size-3 fill-current" aria-hidden />
                Creator heart
              </span>
            ) : null}

            {!isReply && onReply ? (
              <button
                type="button"
                onClick={() => setReplyOpen((v) => !v)}
                className="inline-flex items-center gap-1 font-medium hover:text-ink"
              >
                <Reply className="size-3.5" strokeWidth={1.85} aria-hidden />
                Reply
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => onReport(comment.id)}
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              <Flag className="size-3" strokeWidth={1.75} aria-hidden />
              Report
            </button>
          </div>

          {/* Inline Reply Form */}
          {replyOpen ? (
            <form onSubmit={submitReply} className="mt-3 flex flex-col gap-2 rounded-xl bg-panel p-3">
              <textarea
                rows={2}
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                placeholder={`Reply to ${comment.authorName}...`}
                className="w-full resize-none bg-transparent text-[14px] text-ink outline-none placeholder:text-faint"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReplyOpen(false)}
                  className={`${pillLight} h-8 bg-white px-3 text-[13px]`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={replyBusy || !replyBody.trim()}
                  className={`${pillDark} h-8 px-3.5 text-[13px] disabled:opacity-50`}
                >
                  {replyBusy ? "Replying..." : "Reply"}
                </button>
              </div>
            </form>
          ) : null}

          {/* Nested 1-level Replies */}
          {!isReply && comment.replies && comment.replies.length > 0 ? (
            <div className="mt-3 border-l-2 border-[#eceef2] pl-2">
              <button
                type="button"
                onClick={() => setShowReplies((v) => !v)}
                className="mb-2 text-[13px] font-medium text-accent hover:text-brand"
              >
                {showReplies
                  ? `Hide ${comment.replies.length} ${comment.replies.length === 1 ? "reply" : "replies"}`
                  : `View ${comment.replies.length} ${comment.replies.length === 1 ? "reply" : "replies"}`}
              </button>
              {showReplies ? (
                <div className="space-y-3.5 pt-1">
                  {comment.replies.map((reply) => (
                    <CommentItem
                      key={reply.id}
                      comment={reply}
                      creatorName={creatorName}
                      isReply
                      onSeekTimestamp={onSeekTimestamp}
                      onRequireSignIn={onRequireSignIn}
                      onReport={onReport}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
