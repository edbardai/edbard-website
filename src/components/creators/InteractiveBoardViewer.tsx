"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import type {
  BoardElement,
  BoardLesson,
  BoardScene,
  BoardStep,
  Checkpoint,
  HighlightStyle,
  Tone,
} from "@/lib/board-types";
import { formatTimestamp, resolveMediaUrl } from "@/lib/creators-api";

/* ---------------------------- Timeline Engine ---------------------------- */

type TimelineStep = {
  index: number;
  sceneIndex: number;
  stepIndexInScene: number;
  scene: BoardScene;
  step: BoardStep;
  startMs: number;
  endMs: number;
  durationMs: number;
  isLastInScene: boolean;
};

type TimelineScene = {
  sceneIndex: number;
  scene: BoardScene;
  startMs: number;
  endMs: number;
  firstStepIndex: number;
};

type BoardSnapshot = {
  elements: BoardElement[];
  highlights: Record<string, HighlightStyle>;
  focusedId: string | null;
};

function buildTimeline(lesson: BoardLesson): {
  steps: TimelineStep[];
  scenes: TimelineScene[];
  totalMs: number;
  combinedUrl: string | null;
} {
  const mainScenes = lesson.scenes.filter((s) => !s.branch);
  const segMap = new Map<string, { offset_ms: number; duration_ms: number }>();
  const combinedMain = lesson.combined_audio?.main;
  if (combinedMain?.segments) {
    for (const seg of combinedMain.segments) {
      segMap.set(`${seg.scene_id}::${seg.step_id}`, {
        offset_ms: seg.offset_ms,
        duration_ms: seg.duration_ms,
      });
    }
  }

  const steps: TimelineStep[] = [];
  const scenes: TimelineScene[] = [];
  let cursor = 0;

  mainScenes.forEach((scene, sceneIndex) => {
    const firstStepIndex = steps.length;
    const sceneStart = cursor;
    const sceneSteps = scene.steps ?? [];

    sceneSteps.forEach((step, stepIndexInScene) => {
      const seg = segMap.get(`${scene.id}::${step.id}`);
      const holdMs = Math.max(0, Math.round((step.hold ?? 0.35) * 1000));
      const audioMs = seg?.duration_ms ?? step.audio?.duration_ms ?? estimateNarrationMs(step.narration);
      const startMs = seg ? seg.offset_ms : cursor;
      const durationMs = Math.max(1200, audioMs + (seg ? 0 : holdMs));
      const endMs = startMs + durationMs;
      cursor = Math.max(cursor, endMs);

      steps.push({
        index: steps.length,
        sceneIndex,
        stepIndexInScene,
        scene,
        step,
        startMs,
        endMs,
        durationMs,
        isLastInScene: stepIndexInScene === sceneSteps.length - 1,
      });
    });

    scenes.push({
      sceneIndex,
      scene,
      startMs: sceneStart,
      endMs: Math.max(sceneStart, cursor),
      firstStepIndex,
    });
  });

  const totalMs = Math.max(combinedMain?.duration_ms ?? 0, cursor, 1000);
  const combinedUrl = resolveMediaUrl(combinedMain?.url);
  return { steps, scenes, totalMs, combinedUrl };
}

function estimateNarrationMs(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2400, Math.min(18_000, words * 360));
}

function computeBoardSnapshot(scene: BoardScene, upToStepIndex: number): BoardSnapshot {
  const order: string[] = [];
  const map = new Map<string, BoardElement>();
  let highlights: Record<string, HighlightStyle> = {};
  let focusedId: string | null = null;

  const limit = Math.min(upToStepIndex, (scene.steps?.length ?? 1) - 1);
  for (let i = 0; i <= limit; i++) {
    const step = scene.steps[i];
    if (!step) continue;
    if (i === limit) {
      highlights = {};
    }
    if (step.camera && "focus" in step.camera) {
      focusedId = step.camera.focus ?? null;
    }
    for (const action of step.actions ?? []) {
      switch (action.op) {
        case "clear": {
          order.length = 0;
          map.clear();
          highlights = {};
          focusedId = null;
          break;
        }
        case "add": {
          if (action.el?.id) {
            if (!map.has(action.el.id)) order.push(action.el.id);
            map.set(action.el.id, { ...action.el });
          }
          break;
        }
        case "update": {
          const targetId = action.id ?? action.el?.id;
          if (targetId && map.has(targetId)) {
            const prev = map.get(targetId)!;
            map.set(targetId, { ...prev, ...(action.props ?? {}), ...(action.el ?? {}), id: targetId });
          }
          break;
        }
        case "remove": {
          const ids = action.ids ?? (action.id ? [action.id] : []);
          for (const id of ids) {
            map.delete(id);
            const idx = order.indexOf(id);
            if (idx >= 0) order.splice(idx, 1);
            if (focusedId === id) focusedId = null;
          }
          break;
        }
        case "highlight": {
          const ids = action.ids ?? (action.id ? [action.id] : []);
          const style: HighlightStyle = action.style ?? "glow";
          for (const id of ids) highlights[id] = style;
          break;
        }
        case "focus": {
          if (action.id) focusedId = action.id;
          break;
        }
        case "unfocus": {
          focusedId = null;
          break;
        }
      }
    }
  }

  return {
    elements: order.map((id) => map.get(id)!).filter(Boolean),
    highlights,
    focusedId,
  };
}

