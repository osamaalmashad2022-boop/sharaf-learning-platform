"use client";

import { AppLink } from "@/components/AppLink";
import type { Subject } from "@/data/curriculum";
import { unitProgressKey } from "@/lib/progress";
import { SUBJECT_TONE_STYLES } from "@/lib/subject-styles";
import { useCompletedUnits } from "@/lib/useProgress";
import {
  ArrowForwardIcon,
  CheckIcon,
  InfoIcon,
  PlayIcon,
} from "./Icons";

type SubjectUnitsProps = {
  subject: Subject;
};

export function SubjectUnits({ subject }: SubjectUnitsProps) {
  const completed = useCompletedUnits();
  const completedSet = new Set(completed);
  const tone = SUBJECT_TONE_STYLES[subject.tone];

  const completedCount = subject.units.filter((unit) =>
    completedSet.has(unitProgressKey(subject.slug, unit.slug)),
  ).length;

  const total = subject.units.length;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <section aria-labelledby="units-heading" className="mt-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold text-brand">محتوى المادة</p>
          <h2
            id="units-heading"
            className="mt-2 text-2xl font-extrabold sm:text-3xl"
          >
            وحدات الترم الأول
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            ابدأ بالترتيب أو انتقل مباشرة إلى الوحدة التي تريد مراجعتها.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-bold text-muted">
          <CheckIcon className="size-3.5 text-brand" />
          {completedCount} من {total} مكتملة
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 text-xs font-semibold">
          <span>تقدمك في {subject.name}</span>
          <span className="tabular-nums text-muted">{percent}%</span>
        </div>
        <div
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-surface-soft ring-1 ring-inset ring-line"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={completedCount}
          aria-valuetext={`${completedCount} من ${total} وحدات مكتملة في ${subject.name}`}
          aria-label={`تقدمك في ${subject.name}`}
        >
          <div
            className={`h-full rounded-full transition-[width] duration-500 ease-out ${tone.bar}`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-5 text-muted">
          <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
          يُحفظ تقدمك على هذا الجهاز فقط، ويظهر تلقائيًا في المرة القادمة.
        </p>
      </div>

      <ol className="mt-5 grid gap-3">
        {subject.units.map((unit) => {
          const isCompleted = completedSet.has(
            unitProgressKey(subject.slug, unit.slug),
          );

          return (
            <li key={unit.slug}>
              <AppLink
                href={`/subjects/${subject.slug}/${unit.slug}/`}
                className={`group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm transition duration-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-row sm:items-start sm:p-5 ${tone.hoverBorder}`}
              >
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold tabular-nums ring-1 transition-transform duration-300 group-hover:-rotate-3 ${
                    isCompleted
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/15 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20"
                      : "bg-surface-soft text-brand ring-line"
                  }`}
                  aria-hidden="true"
                >
                  {String(unit.order).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ${tone.badge}`}
                    >
                      درس تفاعلي
                    </span>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-600/10 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                        <CheckIcon className="size-3" />
                        مكتملة
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-2 text-pretty text-base font-extrabold leading-8 sm:text-lg">
                    {unit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-7 text-muted">
                    {unit.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {unit.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-surface-soft px-2 py-1 text-[10px] font-semibold text-muted"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 self-end text-xs font-extrabold sm:self-center ${tone.accentText}`}
                >
                  {isCompleted ? "راجع الدرس" : "ابدأ الدرس"}
                  {isCompleted ? (
                    <PlayIcon className="size-3.5" />
                  ) : (
                    <ArrowForwardIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  )}
                </span>
              </AppLink>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
