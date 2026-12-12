"use client";

import { AppLink } from "@/components/AppLink";
import { useCompletedUnits } from "@/lib/useProgress";
import { ArrowForwardIcon, CheckCircleIcon, SparklesIcon } from "./Icons";

export type ProgressUnit = {
  key: string;
  href: string;
  title: string;
};

type OverallProgressProps = {
  units: readonly ProgressUnit[];
};

export function OverallProgress({ units }: OverallProgressProps) {
  const completed = useCompletedUnits();
  const completedSet = new Set(completed);
  const completedCount = units.filter((unit) =>
    completedSet.has(unit.key),
  ).length;

  const total = units.length;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);
  const isComplete = total > 0 && completedCount === total;
  const nextUnit =
    units.find((unit) => !completedSet.has(unit.key)) ?? units[0];

  const statusText =
    completedCount === 0
      ? "بداية الرحلة"
      : isComplete
        ? "أكملت كل الوحدات المتاحة"
        : "أحسنت، واصل التقدم";

  const ctaText =
    completedCount === 0
      ? "ابدأ أول وحدة"
      : isComplete
        ? "راجع أول وحدة"
        : "أكمل من حيث توقفت";

  return (
    <section
      aria-labelledby="progress-heading"
      className="relative overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-xl shadow-[rgb(var(--shadow-color)/0.07)] sm:p-7"
    >
      <span
        className="pointer-events-none absolute -top-16 -end-10 size-48 rounded-full bg-brand/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <SparklesIcon className="size-4" />
            </span>
            <h2 id="progress-heading" className="text-lg font-extrabold">
              تقدمك العام
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-bold text-muted ring-1 ring-line">
              <CheckCircleIcon className="size-3.5 text-brand" />
              {completedCount} من {total} وحدات
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span className="text-4xl font-extrabold leading-none tabular-nums text-brand">
              {percent}%
            </span>
            <span className="pb-1 text-xs font-semibold text-muted">
              {statusText}
            </span>
          </div>

          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface-soft ring-1 ring-inset ring-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={completedCount}
            aria-valuetext={`${completedCount} من ${total} وحدات علوم مكتملة`}
            aria-label="تقدمك في وحدات العلوم المتاحة"
          >
            <div
              className="h-full rounded-full bg-linear-to-l from-teal-500 via-emerald-500 to-teal-400 transition-[width] duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>

          <p className="mt-2.5 text-[11px] leading-5 text-muted">
            التقدم الحالي يشمل وحدات العلوم المتاحة. يُحفظ اختيارك على جهازك
            فقط.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-start lg:items-end">
          <AppLink
            href={nextUnit.href}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-extrabold text-on-brand shadow-sm transition-colors hover:bg-brand-strong"
          >
            {ctaText}
            <ArrowForwardIcon className="size-4" />
          </AppLink>
          <span className="text-center text-[11px] font-semibold text-muted lg:text-end">
            {nextUnit.title}
          </span>
        </div>
      </div>
    </section>
  );
}
