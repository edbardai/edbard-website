"use client";

import { useEffect } from "react";
import { Sparkles, X } from "lucide-react";
import { APP_URL, pillDark, pillLight } from "@/components/site/chrome";

export function SignInPromptModal({
  open,
  actionLabel,
  onClose,
}: {
  open: boolean;
  actionLabel: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-prompt-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-[24px] border border-line bg-white p-6 shadow-[0_24px_64px_-24px_rgba(15,17,21,0.35)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-faint transition-colors hover:bg-panel hover:text-ink"
        >
          <X className="size-4" strokeWidth={2} />
        </button>

        <span className="grid size-12 place-items-center rounded-2xl bg-accent-wash text-accent">
          <Sparkles className="size-5" strokeWidth={1.75} aria-hidden />
        </span>

        <h3 id="signin-prompt-title" className="mt-5 text-[22px] font-semibold tracking-[-0.025em] text-ink">
          Sign in to {actionLabel}
        </h3>
        <p className="mt-2 text-[15px] leading-[1.6] text-soft">
          Join Edbard free to subscribe to verified educators, like interactive lectures, ask timestamped questions, and track your learning across web and mobile.
        </p>

        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <a href={APP_URL} className={`${pillDark} h-11 flex-1 px-5 text-[15px]`}>
            Continue to Edbard
          </a>
          <button type="button" onClick={onClose} className={`${pillLight} h-11 px-5 text-[15px]`}>
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