/* ----------------------------- Visual Helpers ----------------------------- */

function toneClasses(tone?: Tone): string {
  switch (tone) {
    case "accent":
      return "text-accent";
    case "muted":
      return "text-faint";
    case "success":
      return "text-green";
    case "warning":
      return "text-amber-700";
    case "danger":
      return "text-red";
    case "info":
      return "text-sky-700";
    default:
      return "text-ink";
  }
}

function calloutClasses(tone?: Tone): string {
  switch (tone) {
    case "success":
      return "border-green/25 bg-green-wash/70 text-ink";
    case "warning":
      return "border-amber-300 bg-amber-50/90 text-ink";
    case "danger":
      return "border-red/25 bg-red-wash/80 text-ink";
    case "info":
    case "accent":
      return "border-accent/25 bg-accent-wash/80 text-ink";
    default:
      return "border-line bg-panel text-ink";
  }
}

function highlightClasses(style?: HighlightStyle): string {
  if (!style) return "";
  switch (style) {
    case "box":
      return "ring-2 ring-accent ring-offset-2 ring-offset-[#fdfdfb]";
    case "pulse":
      return "ring-2 ring-accent/70 bg-accent-wash/40 animate-pulse";
    case "underline":
      return "border-b-2 border-accent pb-1";
    case "mark":
      return "bg-amber-100/80 rounded-xl px-2.5 py-1";
    default:
      return "ring-2 ring-accent/45 shadow-[0_0_24px_-4px_rgba(29,59,196,0.35)]";
  }
}

function slotLayoutClass(slot?: string): string {
  switch (slot) {
    case "title":
    case "top":
    case "bottom":
    case "full":
    case "hero":
      return "col-span-full";
    case "left":
    case "top-left":
    case "bottom-left":
    case "main":
      return "md:col-span-7";
    case "right":
    case "top-right":
    case "bottom-right":
    case "margin":
    case "pinned":
      return "md:col-span-5";
    case "col-1":
    case "col-2":
    case "col-3":
    case "step-1":
    case "step-2":
    case "step-3":
    case "strip-1":
    case "strip-2":
    case "strip-3":
      return "md:col-span-4";
    default:
      return "col-span-full";
  }
}

/* ----------------------------- Element Renderer ----------------------------- */

