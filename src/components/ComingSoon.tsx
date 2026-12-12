import { AppLink } from "@/components/AppLink";
import type { Subject } from "@/data/curriculum";
import { SUBJECT_TONE_STYLES } from "@/lib/subject-styles";
import { SubjectIcon } from "./SubjectIcon";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  CheckIcon,
  ClockIcon,
  InfoIcon,
} from "./Icons";

type ComingSoonProps = {
  subject: Subject;
};

export function ComingSoon({ subject }: ComingSoonProps) {
  const tone = SUBJECT_TONE_STYLES[subject.tone];

  return (
    <section
      aria-labelledby="coming-soon-heading"
      className="mt-10 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8">
        <span
          className={`pointer-events-none absolute -top-20 end-0 size-52 rounded-full opacity-70 blur-3xl ${tone.glow}`}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ring-1 ${tone.badge}`}
            >
              <ClockIcon className="size-3.5" />
              قريبًا
            </span>
            <span className="rounded-full border border-line bg-background px-3 py-1 text-[11px] font-bold text-muted">
              قيد الإعداد
            </span>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <span
              className={`hidden size-14 shrink-0 items-center justify-center rounded-2xl ring-1 sm:flex ${tone.tile}`}
            >
              <SubjectIcon name={subject.icon} className="size-7" />
            </span>
            <div className="min-w-0">
              <h2
                id="coming-soon-heading"
                className="text-balance text-2xl font-extrabold sm:text-3xl"
              >
                هذه المادة قيد الإعداد
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-8 text-muted">
                نعمل على تجهيز وحدات {subject.name} بنفس جودة المحتوى
                المتاح في العلوم: شرح واضح، أمثلة قريبة منك، ومتابعة
                للتقدم. لن تجد هنا محتوى ناقصًا أو روابط غير جاهزة.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-background p-3.5">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
              <p className="text-xs leading-6 text-muted">
                كل وحدة تُراجع وتُجهّز قبل نشرها.
              </p>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-background p-3.5">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
              <p className="text-xs leading-6 text-muted">
                ستظهر الوحدات هنا تلقائيًا فور جاهزيتها.
              </p>
            </div>
          </div>

          <AppLink
            href="/#subjects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-extrabold transition-colors hover:bg-surface-soft"
          >
            <ArrowBackIcon className="size-4 text-brand" />
            العودة إلى المواد
          </AppLink>
        </div>
      </div>

      <aside className="rounded-3xl border border-line bg-surface-soft/60 p-6 sm:p-7">
        <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-brand shadow-sm ring-1 ring-line">
          <InfoIcon className="size-5" />
        </span>
        <h3 className="mt-4 text-lg font-extrabold">ما الذي يعنيه «قريبًا»؟</h3>
        <ul className="mt-4 grid gap-3 text-sm leading-7 text-muted">
          <li className="flex items-start gap-2">
            <span
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
              aria-hidden="true"
            />
            <span>المحتوى ما زال في مرحلة الإعداد والمراجعة.</span>
          </li>
          <li className="flex items-start gap-2">
            <span
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
              aria-hidden="true"
            />
            <span>لن تُفتح أي وحدة قبل أن تصبح كاملة وجاهزة للدراسة.</span>
          </li>
          <li className="flex items-start gap-2">
            <span
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
              aria-hidden="true"
            />
            <span>
              في الوقت الحالي يمكنك البدء بوحدات العلوم المتاحة كاملة.
            </span>
          </li>
        </ul>
        <AppLink
          href="/subjects/science/"
          className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand transition-colors hover:text-brand-strong"
        >
          استكشف العلوم الآن
          <ArrowForwardIcon className="size-4" />
        </AppLink>
      </aside>
    </section>
  );
}
