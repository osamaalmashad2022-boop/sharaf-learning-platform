import { AppLink } from "@/components/AppLink";
import { ClockIcon, InfoIcon } from "./Icons";
import { LogoMark } from "./LogoMark";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface/60">
      <div className="container-page py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <AppLink
              href="/"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <LogoMark className="size-11" />
              <span>
                <span className="block text-lg font-extrabold">منصة شرف</span>
                <span className="block text-xs font-semibold text-muted">
                  تعلّم بفهم، وتقدّم بثقة
                </span>
              </span>
            </AppLink>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              منصة تعليمية عربية تجمع مواد الصف الثالث الإعدادي في تجربة
              هادئة وواضحة، مع دروس تفاعلية ومتابعة لتقدمك خطوة بخطوة.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-background px-3 py-1.5 text-xs font-semibold text-muted">
              <ClockIcon className="size-3.5 text-brand" />
              نضيف المواد المتبقية تباعًا
            </div>
          </div>

          <div>
            <h2 className="text-sm font-extrabold">تنقّل سريع</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <AppLink
                  href="/"
                  className="text-muted transition-colors hover:text-brand"
                >
                  الصفحة الرئيسية
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/#subjects"
                  className="text-muted transition-colors hover:text-brand"
                >
                  مواد الترم الأول
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/subjects/science/"
                  className="text-muted transition-colors hover:text-brand"
                >
                  مادة العلوم
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/subjects/science/chemical-reactions-and-environment/"
                  className="text-muted transition-colors hover:text-brand"
                >
                  أول درس في العلوم
                </AppLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-extrabold">ملاحظات مهمة</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li className="flex items-start gap-2">
                <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>تقدمك محفوظ على جهازك فقط، دون إنشاء حساب.</span>
              </li>
              <li className="flex items-start gap-2">
                <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>دروس العلوم التفاعلية تُفتح من منصة MindSmith.</span>
              </li>
              <li className="flex items-start gap-2">
                <InfoIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>المواد الأخرى ستظهر هنا فور الانتهاء من إعدادها.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} منصة شرف التعليمية. جميع الحقوق محفوظة.</p>
          <p className="font-semibold">
            صُنعت بعناية لطلاب الصف الثالث الإعدادي في مصر
          </p>
        </div>
      </div>
    </footer>
  );
}
