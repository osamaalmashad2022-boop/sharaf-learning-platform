import type { SubjectTone } from "@/data/curriculum";

type ToneStyle = {
  tile: string;
  badge: string;
  bar: string;
  hoverBorder: string;
  glow: string;
  accentText: string;
};

/**
 * فئات Tailwind مكتوبة كاملة حتى يلتقطها المولّد أثناء البناء.
 */
export const SUBJECT_TONE_STYLES: Record<SubjectTone, ToneStyle> = {
  emerald: {
    tile: "bg-linear-to-br from-emerald-500/15 via-emerald-400/10 to-teal-300/10 text-emerald-700 ring-emerald-600/15 dark:text-emerald-300 dark:ring-emerald-400/20",
    badge:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/10 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
    bar: "bg-emerald-500",
    hoverBorder: "hover:border-emerald-500/40 dark:hover:border-emerald-400/35",
    glow: "bg-emerald-500/15",
    accentText: "text-emerald-700 dark:text-emerald-300",
  },
  rose: {
    tile: "bg-linear-to-br from-rose-500/15 via-rose-400/10 to-pink-300/10 text-rose-700 ring-rose-600/15 dark:text-rose-300 dark:ring-rose-400/20",
    badge:
      "bg-rose-50 text-rose-700 ring-rose-600/10 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20",
    bar: "bg-rose-500",
    hoverBorder: "hover:border-rose-500/40 dark:hover:border-rose-400/35",
    glow: "bg-rose-500/15",
    accentText: "text-rose-700 dark:text-rose-300",
  },
  sky: {
    tile: "bg-linear-to-br from-sky-500/15 via-sky-400/10 to-cyan-300/10 text-sky-700 ring-sky-600/15 dark:text-sky-300 dark:ring-sky-400/20",
    badge:
      "bg-sky-50 text-sky-700 ring-sky-600/10 dark:bg-sky-400/10 dark:text-sky-300 dark:ring-sky-400/20",
    bar: "bg-sky-500",
    hoverBorder: "hover:border-sky-500/40 dark:hover:border-sky-400/35",
    glow: "bg-sky-500/15",
    accentText: "text-sky-700 dark:text-sky-300",
  },
  violet: {
    tile: "bg-linear-to-br from-violet-500/15 via-violet-400/10 to-fuchsia-300/10 text-violet-700 ring-violet-600/15 dark:text-violet-300 dark:ring-violet-400/20",
    badge:
      "bg-violet-50 text-violet-700 ring-violet-600/10 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/20",
    bar: "bg-violet-500",
    hoverBorder: "hover:border-violet-500/40 dark:hover:border-violet-400/35",
    glow: "bg-violet-500/15",
    accentText: "text-violet-700 dark:text-violet-300",
  },
  amber: {
    tile: "bg-linear-to-br from-amber-500/15 via-amber-400/10 to-orange-300/10 text-amber-700 ring-amber-600/15 dark:text-amber-300 dark:ring-amber-400/20",
    badge:
      "bg-amber-50 text-amber-700 ring-amber-600/10 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
    bar: "bg-amber-500",
    hoverBorder: "hover:border-amber-500/40 dark:hover:border-amber-400/35",
    glow: "bg-amber-500/15",
    accentText: "text-amber-700 dark:text-amber-300",
  },
  cyan: {
    tile: "bg-linear-to-br from-cyan-500/15 via-cyan-400/10 to-blue-300/10 text-cyan-700 ring-cyan-600/15 dark:text-cyan-300 dark:ring-cyan-400/20",
    badge:
      "bg-cyan-50 text-cyan-700 ring-cyan-600/10 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20",
    bar: "bg-cyan-500",
    hoverBorder: "hover:border-cyan-500/40 dark:hover:border-cyan-400/35",
    glow: "bg-cyan-500/15",
    accentText: "text-cyan-700 dark:text-cyan-300",
  },
};