function BoardElementCard({
  el,
  highlight,
  dimmed,
}: {
  el: BoardElement;
  highlight?: HighlightStyle;
  dimmed: boolean;
}) {
  const mediaUrl = resolveMediaUrl(el.media?.url);
  const baseClass = `${slotLayoutClass(el.slot)} transition-all duration-300 ${
    dimmed ? "opacity-40 scale-[0.99]" : "opacity-100"
  } ${highlightClasses(highlight)}`;

  const kind = el.type.toLowerCase();

  // Heading / Title
  if (kind === "title" || kind === "heading" || el.slot === "title") {
    return (
      <div className={`${baseClass} ${el.align === "center" ? "text-center" : ""}`}>
        <h3
          className={`font-semibold leading-[1.15] tracking-[-0.03em] ${
            el.size === "xl" ? "text-[26px] sm:text-[34px]" : "text-[20px] sm:text-[26px]"
          } ${toneClasses(el.tone)}`}
        >
          {el.text}
        </h3>
        {el.sub ? <p className="mt-1 text-[14px] text-soft sm:text-[15px]">{el.sub}</p> : null}
      </div>
    );
  }

  // Image / Media / Figure
  if (mediaUrl || kind === "image" || kind === "media" || kind === "figure" || kind === "illustration") {
    return (
      <figure
        className={`${baseClass} overflow-hidden rounded-2xl border border-line bg-white ${
          el.frame === "polaroid" ? "p-2.5 shadow-md" : "p-2"
        }`}
      >
        {mediaUrl ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mediaUrl}
              alt={el.text ?? el.sub ?? "Board visual"}
              className={`size-full ${el.fit === "cover" ? "object-cover" : "object-contain"}`}
            />
            {/* Regions spotlight */}
            {el.regions?.map((r) => {
              const activeSpot = el.spot && el.spot === r.id;
              return (
                <div
                  key={r.id}
                  style={{
                    left: `${r.x * 100}%`,
                    top: `${r.y * 100}%`,
                    width: `${r.w * 100}%`,
                    height: `${r.h * 100}%`,
                  }}
                  className={`pointer-events-none absolute rounded-lg border-2 transition-all ${
                    activeSpot ? "border-accent bg-accent/15 shadow-sm" : "border-accent/45 bg-accent/5"
                  }`}
                >
                  {r.label ? (
                    <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-ink px-1.5 py-0.5 text-[10px] font-medium text-white">
                      {r.label}
                    </span>
                  ) : null}
                </div>
              );
            })}
            {/* Callout labels */}
            {el.labels?.map((lbl, idx) => (
              <span
                key={`${lbl.text}-${idx}`}
                style={{ left: `${lbl.x * 100}%`, top: `${lbl.y * 100}%` }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-ink/90 px-2.5 py-0.5 text-[11px] font-medium text-white shadow"
              >
                {lbl.text}
              </span>
            ))}
          </div>
        ) : el.panels && el.panels.length > 0 ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {el.panels.map((p, idx) => {
              const pUrl = resolveMediaUrl(p.media?.url);
              return (
                <div key={idx} className="overflow-hidden rounded-xl border border-line bg-panel p-2">
                  {pUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={pUrl} alt={p.text ?? ""} className="aspect-[16/10] w-full rounded-lg object-contain bg-white" />
                  ) : null}
                  {p.text ? <p className="mt-1.5 text-[13px] font-medium text-ink">{p.text}</p> : null}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid aspect-[16/9] place-items-center rounded-xl bg-panel px-4 text-center text-[13px] text-faint">
            {el.text ?? "Visual diagram"}
          </div>
        )}
        {el.text || el.media?.credit ? (
          <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-soft">
            <span>{el.text}</span>
            {el.media?.credit ? <span className="text-[11px] text-faint">{el.media.credit}</span> : null}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  // Inline SVG diagram
  if (el.svg) {
    return (
      <div className={`${baseClass} overflow-hidden rounded-2xl border border-line bg-white p-4`}>
        {el.text ? <p className="mb-2 text-[13px] font-semibold text-soft">{el.text}</p> : null}
        <div
          className="flex max-h-[260px] items-center justify-center [&>svg]:max-h-[240px] [&>svg]:w-auto"
          dangerouslySetInnerHTML={{ __html: el.svg }}
        />
      </div>
    );
  }

  // Annotated formula / Math
  if (kind === "math" || kind === "formula" || kind === "annotated-formula" || el.tex || el.parts) {
    return (
      <div className={`${baseClass} rounded-2xl border border-accent/20 bg-accent-wash/45 px-5 py-4`}>
        {el.text ? <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.08em] text-accent">{el.text}</p> : null}
        {el.parts && el.parts.length > 0 ? (
          <div className="flex flex-wrap items-end justify-center gap-3 py-1">
            {el.parts.map((part, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className={`font-mono text-[18px] font-semibold sm:text-[22px] ${toneClasses(part.tone)}`}>
                  {part.text}
                </span>
                {part.label ? (
                  <span className="mt-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-soft ring-1 ring-line">
                    {part.label}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="overflow-x-auto text-center font-mono text-[18px] font-semibold text-ink sm:text-[22px]">
            {el.tex ?? el.text}
          </p>
        )}
        {el.sub ? <p className="mt-2 text-center text-[13px] text-soft">{el.sub}</p> : null}
      </div>
    );
  }

  // Code block
  if (kind === "code" || el.code || (el.lines && el.language)) {
    const codeLines = el.lines ?? (el.code ? el.code.split("\n") : []);
    const activeSet = new Set(el.active ?? []);
    return (
      <div className={`${baseClass} overflow-hidden rounded-2xl border border-[#232732] bg-[#13161d] text-white`}>
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[12px] text-white/60">
          <span>{el.text ?? "Code"}</span>
          {el.language ? <span className="font-mono uppercase tracking-wider">{el.language}</span> : null}
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.6]">
          {codeLines.map((line, i) => {
            const isHighlighted = activeSet.has(i) || activeSet.has(i + 1);
            return (
              <div
                key={i}
                className={`flex gap-3 rounded px-2 ${isHighlighted ? "bg-accent/35 text-white" : "text-white/85"}`}
              >
                <span className="w-5 shrink-0 select-none text-right text-white/35">{i + 1}</span>
                <span>{line || " "}</span>
              </div>
            );
          })}
        </pre>
      </div>
    );
  }

  // Table
  if (kind === "table" || (el.headers && el.rows)) {
    return (
      <div className={`${baseClass} overflow-hidden rounded-2xl border border-line bg-white`}>
        {el.text ? <p className="border-b border-line bg-panel px-4 py-2 text-[13px] font-semibold text-ink">{el.text}</p> : null}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            {el.headers ? (
              <thead className="bg-panel/70 text-[12px] font-semibold text-soft">
                <tr>
                  {el.headers.map((h, i) => (
                    <th key={i} className="border-b border-line px-3.5 py-2">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody className="divide-y divide-[#eceef2]">
              {(el.rows ?? []).map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2 text-ink">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Timeline
  if (kind === "timeline" || (el.events && el.events.length > 0)) {
    return (
      <div className={`${baseClass} rounded-2xl border border-line bg-white p-4`}>
        {el.text ? <p className="mb-3 text-[13px] font-semibold text-ink">{el.text}</p> : null}
        <ol className="flex flex-wrap gap-3">
          {(el.events ?? []).map((ev, idx) => (
            <li key={idx} className="flex-1 min-w-[140px] rounded-xl bg-panel px-3.5 py-2.5">
              <span className="block font-mono text-[11px] font-semibold text-accent">{ev.at}</span>
              <span className="mt-0.5 block text-[13px] font-medium text-ink">{ev.label}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  // Graph / Nodes / Flowchart / Tree
  if (el.nodes && el.nodes.length > 0) {
    return (
      <div className={`${baseClass} rounded-2xl border border-line bg-white p-4`}>
        {el.text ? <p className="mb-3 text-[13px] font-semibold text-ink">{el.text}</p> : null}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {el.nodes.map((node, idx) => (
            <div key={node.id} className="flex items-center gap-2">
              <span className="rounded-xl border border-accent/25 bg-accent-wash/60 px-3.5 py-2 text-[13px] font-semibold text-ink">
                {node.label}
              </span>
              {idx < el.nodes!.length - 1 ? <span className="text-faint">→</span> : null}
            </div>
          ))}
        </div>
        {el.edges && el.edges.length > 0 ? (
          <div className="mt-2.5 flex flex-wrap justify-center gap-2">
            {el.edges.map((edge, idx) => (
              <span key={idx} className="rounded-full bg-panel px-2.5 py-0.5 text-[11px] text-soft">
                {edge.from} → {edge.to}
                {edge.label ? `: ${edge.label}` : ""}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  // List / Bullets / Steps
  if (el.items && el.items.length > 0) {
    const visibleItems = typeof el.reveal === "number" ? el.items.slice(0, el.reveal) : el.items;
    return (
      <div className={`${baseClass} rounded-2xl border border-line bg-white p-4`}>
        {el.text ? <p className="mb-2.5 text-[14px] font-semibold text-ink">{el.text}</p> : null}
        <ul className="space-y-2">
          {visibleItems.map((item, idx) => {
            const isActive = el.active?.includes(idx);
            return (
              <li
                key={idx}
                className={`flex items-start gap-2.5 rounded-lg px-2 py-1 text-[14px] leading-[1.5] ${
                  isActive ? "bg-accent-wash font-medium text-ink" : "text-soft"
                }`}
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // Callout / Note / Quote / Card / Default text
  return (
    <div className={`${baseClass} rounded-2xl border px-4 py-3.5 ${calloutClasses(el.tone)}`}>
      {el.text ? (
        <p className={`text-[15px] leading-[1.55] font-medium sm:text-[16px] ${toneClasses(el.tone)}`}>{el.text}</p>
      ) : null}
      {el.sub ? <p className="mt-1 text-[13px] leading-[1.5] text-soft">{el.sub}</p> : null}
      {el.tags && el.tags.length > 0 ? (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {el.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-soft ring-1 ring-line">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ----------------------------- Main Player ----------------------------- */

export function InteractiveBoardViewer({
  lesson,
  accentColor,
  seekRequest,
  onTimeUpdate,
}: {
  lesson: BoardLesson;
  accentColor?: string | null;
  seekRequest?: { ms: number; nonce: number } | null;
  onTimeUpdate?: (ms: number, sceneId: string | null) => void;
}) {
  const { steps, scenes, totalMs, combinedUrl } = useMemo(() => buildTimeline(lesson), [lesson]);

  const [currentMs, setCurrentMs] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Checkpoint interaction state
  const [activeCheckpoint, setActiveCheckpoint] = useState<{ sceneId: string; checkpoint: Checkpoint } | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [dismissedCheckpoints, setDismissedCheckpoints] = useState<Set<string>>(() => new Set());

  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);

  // Locate current step from currentMs
  const currentStepIdx = useMemo(() => {
    if (steps.length === 0) return 0;
    for (let i = steps.length - 1; i >= 0; i--) {
      if (currentMs >= steps[i].startMs) return i;
    }
    return 0;
  }, [steps, currentMs]);

  const currentStep = steps[currentStepIdx] ?? null;

  const snapshot = useMemo(() => {
    if (!currentStep) return { elements: [], highlights: {}, focusedId: null };
    return computeBoardSnapshot(currentStep.scene, currentStep.stepIndexInScene);
  }, [currentStep]);

  // Notify parent of current timestamp + sceneId
  useEffect(() => {
    onTimeUpdate?.(currentMs, currentStep?.scene.id ?? null);
  }, [currentMs, currentStep?.scene.id, onTimeUpdate]);

  // Audio source selection (prefer combined main track; fall back to per-step signed audio URL)
  const activeStepAudioUrl = useMemo(() => {
    if (combinedUrl) return combinedUrl;
    return resolveMediaUrl(currentStep?.step.audio?.url);
  }, [combinedUrl, currentStep?.step.audio?.url]);

  const usingCombinedAudio = Boolean(combinedUrl);

  // Seek helper
  const seekTo = useCallback(
    (targetMs: number, autoPlay?: boolean) => {
      const clamped = Math.max(0, Math.min(totalMs, targetMs));
      setCurrentMs(clamped);
      setActiveCheckpoint(null);
      setSelectedOption(null);

      const audio = audioRef.current;
      if (audio && usingCombinedAudio) {
        try {
          audio.currentTime = clamped / 1000;
        } catch {
          // ignore if metadata not loaded yet
        }
      }
      if (typeof autoPlay === "boolean") setPlaying(autoPlay);
    },
    [totalMs, usingCombinedAudio],
  );

  // Respond to external seek requests (e.g., clicking a comment timestamp like 02:14!)
  useEffect(() => {
    if (!seekRequest) return;
    const frame = requestAnimationFrame(() => {
      seekTo(seekRequest.ms, true);
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [seekRequest, seekTo]);

  // Keep audio element playbackRate & mute synced
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
    audio.playbackRate = speed;
  }, [muted, speed]);

  // Sync audio play/pause with state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeStepAudioUrl) return;
    if (playing) {
      if (usingCombinedAudio && Math.abs(audio.currentTime * 1000 - currentMs) > 450) {
        try {
          audio.currentTime = currentMs / 1000;
        } catch {
          // ignore
        }
      }
      audio.play().catch(() => {
        // Fallback timer still drives playback cleanly even if autoplay is restricted
      });
    } else {
      audio.pause();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, activeStepAudioUrl, usingCombinedAudio]);

  // Playback loop (uses audio clock when playing combined audio, otherwise smooth rAF timer)
  useEffect(() => {
    if (!playing || activeCheckpoint) return;
    lastTickRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(120, Math.max(0, now - lastTickRef.current));
      lastTickRef.current = now;

      const audio = audioRef.current;
      const audioPlaying = Boolean(audio && !audio.paused && !audio.ended && audio.readyState >= 2);

      setCurrentMs((prev) => {
        let next = prev;
        if (usingCombinedAudio && audioPlaying && audio) {
          next = audio.currentTime * 1000;
        } else {
          next = prev + dt * speed;
        }

        // Check if we just crossed the end of a scene with an unanswered checkpoint
        for (const sc of scenes) {
          if (
            sc.scene.checkpoint &&
            !dismissedCheckpoints.has(sc.scene.id) &&
            prev < sc.endMs - 80 &&
            next >= sc.endMs - 80
          ) {
            setPlaying(false);
            setActiveCheckpoint({ sceneId: sc.scene.id, checkpoint: sc.scene.checkpoint });
            setSelectedOption(null);
            return sc.endMs - 50;
          }
        }

        if (next >= totalMs) {
          setPlaying(false);
          return totalMs;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, speed, totalMs, usingCombinedAudio, scenes, activeCheckpoint, dismissedCheckpoints]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  function toggleFullscreen() {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen().catch(() => {});
    }
  }

  function handlePlayToggle() {
    if (activeCheckpoint) {
      setActiveCheckpoint(null);
      setDismissedCheckpoints((prev) => new Set(prev).add(activeCheckpoint.sceneId));
      setPlaying(true);
      return;
    }
    if (currentMs >= totalMs - 100) {
      seekTo(0, true);
    } else {
      setPlaying((p) => !p);
    }
  }

  function stepDelta(delta: number) {
    const targetIdx = Math.max(0, Math.min(steps.length - 1, currentStepIdx + delta));
    const target = steps[targetIdx];
    if (target) seekTo(target.startMs);
  }

  const progressPct = totalMs > 0 ? Math.min(100, Math.max(0, (currentMs / totalMs) * 100)) : 0;
  const barAccent = accentColor && /^#[0-9A-Fa-f]{6}$/.test(accentColor) ? accentColor : "#1d3bc4";

  // Word-level active caption highlight (if `words` exists on current step)
  const stepElapsedSec = currentStep ? Math.max(0, (currentMs - currentStep.startMs) / 1000) : 0;
  const captionWords = currentStep?.step.audio?.words;

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-[24px] border border-line bg-[#0f1115] shadow-[0_24px_60px_-32px_rgba(15,17,21,0.45)]"
    >
      {/* Hidden synchronized audio element */}
      {activeStepAudioUrl ? (
        <audio ref={audioRef} src={activeStepAudioUrl} preload="metadata" />
      ) : null}

      {/* Top Stage Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#151821] px-4 py-2.5 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
            <Sparkles className="size-3 text-sky-300" aria-hidden />
            Interactive Board
          </span>
          <span className="truncate text-[13px] font-medium text-white/85">
            {currentStep
              ? `Scene ${currentStep.sceneIndex + 1}/${scenes.length}: ${currentStep.scene.title}`
              : lesson.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {currentStep?.scene.checkpoint ? (
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setSelectedOption(null);
                setActiveCheckpoint({
                  sceneId: currentStep.scene.id,
                  checkpoint: currentStep.scene.checkpoint!,
                });
              }}
              className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-[12px] font-medium text-amber-200 transition-colors hover:bg-amber-400/25"
            >
              <HelpCircle className="size-3.5" aria-hidden />
              Quick check
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setTranscriptOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors ${
              transcriptOpen ? "bg-white text-ink" : "bg-white/10 text-white/85 hover:bg-white/15"
            }`}
          >
            <ListVideo className="size-3.5" aria-hidden />
            <span className="hidden sm:inline">Scenes &amp; transcript</span>
          </button>
        </div>
      </div>

      {/* Interactive 16:9 Whiteboard Stage + Optional Side Drawer */}
      <div className={`grid ${transcriptOpen ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "grid-cols-1"}`}>
        <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#fdfdfb] sm:aspect-[16/9]">
          {/* Subtle dot grid whiteboard surface */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage: "radial-gradient(#d8dce6 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Stage content */}
          <div className="relative z-10 flex-1 overflow-y-auto p-5 sm:p-8">
            {snapshot.elements.length > 0 ? (
              <div className="mx-auto grid max-w-[920px] grid-cols-1 gap-4 md:grid-cols-12">
                {snapshot.elements.map((el) => (
                  <BoardElementCard
                    key={el.id}
                    el={el}
                    highlight={snapshot.highlights[el.id]}
                    dimmed={Boolean(snapshot.focusedId && snapshot.focusedId !== el.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="rounded-full bg-accent-wash px-3 py-1 text-[12px] font-semibold text-accent">
                  {lesson.subject ?? "Interactive Lecture"}
                </span>
                <h2 className="mt-3 max-w-[600px] text-[24px] font-semibold tracking-[-0.03em] text-ink sm:text-[34px]">
                  {currentStep?.scene.title ?? lesson.title}
                </h2>
                {!playing ? (
                  <button
                    type="button"
                    onClick={handlePlayToggle}
                    className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white shadow-md transition-transform hover:scale-[1.02]"
                  >
                    <Play className="size-4 fill-current" aria-hidden />
                    Start interactive board
                  </button>
                ) : null}
              </div>
            )}
          </div>

          {/* Captions Overlay */}
          {captionsOn && currentStep?.step.narration ? (
            <div className="relative z-10 border-t border-line/80 bg-white/92 px-5 py-3 backdrop-blur-sm">
              <p className="mx-auto max-w-[820px] text-center text-[14px] leading-[1.55] text-ink sm:text-[15px]">
                {captionWords && captionWords.length > 0
                  ? captionWords.map((word, idx) => {
                      const active = stepElapsedSec >= word.s && stepElapsedSec <= word.e + 0.15;
                      return (
                        <span
                          key={idx}
                          className={active ? "rounded bg-accent-wash px-0.5 font-semibold text-accent" : ""}
                        >
                          {word.w}{" "}
                        </span>
                      );
                    })
                  : currentStep.step.narration}
              </p>
            </div>
          ) : null}

          {/* Checkpoint Interactive Modal Overlay */}
          {activeCheckpoint ? (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs">
              <div className="w-full max-w-[520px] rounded-[22px] border border-line bg-white p-6 shadow-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-wash px-3 py-1 text-[12px] font-semibold text-accent">
                  <HelpCircle className="size-3.5" aria-hidden />
                  Quick Check
                </span>
                <h3 className="mt-3 text-[19px] font-semibold leading-[1.35] text-ink">
                  {activeCheckpoint.checkpoint.question}
                </h3>
                <div className="mt-4 space-y-2">
                  {activeCheckpoint.checkpoint.options.map((opt, idx) => {
                    const answered = selectedOption !== null;
                    const isPicked = selectedOption === idx;
                    const isRight = idx === activeCheckpoint.checkpoint.answer_index;
                    let cls = "border-line bg-white hover:bg-panel text-ink";
                    if (answered && isRight) cls = "border-green bg-green-wash text-ink";
                    else if (answered && isPicked && !isRight) cls = "border-red bg-red-wash text-ink";
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => setSelectedOption(idx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-[14px] font-medium transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && isRight ? <CheckCircle2 className="size-4 shrink-0 text-green" /> : null}
                        {answered && isPicked && !isRight ? <XCircle className="size-4 shrink-0 text-red" /> : null}
                      </button>
                    );
                  })}
                </div>
                {selectedOption !== null ? (
                  <div className="mt-4 rounded-xl bg-panel px-4 py-3 text-[13px] leading-[1.55] text-soft">
                    <strong className="text-ink">Explanation: </strong>
                    {activeCheckpoint.checkpoint.explanation}
                  </div>
                ) : activeCheckpoint.checkpoint.hint ? (
                  <p className="mt-3 text-[12px] text-faint">Hint: {activeCheckpoint.checkpoint.hint}</p>
                ) : null}
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDismissedCheckpoints((prev) => new Set(prev).add(activeCheckpoint.sceneId));
                      setActiveCheckpoint(null);
                      setPlaying(true);
                    }}
                    className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white hover:bg-[#262a33]"
                  >
                    {selectedOption !== null ? "Continue lecture" : "Skip check"}
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Collapsible Scenes & Transcript Sidebar */}
        {transcriptOpen ? (
          <aside className="flex max-h-[460px] flex-col border-t border-white/10 bg-[#151821] text-white lg:max-h-none lg:border-l lg:border-t-0">
            <div className="border-b border-white/10 px-4 py-3 text-[13px] font-semibold text-white/90">
              Scenes &amp; Script ({scenes.length})
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-3">
              {scenes.map((sc) => {
                const sceneSteps = steps.filter((st) => st.sceneIndex === sc.sceneIndex);
                const isActiveScene = currentStep?.sceneIndex === sc.sceneIndex;
                return (
                  <div
                    key={sc.scene.id}
                    className={`rounded-xl border p-2.5 ${
                      isActiveScene ? "border-white/25 bg-white/10" : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => seekTo(sc.startMs, true)}
                      className="flex w-full items-center justify-between gap-2 text-left"
                    >
                      <span className="text-[13px] font-semibold text-white">
                        {sc.sceneIndex + 1}. {sc.scene.title}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-white/55">
                        {formatTimestamp(sc.startMs)}
                      </span>
                    </button>
                    <div className="mt-2 space-y-1">
                      {sceneSteps.map((st) => {
                        const isActiveStep = st.index === currentStepIdx;
                        return (
                          <button
                            key={st.step.id}
                            type="button"
                            onClick={() => seekTo(st.startMs, true)}
                            className={`block w-full rounded-lg px-2 py-1.5 text-left text-[12px] leading-[1.45] transition-colors ${
                              isActiveStep
                                ? "bg-white text-ink font-medium"
                                : "text-white/65 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <span className="mr-1.5 font-mono text-[10px] opacity-65">
                              {formatTimestamp(st.startMs)}
                            </span>
                            {st.step.narration}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        ) : null}
      </div>

      {/* Bottom Controls & Scrubbable Timeline */}
      <div className="border-t border-white/10 bg-[#13161f] px-4 pb-3.5 pt-3 text-white">
        {/* Progress bar with scene markers */}
        <div
          role="slider"
          aria-label="Lecture timeline"
          aria-valuemin={0}
          aria-valuemax={Math.round(totalMs / 1000)}
          aria-valuenow={Math.round(currentMs / 1000)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            seekTo(ratio * totalMs);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") seekTo(currentMs + 5000);
            if (e.key === "ArrowLeft") seekTo(currentMs - 5000);
          }}
          className="group relative flex h-4 cursor-pointer items-center"
        >
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/15 transition-all group-hover:h-2">
            <div
              className="h-full rounded-full transition-[width] duration-75"
              style={{ width: `${progressPct}%`, backgroundColor: barAccent }}
            />
            {scenes.slice(1).map((sc) => (
              <span
                key={sc.scene.id}
                style={{ left: `${(sc.startMs / totalMs) * 100}%` }}
                className="pointer-events-none absolute top-0 h-full w-0.5 bg-[#13161f]"
                title={sc.scene.title}
              />
            ))}
          </div>
        </div>

        {/* Transport buttons */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePlayToggle}
              aria-label={playing ? "Pause" : "Play"}
              className="grid size-9 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-105"
            >
              {currentMs >= totalMs - 100 && !playing ? (
                <RotateCcw className="size-4" strokeWidth={2} />
              ) : playing ? (
                <Pause className="size-4 fill-current" />
              ) : (
                <Play className="ml-0.5 size-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => stepDelta(-1)}
              disabled={currentStepIdx <= 0}
              aria-label="Previous step"
              className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/10 disabled:opacity-35"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => stepDelta(1)}
              disabled={currentStepIdx >= steps.length - 1}
              aria-label="Next step"
              className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/10 disabled:opacity-35"
            >
              <ChevronRight className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/10"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>

            <span className="ml-1 font-mono text-[12px] text-white/75">
              {formatTimestamp(currentMs)} / {formatTimestamp(totalMs)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <select
              aria-label="Playback speed"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="h-8 rounded-full bg-white/10 px-2.5 text-[12px] font-medium text-white outline-none hover:bg-white/15"
            >
              {[0.75, 1, 1.25, 1.5, 2].map((r) => (
                <option key={r} value={r} className="bg-[#13161f] text-white">
                  {r}x
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setCaptionsOn((v) => !v)}
              aria-pressed={captionsOn}
              aria-label="Toggle captions"
              className={`grid size-8 place-items-center rounded-full transition-colors ${
                captionsOn ? "bg-white text-ink" : "text-white/75 hover:bg-white/10"
              }`}
            >
              <Subtitles className="size-4" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/10"
            >
              {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            </button>
          </div>
        </div>

        {/* Quick Scene Chips */}
        {scenes.length > 1 ? (
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
            {scenes.map((sc) => {
              const active = currentStep?.sceneIndex === sc.sceneIndex;
              return (
                <button
                  key={sc.scene.id}
                  type="button"
                  onClick={() => seekTo(sc.startMs, true)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                    active ? "bg-white text-ink" : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-65">{formatTimestamp(sc.startMs)}</span>
                  <span className="max-w-[160px] truncate">{sc.scene.title}</span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
