import type { Metadata } from "next";
import { AppLink } from "@/components/AppLink";
import { notFound } from "next/navigation";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  CalendarIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  InfoIcon,
  NotebookIcon,
  SparklesIcon,
} from "@/components/Icons";
import { SubjectIcon } from "@/components/SubjectIcon";
import { UnitCompletionButton } from "@/components/UnitCompletionButton";
import {
  getAllUnitParams,
  getUnitBySlug,
} from "@/data/curriculum";
import { SUBJECT_TONE_STYLES } from "@/lib/subject-styles";

export const dynamicParams = false;

type UnitPageProps = {
  params: Promise<{ subject: string; unit: string }>;
};

export function generateStaticParams() {
  return getAllUnitParams();
}

export async function generateMetadata({
  params,
}: UnitPageProps): Promise<Metadata> {
  const { subject: subjectSlug, unit: unitSlug } = await params;
  const result = getUnitBySlug(subjectSlug, unitSlug);

  if (!result) {
    return { title: "الدرس غير موجود" };
  }

  return {
    title: result.unit.title,
    description: result.unit.summary,
  };
}

export default async function UnitPage({ params }: UnitPageProps) {
  const { subject: subjectSlug, unit: unitSlug } = await params;
  const result = getUnitBySlug(subjectSlug, unitSlug);

  if (!result) {
    notFound();
  }

  const { subject, unit, index } = result;
  const tone = SUBJECT_TONE_STYLES[subject.tone];
  const previousUnit = index > 0 ? subject.units[index - 1] : undefined;
  const nextUnit =
    index < subject.units.length - 1
      ? subject.units[index + 1]
      : undefined;

  return (
    <div className="container-page py-8 sm:py-12">
      <nav
        aria-label="مسار التصفح"
        className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted"
      >
        <AppLink href="/" className="transition-colors hover:text-brand">
          الرئيسية
        </AppLink>
        <span aria-hidden="true" className="text-muted/50">
          /
        </span>
        <AppLink
          href={`/subjects/${subject.slug}/`}
          className="transition-colors hover:text-brand"
        >
          {subject.name}
        </AppLink>
        <span aria-hidden="true" className="text-muted/50">
          /
        </span>
        <span aria-current="page" className="text-foreground">
          الوحدة {unit.order}
        </span>
      </nav>

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ring-1 ${tone.badge}`}
          >
            <SparklesIcon className="size-3.5" />
            درس تفاعلي
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-bold text-muted">
            <SubjectIcon
              name={subject.icon}
              className="size-3.5 text-brand"
            />
            {subject.name}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-bold text-muted">
            <CalendarIcon className="size-3.5 text-brand" />
            الترم الأول
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl text-balance text-2xl font-extrabold leading-[1.5] sm:text-3xl lg:text-4xl lg:leading-[1.45]">
          {unit.title}
        </h1>
        <p className="mt-3 max-w-3xl text-pretty text-sm leading-8 text-muted sm:text-base">
          {unit.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {unit.topics.map((topic) => (
            <span
              key={topic}
              className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted"
            >
              {topic}
            </span>
          ))}
        </div>
      </header>

      <section aria-label="محتوى الدرس التفاعلي" className="mt-6">
        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-sm">
          <div className="flex flex-col gap-3 border-b border-line px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-muted">
              <span
                className="size-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              درس تفاعلي من MindSmith
            </span>
            <a
              href={unit.mindsmithUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand transition-colors hover:text-brand-strong"
            >
              <ExternalLinkIcon className="size-3.5" />
              افتح الدرس في نافذة جديدة
            </a>
          </div>

          <div className="bg-white">
            <iframe
              src={unit.mindsmithUrl}
              title={`درس ${unit.title} على MindSmith`}
              className="block w-full border-0"
              style={{ height: "min(85dvh, 900px)" }}
              loading="lazy"
              allow="fullscreen; microphone"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section
          aria-labelledby="completion-heading"
          className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                <CheckCircleIcon className="size-5" />
              </span>
              <div>
                <h2
                  id="completion-heading"
                  className="text-lg font-extrabold"
                >
                  أنجزت الدرس؟
                </h2>
                <p className="mt-1 text-xs leading-6 text-muted">
                  سجّل إنجازك ليظهر في تقدمك العام وفي صفحة المادة.
                </p>
              </div>
            </div>

            <UnitCompletionButton
              subjectSlug={subject.slug}
              unitSlug={unit.slug}
            />
          </div>
        </section>

        <aside className="rounded-2xl border border-line bg-surface-soft/60 p-5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-surface text-brand shadow-sm ring-1 ring-line">
            <NotebookIcon className="size-4" />
          </span>
          <h2 className="mt-3 text-sm font-extrabold">
            نصيحة قبل أن تبدأ
          </h2>
          <ul className="mt-3 grid gap-2.5 text-xs leading-6 text-muted">
            <li className="flex items-start gap-2">
              <InfoIcon className="mt-0.5 size-3.5 shrink-0 text-brand" />
              <span>خصّص دفترًا لتدوين الملاحظات أثناء الشرح.</span>
            </li>
            <li className="flex items-start gap-2">
              <InfoIcon className="mt-0.5 size-3.5 shrink-0 text-brand" />
              <span>لو احتجت مساحة أكبر، افتح الدرس في نافذة جديدة.</span>
            </li>
            <li className="flex items-start gap-2">
              <InfoIcon className="mt-0.5 size-3.5 shrink-0 text-brand" />
              <span>علّم الوحدة كمكتملة بعد فهمها، لا لمجرد فتحها.</span>
            </li>
          </ul>
        </aside>
      </div>

      <nav
        aria-label="التنقل بين الوحدات"
        className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
      >
        {previousUnit ? (
          <AppLink
            href={`/subjects/${subject.slug}/${previousUnit.slug}/`}
            className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm transition duration-300 hover:shadow-md"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft text-brand">
              <ArrowBackIcon className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-bold text-muted">
                الوحدة السابقة
              </span>
              <span className="mt-0.5 block truncate text-xs font-extrabold">
                {previousUnit.title}
              </span>
            </span>
          </AppLink>
        ) : null}

        {nextUnit ? (
          <AppLink
            href={`/subjects/${subject.slug}/${nextUnit.slug}/`}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm transition duration-300 hover:shadow-md sm:col-start-2"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-bold text-muted">
                الوحدة التالية
              </span>
              <span className="mt-0.5 block truncate text-xs font-extrabold">
                {nextUnit.title}
              </span>
            </span>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft text-brand">
              <ArrowForwardIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </span>
          </AppLink>
        ) : null}
      </nav>

      <div className="mt-6">
        <AppLink
          href={`/subjects/${subject.slug}/`}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand transition-colors hover:text-brand-strong"
        >
          <ArrowBackIcon className="size-3.5" />
          العودة إلى {subject.name}
        </AppLink>
      </div>
    </div>
  );
}
