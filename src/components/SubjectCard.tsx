import { AppLink } from "@/components/AppLink";
import type { Subject } from "@/data/curriculum";
import { SUBJECT_TONE_STYLES } from "@/lib/subject-styles";
import { ArrowForwardIcon, ClockIcon } from "./Icons";
import { SubjectIcon } from "./SubjectIcon";

type SubjectCardProps = {
  subject: Subject;
};

export function SubjectCard({ subject }: SubjectCardProps) {
  const tone = SUBJECT_TONE_STYLES[subject.tone];
  const isAvailable = subject.status === "available";

  return (
    <AppLink
      href={`/subjects/${subject.slug}/`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-sm transition duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-6 ${tone.hoverBorder}`}
    >
      <span
        className={`pointer-events-none absolute -top-16 end-0 size-40 rounded-full opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${tone.glow}`}
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`flex size-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:-rotate-3 ${tone.tile}`}
        >
          <SubjectIcon name={subject.icon} className="size-6" />
        </span>

        {isAvailable ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/10 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            متاحة الآن
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-bold text-muted ring-1 ring-line">
            <ClockIcon className="size-3" />
            قريبًا
          </span>
        )}
      </div>

      <div className="relative mt-5 flex flex-1 flex-col">
        <h3 className="text-xl font-extrabold">{subject.name}</h3>
        <p className={`mt-1 text-sm font-bold ${tone.accentText}`}>
          {subject.tagline}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
          {subject.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="text-xs font-semibold text-muted">
            {isAvailable
              ? `${subject.units.length} وحدات تفاعلية`
              : "نعمل على إعداد المحتوى"}
          </span>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold ${
              isAvailable ? tone.accentText : "text-muted"
            }`}
          >
            {isAvailable ? "ابدأ الآن" : "سيتوفر قريبًا"}
            {isAvailable ? (
              <ArrowForwardIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            ) : null}
          </span>
        </div>
      </div>
    </AppLink>
  );
}
