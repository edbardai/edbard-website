/**
 * Types for EdBard's interactive BoardLesson payload (`GET /public/videos/{id}/board`).
 * Mirrors tutor-agent / admin board schema so InteractiveBoardViewer renders every
 * interactive scene, step, narration audio, image, math/code/list/callout, and checkpoint live.
 */

export type Slot =
  | "title"
  | "center"
  | "left"
  | "right"
  | "top"
  | "bottom"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "full"
  | "main"
  | "margin"
  | "pinned"
  | "col-1"
  | "col-2"
  | "col-3"
  | "step-1"
  | "step-2"
  | "step-3"
  | "hero"
  | "strip-1"
  | "strip-2"
  | "strip-3";

export type Tone = "ink" | "accent" | "muted" | "success" | "warning" | "danger" | "info";
export type HighlightStyle = "glow" | "box" | "underline" | "pulse" | "mark";

export type Part = {
  text: string;
  label?: string;
  note?: string;
  tone?: Tone;
};

export type MediaRef = {
  id: string;
  url?: string;
  w?: number;
  h?: number;
  credit?: string;
  source?: string;
  score?: number;
};

export type Region = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
};

export type Panel = {
  text?: string;
  media?: MediaRef;
};

export type BoardElement = {
  id: string;
  type: string;
  slot?: Slot;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  size?: "xl" | "lg" | "md" | "sm";
  tone?: Tone;
  align?: "left" | "center";
  shape?: "rect" | "circle" | "pill" | "diamond";
  text?: string;
  sub?: string;
  tex?: string;
  code?: string;
  language?: string;
  lines?: string[];
  items?: string[];
  tags?: string[];
  headers?: string[];
  rows?: string[][];
  nodes?: { id: string; label: string; parent?: string; x?: number; y?: number }[];
  edges?: { from: string; to: string; label?: string }[];
  events?: { at: string; label: string }[];
  marks?: { value: number; label?: string }[];
  fns?: { expr: string; label?: string }[];
  from?: string;
  to?: string;
  active?: number[];
  reveal?: number;
  media?: MediaRef;
  fit?: "cover" | "contain";
  frame?: "card" | "bare" | "polaroid" | "circle";
  labels?: { x: number; y: number; text: string }[];
  regions?: Region[];
  spot?: string | null;
  layout?: "hero" | "compare" | "strip" | "before-after" | "grid" | "analogy";
  panels?: Panel[];
  svg?: string;
  parts?: Part[];
  pen?: "circle" | "underline" | "tick" | "cross" | "strike" | "note";
};

export type BoardAction = {
  op: "add" | "update" | "remove" | "highlight" | "focus" | "unfocus" | "clear";
  id?: string;
  el?: BoardElement;
  props?: Partial<BoardElement>;
  enter?: "fade" | "pop" | "rise" | "draw" | "type" | "wipe";
  exit?: "fade" | "shrink" | "sink";
  style?: HighlightStyle;
  ids?: string[];
  delay?: number;
};

export type StepAudio = {
  id: string;
  mime: string;
  duration_ms: number;
  words?: { w: string; s: number; e: number }[];
  url?: string;
};

export type BoardStep = {
  id: string;
  narration: string;
  camera?: { focus?: string | null; zoom?: number };
  actions: BoardAction[];
  audio?: StepAudio;
  hold?: number;
  ask?: string;
  line?: string;
  reveals?: string;
};

export type Checkpoint = {
  question: string;
  options: string[];
  answer_index: number;
  explanation: string;
  hint?: string;
};

export type BoardScene = {
  id: string;
  title: string;
  kind?: "hook" | "explain" | "example" | "checkpoint" | "recap" | "practice" | "fix";
  transition?: "fade" | "slide" | "zoom";
  steps: BoardStep[];
  checkpoint?: Checkpoint;
  next?: string;
  on_wrong?: string;
  again?: string;
  branch?: boolean;
};

export type CombinedSegment = {
  scene_id: string;
  step_id: string;
  offset_ms: number;
  duration_ms: number;
};

export type CombinedTrack = {
  id: string;
  mime: string;
  duration_ms: number;
  url?: string;
  segments: CombinedSegment[];
};

export type CombinedAudio = {
  version?: number;
  main?: CombinedTrack;
  branches?: Record<string, CombinedTrack>;
};

export type BoardLesson = {
  version?: number;
  title: string;
  subject?: string;
  lesson_id?: string;
  language?: string;
  packs?: string[];
  narration?: { provider?: string; voice?: string; model?: string };
  combined_audio?: CombinedAudio;
  look?: { medium?: string; palette?: string; setting?: string };
  scenes: BoardScene[];
  meta?: { generated_at?: string; warnings?: string[] };
};
