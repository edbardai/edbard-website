"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Flag, X } from "lucide-react";
import { pillDark, pillLight } from "@/components/site/chrome";
import { getStoredAuthToken, reportContentRemote } from "@/lib/creators-api";
import { SignInPromptModal } from "@/components/creators/SignInPromptModal";

const REASONS = [
  "Inaccurate or misleading educational content",
  "Spam or promotional content",
  "Harassment, hate speech, or abusive language",
  "Copyright or attribution issue",
  "Inappropriate or unsafe content",
] as const;

export function ReportModal({
  open,
  targetType,
  targetId,
  targetLabel,
  onClose,
}: {
  open: boolean;
  targetType: "channel" | "course" | "lesson" | "video" | "comment";
  targetId: string;
  targetLabel?: string;
  onClose: () => void;
}) {
  const [reason, setReason] = useState<string>(REASONS[0]);
  const [detail, setDetail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setError(null);
    setDetail("");
    setReason(REASONS[0]);
    setNeedsSignIn(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  if (needsSignIn) {
    return (
      <SignInPromptModal
        open
        actionLabel="report content"
        onClose={handleClose}
      />
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const token = getStoredAuthToken();
    if (!token) {
      setNeedsSignIn(true);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await reportContentRemote(
        {
          targetType,
          targetId,
          reason,
          detail: detail.trim() || undefined,
        },
        token,
      );
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-[480px] rounded-[24px] border border-line bg-white p-6 shadow-[0_24px_64px_-24px_rgba(15,17,21,0.35)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-faint transition-colors hover:bg-panel hover:text-ink"
        >
          <X className="size-4" strokeWidth={2} />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-green-wash text-green">
              <CheckCircle2 className="size-6" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="mt-4 text-[21px] font-semibold tracking-[-0.02em] text-ink">Report received</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-soft">
              Thank you for helping keep Edbard accurate and welcoming. Our review team will inspect this report.
            </p>
            <button type="button" onClick={handleClose} className={`${pillDark} mt-6 h-11 px-6 text-[15px]`}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex items-center gap-2.5 text-ink">
              <span className="grid size-10 place-items-center rounded-xl bg-red-wash text-red">
                <Flag className="size-4" strokeWidth={2} aria-hidden />
              </span>
              <div>
                <h3 id="report-modal-title" className="text-[20px] font-semibold tracking-[-0.02em]">
                  Report {targetLabel ?? targetType}
                </h3>
                <p className="text-[13px] text-faint">Help us review content that violates community standards.</p>
              </div>
            </div>

            <fieldset className="mt-5 space-y-2">
              <legend className="text-[13px] font-medium text-faint">Select a reason</legend>
              {REASONS.map((item) => (
                <label
                  key={item}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[14px] transition-colors ${
                    reason === item ? "border-accent bg-accent-wash/50 text-ink" : "border-line hover:bg-panel"
                  }`}
                >
                  <input
                    type="radio"
                    name="report-reason"
                    value={item}
                    checked={reason === item}
                    onChange={() => setReason(item)}
                    className="size-4 accent-accent"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </fieldset>

            <div className="mt-4">
              <label htmlFor="report-detail" className="block text-[13px] font-medium text-faint">
                Additional details (optional)
              </label>
              <textarea
                id="report-detail"
                rows={3}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                maxLength={800}
                placeholder="Share context or specific timestamps if relevant..."
                className="mt-1.5 w-full resize-none rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none placeholder:text-mute focus:border-accent"
              />
            </div>

            {error ? <p className="mt-3 text-[13px] text-red">{error}</p> : null}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button type="button" onClick={onClose} className={`${pillLight} h-10 px-4 text-[14px]`}>
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className={`${pillDark} h-10 px-5 text-[14px] disabled:opacity-60`}
              >
                {submitting ? "Submitting..." : "Submit report"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
