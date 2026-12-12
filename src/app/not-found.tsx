import { AppLink } from "@/components/AppLink";
import { ArrowForwardIcon, BookOpenIcon, CompassIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60dvh] flex-col items-center justify-center py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-3xl bg-brand/10 text-brand ring-1 ring-brand/15">
        <CompassIcon className="size-8" />
      </span>
      <p className="mt-6 text-xs font-extrabold text-brand">404</p>
      <h1 className="mt-2 text-balance text-3xl font-extrabold sm:text-4xl">
        الصفحة التي تبحث عنها غير موجودة
      </h1>
      <p className="mt-3 max-w-md text-pretty text-sm leading-8 text-muted">
        ربما تغيّر الرابط أو أن الدرس ما زال قيد الإعداد. يمكنك العودة إلى
        الرئيسية واستكشاف ما هو متاح الآن.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <AppLink
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-extrabold text-on-brand shadow-lg shadow-brand/20 transition-colors hover:bg-brand-strong"
        >
          العودة إلى الرئيسية
          <ArrowForwardIcon className="size-4" />
        </AppLink>
        <AppLink
          href="/subjects/science/"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-extrabold transition-colors hover:bg-surface-soft"
        >
          <BookOpenIcon className="size-4 text-brand" />
          استكشف العلوم
        </AppLink>
      </div>
    </div>
  );
}
