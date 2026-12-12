"use client";

import { useState } from "react";
import { toggleUnitCompleted, unitProgressKey } from "@/lib/progress";
import { useCompletedUnits } from "@/lib/useProgress";
import { CheckCircleIcon, CheckIcon } from "./Icons";

type UnitCompletionButtonProps = {
  subjectSlug: string;
  unitSlug: string;
};

const SAVE_ERROR_MESSAGE =
  "تعذر حفظ التقدم على هذا الجهاز. يمكنك متابعة الدرس والمحاولة لاحقًا.";

export function UnitCompletionButton({
  subjectSlug,
  unitSlug,
}: UnitCompletionButtonProps) {
  const completedKeys = useCompletedUnits();
  const progressKey = unitProgressKey(subjectSlug, unitSlug);
  const isCompleted = completedKeys.includes(progressKey);
  const [announcement, setAnnouncement] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  async function handleToggle() {
    if (isSaving) return;

    setIsSaving(true);
    try {
      const result = await toggleUnitCompleted(progressKey);

      if (!result.saved) {
        setSaveError(true);
        setAnnouncement(SAVE_ERROR_MESSAGE);
        return;
      }

      setSaveError(false);
      setAnnouncement(
        result.completed
          ? "تم تعليم الوحدة كمكتملة، وتم تحديث تقدمك."
          : "تم إلغاء إكمال الوحدة، وتم تحديث تقدمك.",
      );
    } catch {
      setSaveError(true);
      setAnnouncement(SAVE_ERROR_MESSAGE);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isCompleted}
        aria-busy={isSaving}
        disabled={isSaving}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 ${
          isCompleted
            ? "border border-emerald-500/30 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:bg-emerald-400/15"
            : "bg-brand text-on-brand shadow-lg shadow-brand/20 hover:-translate-y-0.5 hover:bg-brand-strong"
        }`}
      >
        {isCompleted ? (
          <CheckCircleIcon className="size-4" />
        ) : (
          <CheckIcon className="size-4" />
        )}
        {isCompleted ? "إلغاء الإكمال" : "علّم كمكتمل"}
      </button>

      <p
        className={`flex items-start justify-center gap-1.5 text-center text-[11px] leading-5 ${
          saveError
            ? "font-semibold text-rose-700 dark:text-rose-300"
            : isCompleted
              ? "font-semibold text-emerald-700 dark:text-emerald-300"
              : "text-muted"
        }`}
      >
        {saveError
          ? SAVE_ERROR_MESSAGE
          : isCompleted
            ? "أُنجزت هذه الوحدة، وتقدمك محفوظ على جهازك."
            : "علّم الوحدة عند الانتهاء ليُحدَّث تقدمك."}
      </p>

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
