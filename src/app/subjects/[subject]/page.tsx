import type { Metadata } from "next";
import { AppLink } from "@/components/AppLink";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/ComingSoon";
import {
  ArrowForwardIcon,
  CalendarIcon,
  ClockIcon,
  SparklesIcon,
} from "@/components/Icons";
import { SubjectIcon } from "@/components/SubjectIcon";
import { SubjectUnits } from "@/components/SubjectUnits";
import {
  getAllSubjectParams,
  getSubjectBySlug,
} from "@/data/curriculum";
import { SUBJECT_TONE_STYLES } from "@/lib/subject-styles";

export const dynamicParams = false;

type SubjectPageProps = {
  params: Promise<{ subject: string }>;
};

export function generateStaticParams() {
  return getAllSubjectParams();
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { subject: subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);

  if (!subject) {
    return { title: "المادة غير موجودة" };
  }

  return {
    title:
      subject.status === "available"
        ? `${subject.name} — وحدات الترم الأول`
        : `${subject.name} — قريبًا`,
    description: subject.description,
  };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { subject: subjectSlug } = await params;
  const subject = getSubjectBySlug(subjectSlug);

  if (!subject) {
    notFound();
  }

  const tone = SUBJECT_TONE_STYLES[subject.tone];
  const isAvailable = subject.status === "available";
  const firstUnit = subject.units[0];

  return (
    <div className="container-page py-8 sm:py-12">
      <nav
        aria-label="مسار التصفح"
        className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted"
      >
        <AppLink
          href="/"
          className="transition-colors hover:text-brand"
        >
          الرئيسية
        </AppLink>
        <span aria-hidden="true" className="text-muted/50">
          /
        </span>
        <span aria-current="page" className="text-foreground">
          {subject.name}
        </span>
      </nav>

      <header className="relative mt-5 overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-sm sm:p-9">
        <span
          className={`pointer-events-none absolute -top-24 end-0 size-64 rounded-full opacity-70 blur-3xl ${tone.glow}`}
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start">
            <span
              className={`flex size-16 shrink-0 items-center justify-center rounded-3xl ring-1 sm:size-20 ${tone.tile}`}
            >
              <SubjectIcon name={subject.icon} className="size-8 sm:size-9" />
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {isAvailable ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/10 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                    <SparklesIcon className="size-3.5" />
                    متاحة الآن
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-soft px-3 py-1 text-[11px] font-bold text-muted ring-1 ring-line">
                    <ClockIcon className="size-3.5" />
                    قريبًا
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl">
                {subject.name}
              </h1>
              <p className={`mt-1 text-sm font-bold ${tone.accentText}`}>
                {subject.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-pretty text-sm leading-8 text-muted sm:text-base">
                {subject.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-background px-2.5 py-1.5">
                  <CalendarIcon className="size-3.5 text-brand" />
                  الترم الأول
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-background px-2.5 py-1.5">
                  <SubjectIcon
                    name={subject.icon}
                    className="size-3.5 text-brand"
                  />
                  {isAvailable
                    ? `${subject.units.length} وحدات تفاعلية`
                    : "المحتوى قيد الإعداد"}
                </span>
              </div>
            </div>
          </div>

          {isAvailable && firstUnit ? (
            <div className="flex shrink-0 flex-col gap-2 lg:items-end">
              <AppLink
                href={`/subjects/${subject.slug}/${firstUnit.slug}/`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-extrabold text-on-brand shadow-lg shadow-brand/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-strong"
              >
                ابدأ أول وحدة
                <ArrowForwardIcon className="size-4" />
              </AppLink>
              <span className="text-center text-[11px] font-semibold text-muted lg:text-end">
                كل الوحدات متاحة الآن
              </span>
            </div>
          ) : (
            <div className="flex shrink-0 items-center gap-2 self-start rounded-xl border border-line bg-background px-4 py-3 text-xs font-bold text-muted">
              <ClockIcon className="size-4 text-brand" />
              سيُضاف المحتوى قريبًا
            </div>
          )}
        </div>
      </header>

      {isAvailable ? (
        <SubjectUnits subject={subject} />
      ) : (
        <ComingSoon subject={subject} />
      )}
    </div>
  );
}
