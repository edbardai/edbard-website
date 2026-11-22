"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, BellOff, BellRing, Check, ChevronDown } from "lucide-react";
import { pillDark, pillLight } from "@/components/site/chrome";
import {
  fetchViewerChannelState,
  formatCount,
  getStoredAuthToken,
  subscribeToChannel,
  unsubscribeFromChannel,
} from "@/lib/creators-api";
import { SignInPromptModal } from "@/components/creators/SignInPromptModal";

type NotifyLevel = "all" | "personalized" | "highlights" | "none";

const NOTIFY_OPTIONS: { value: "all" | "personalized" | "none"; label: string; desc: string; icon: typeof Bell }[] = [
  { value: "all", label: "All notifications", desc: "Every new course and interactive lecture", icon: BellRing },
  { value: "personalized", label: "Highlights", desc: "Occasional featured releases", icon: Bell },
  { value: "none", label: "None", desc: "No push or email alerts", icon: BellOff },
];

export function SubscribeButton({
  channelId,
  channelName,
  initialSubscribed = false,
  initialSubscriberCount = 0,
  showCount = false,
  onCountChange,
  size = "md",
}: {
  channelId: string;
  channelName: string;
  initialSubscribed?: boolean;
  initialSubscriberCount?: number;
  showCount?: boolean;
  onCountChange?: (nextCount: number) => void;
  size?: "sm" | "md";
}) {
  const [subscribed, setSubscribed] = useState(initialSubscribed);
  const [count, setCount] = useState(initialSubscriberCount);
  const [notifyLevel, setNotifyLevel] = useState<NotifyLevel>("personalized");
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = getStoredAuthToken();
    if (!token || !channelId) return;
    let active = true;
    fetchViewerChannelState(channelId, token).then((state) => {
      if (!active || !state) return;
      setSubscribed(state.isSubscribed);
      setCount(state.subscriberCount);
      onCountChange?.(state.subscriberCount);
      if (state.notifyLevel === "all" || state.notifyLevel === "highlights" || state.notifyLevel === "none") {
        setNotifyLevel(state.notifyLevel);
      }
    });
    return () => {
      active = false;
    };
  }, [channelId, onCountChange]);

  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("mousedown", onOutside);
    return () => window.removeEventListener("mousedown", onOutside);
  }, [menuOpen]);

  async function handleSubscribe() {
    const token = getStoredAuthToken();
    if (!token) {
      setSignInOpen(true);
      return;
    }
    setBusy(true);
    const prevSub = subscribed;
    const prevCount = count;
    const nextCount = prevSub ? Math.max(0, prevCount - 1) : prevCount + 1;
    setSubscribed(!prevSub);
    setCount(nextCount);
    onCountChange?.(nextCount);
    try {
      if (prevSub) {
        await unsubscribeFromChannel(channelId, token);
      } else {
        const res = await subscribeToChannel(channelId, notifyLevel, token);
        if (res) {
          setCount(res.subscriberCount);
          onCountChange?.(res.subscriberCount);
        }
      }
    } catch {
      setSubscribed(prevSub);
      setCount(prevCount);
      onCountChange?.(prevCount);
    } finally {
      setBusy(false);
    }
  }

  async function handleNotifyChange(level: NotifyLevel) {
    const token = getStoredAuthToken();
    setNotifyLevel(level);
    setMenuOpen(false);
    if (!token) {
      setSignInOpen(true);
      return;
    }
    try {
      await subscribeToChannel(channelId, level, token);
    } catch {
      // keep selected level optimistic
    }
  }

  const hClass = size === "sm" ? "h-9 px-4 text-[14px]" : "h-11 px-5 text-[15px]";
  const ActiveBell = NOTIFY_OPTIONS.find((o) => o.value === notifyLevel)?.icon ?? Bell;

  return (
    <>
      <div className="relative inline-flex items-center gap-1.5" ref={menuRef}>
        {subscribed ? (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => setMenuOpen((v) => !v)}
              className={`${pillLight} ${hClass} border border-line disabled:opacity-60`}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              <ActiveBell className="size-4 text-ink" strokeWidth={1.75} aria-hidden />
              <span>Subscribed</span>
              {showCount ? <span className="text-faint">· {formatCount(count)}</span> : null}
              <ChevronDown className="size-4 text-faint" strokeWidth={2} aria-hidden />
            </button>
            {menuOpen ? (
              <div
                role="menu"
                className="absolute right-0 top-full z-30 mt-2 w-64 rounded-2xl border border-line bg-white p-1.5 shadow-[0_18px_48px_-16px_rgba(15,17,21,0.22)]"
              >
                <p className="px-3 py-1.5 text-[12px] font-medium text-faint">Notifications</p>
                {NOTIFY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="menuitem"
                    onClick={() => handleNotifyChange(opt.value)}
                    className="flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-panel"
                  >
                    <opt.icon className="mt-0.5 size-4 shrink-0 text-soft" strokeWidth={1.75} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium text-ink">{opt.label}</span>
                      <span className="block text-[12px] text-faint">{opt.desc}</span>
                    </span>
                    {notifyLevel === opt.value ? (
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.2} aria-hidden />
                    ) : null}
                  </button>
                ))}
                <div className="my-1.5 border-t border-line" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    handleSubscribe();
                  }}
                  className="flex w-full items-center justify-center rounded-xl px-3 py-2 text-[14px] font-medium text-red transition-colors hover:bg-red-wash"
                >
                  Unsubscribe
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={handleSubscribe}
            className={`${pillDark} ${hClass} disabled:opacity-60`}
          >
            <span>Subscribe</span>
            {showCount ? <span className="text-white/70">· {formatCount(count)}</span> : null}
          </button>
        )}
      </div>

      <SignInPromptModal
        open={signInOpen}
        actionLabel={`subscribe to ${channelName}`}
        onClose={() => setSignInOpen(false)}
      />
    </>
  );
}
