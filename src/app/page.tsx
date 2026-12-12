import { AppLink } from "@/components/AppLink";
import { OverallProgress } from "@/components/OverallProgress";
import { SubjectCard } from "@/components/SubjectCard";
import { SubjectIcon } from "@/components/SubjectIcon";
import {
  ArrowForwardIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClipboardCheckIcon,
  GraduationIcon,
  InfoIcon,
  NotebookIcon,
  PlayIcon,
  SparklesIcon,
} from "@/components/Icons";
import {
  SUBJECTS,
  getSubjectBySlug,
  type Subject,
} from "@/data/curriculum";
import { unitProgressKey } from "@/lib/progress";

const scienceData = getSubjectBySlug("science");

if (!scienceData || scienceData.units.length === 0) {
  throw new Error("بيانات مادة العلوم غير مكتملة");
}

const science: Subject = scienceData;
const firstScienceUnit = science.units[0];

const progressUnits = science.units.map((unit) => ({
  key: unitProgressKey(science.slug, unit.slug),
  href: `/subjects/${science.slug}/${unit.slug}/`,
  title: unit.title,
}));

const steps = [
  {
    title: "اختر مادتك",
    description:
      "ست مواد في مكان واحد. ابدأ بمادة العلوم، حيث أربع وحدات تفاعلية جاهزة الآن بالكامل.",
    icon: BookOpenIcon,
  },
  {
    title: "افتح الدرس التفاعلي",
    description:
      "شرح MindSmith يأخذك خطوة بخطوة داخل الدرس، ويمكنك فتحه في نافذة جديدة في أي وقت.",
    icon: PlayIcon,
  },
  {
    title: "علّم تقدمك",
    description:
      "بعد إنهاء الوحدة اضغط «علّم كمكتمل»، ليتحدث تقدمك ويظل محفوظًا على جهازك.",
    icon: ClipboardCheckIcon,
  },
];

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="hero-backdrop relative overflow-hidden border-b border-line"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-l from-transparent via-brand/40 to-transparent"
          aria-hidden="true"
        />
        <div className="container-page py-12 sm:py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
            <div className="animate-rise min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3.5 py-1.5 text-xs font-bold text-brand">
                <GraduationIcon className="size-4" />
                الترم الأول · الصف الثالث الإعدادي
              </span>

              <h1
                id="hero-heading"
                className="mt-5 text-balance text-4xl font-extrabold leading-[1.3] sm:text-5xl sm:leading-[1.25] lg:text-[3.6rem]"
              >
                خطوتك نحو الثانوية
                <span className="mt-1 block text-brand">تبدأ من هنا</span>
              </h1>

              <p className="mt-5 max-w-xl text-pretty text-base leading-8 text-muted sm:text-lg sm:leading-9">
                منصة تجمع مواد الصف الثالث الإعدادي في تجربة واحدة واضحة.
                ابدأ بدروس العلوم التفاعلية، وتابع تقدمك خطوة بخطوة، وبقية
                المواد في انتظارك قريبًا.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <AppLink
                  href={`/subjects/${science.slug}/${firstScienceUnit.slug}/`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-extrabold text-on-brand shadow-lg shadow-brand/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-strong"
                >
                  ابدأ رحلة العلوم
                  <ArrowForwardIcon className="size-4" />
                </AppLink>
                <AppLink
                  href="#subjects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-extrabold text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-soft"
                >
                  <BookOpenIcon className="size-4 text-brand" />
                  استكشف المواد
                </AppLink>
              </div>

              <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-6 sm:gap-5">
                <div>
                  <dt className="text-[11px] font-semibold text-muted sm:text-xs">
                    مواد دراسية
                  </dt>
                  <dd className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">
                    6
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold text-muted sm:text-xs">
                    وحدات علوم متاحة
                  </dt>
                  <dd className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">
                    4
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold text-muted sm:text-xs">
                    متابعة التقدم
                  </dt>
                  <dd className="mt-1 text-lg font-extrabold sm:text-xl">
                    تلقائية
                  </dd>
                </div>
              </dl>
            </div>

            <div
              className="animate-rise relative mx-auto w-full min-w-0 max-w-md"
              style={{ animationDelay: "120ms" }}
            >
              <div
                className="absolute -inset-5 rounded-[3rem] bg-linear-to-br from-teal-400/20 via-emerald-300/10 to-amber-300/20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-3 shadow-2xl shadow-teal-950/10 dark:shadow-black/40">
                <div className="relative overflow-hidden rounded-[1.6rem] bg-linear-to-br from-teal-800 via-teal-700 to-emerald-900 p-5 text-white sm:p-6">
                  <div
                    className="pattern-dots absolute inset-0 opacity-60"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold ring-1 ring-white/15">
                        <SparklesIcon className="size-3.5 text-amber-200" />
                        درس تفاعلي
                      </span>
                      <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                        <SubjectIcon name="flask" className="size-5" />
                      </span>
                    </div>

                    <p className="mt-7 text-xs font-semibold text-teal-100/80">
                      العلوم · الوحدة الأولى
                    </p>
                    <h2 className="mt-2 text-balance text-xl font-extrabold leading-8 sm:text-2xl sm:leading-9">
                      التفاعلات الكيميائية وآثارها البيئية
                    </h2>

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-teal-50/90">
                      <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/10">
                        4 وحدات كاملة
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/10">
                        شرح تفاعلي
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/10">
                        MindSmith
                      </span>
                    </div>

                    <AppLink
                      href={`/subjects/${science.slug}/${firstScienceUnit.slug}/`}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-teal-900 transition-colors hover:bg-teal-50"
                    >
                      ابدأ الدرس
                      <ArrowForwardIcon className="size-4" />
                    </AppLink>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4 sm:px-3">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold">
                      كل وحدات العلوم جاهزة
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      تعلّم بالترتيب أو ابدأ من أي وحدة
                    </p>
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-1"
                    aria-hidden="true"
                  >
                    {science.units.map((unit) => (
                      <span
                        key={unit.slug}
                        className="h-1.5 w-4 rounded-full bg-brand/20 last:bg-brand"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -start-2 hidden items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-lg sm:flex">
                <span className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  <CheckCircleIcon className="size-4" />
                </span>
                <span>
                  <span className="block text-[11px] font-extrabold">
                    تقدمك معك
                  </span>
                  <span className="block text-[10px] text-muted">
                    محفوظ على جهازك
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 -mt-6 sm:-mt-8">
        <OverallProgress units={progressUnits} />
      </div>

      <section
        id="subjects"
        aria-labelledby="subjects-heading"
        className="container-page scroll-mt-24 py-12 sm:py-16"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold text-brand">مواد الترم الأول</p>
          <h2
            id="subjects-heading"
            className="mt-2 text-balance text-2xl font-extrabold sm:text-3xl"
          >
            كل موادك في مكان واحد
          </h2>
          <p className="mt-3 text-pretty text-sm leading-7 text-muted sm:text-base sm:leading-8">
            ست مواد أساسية، وبداية جاهزة الآن مع العلوم. اختر مادتك واستكشف
            وحداتها، أو تابع ما ستُضاف قريبًا.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => (
            <SubjectCard key={subject.slug} subject={subject} />
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-line bg-surface/70 p-4 text-xs leading-6 text-muted sm:items-center">
          <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand sm:mt-0" />
          <p>
            المواد التي تحمل علامة «قريبًا» نعمل على إعدادها بنفس الجودة،
            وستظهر وحداتها هنا فور جاهزيتها دون أي روابط مكسورة.
          </p>
        </div>
      </section>

      <section
        id="how"
        aria-labelledby="how-heading"
        className="scroll-mt-24 border-y border-line bg-surface/60"
      >
        <div className="container-page py-12 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold text-brand">
                ابدأ ببساطة
              </p>
              <h2
                id="how-heading"
                className="mt-2 text-balance text-2xl font-extrabold sm:text-3xl"
              >
                ثلاث خطوات، وتكون بدأت
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                رحلة مذاكرة هادئة وواضحة، من أول اختيار المادة حتى تسجيل
                إنجازك.
              </p>
            </div>
            <AppLink
              href={`/subjects/${science.slug}/`}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-brand transition-colors hover:text-brand-strong"
            >
              عرض وحدات العلوم
              <ArrowForwardIcon className="size-4" />
            </AppLink>
          </div>

          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="relative overflow-hidden rounded-2xl border border-line bg-background p-5 shadow-sm sm:p-6"
                >
                  <span
                    className="absolute end-5 top-5 rounded-lg border border-line bg-surface-soft px-2 py-1 text-[10px] font-extrabold tabular-nums text-muted"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/15">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand/20 bg-brand/5 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-brand shadow-sm ring-1 ring-line">
                <NotebookIcon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold">
                  جاهز تبدأ أول وحدة؟
                </p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  التفاعلات الكيميائية وآثارها البيئية — درس تفاعلي كامل
                  بانتظارك.
                </p>
              </div>
            </div>
            <AppLink
              href={`/subjects/${science.slug}/${firstScienceUnit.slug}/`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-extrabold text-on-brand transition-colors hover:bg-brand-strong"
            >
              ابدأ الآن
              <ArrowForwardIcon className="size-4" />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
