import { AppLink } from "@/components/AppLink";
import { GraduationIcon } from "./Icons";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-background/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-20">
        <AppLink
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          aria-label="منصة شرف التعليمية — الصفحة الرئيسية"
        >
          <LogoMark className="size-10 transition-transform duration-300 group-hover:rotate-3 sm:size-11" />
          <span className="min-w-0">
            <span className="block truncate text-base font-extrabold leading-tight sm:text-lg">
              منصة شرف
            </span>
            <span className="mt-0.5 block truncate text-[10px] font-semibold leading-tight text-muted sm:text-[11px]">
              الصف الثالث الإعدادي · الترم الأول
            </span>
          </span>
        </AppLink>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden items-center gap-1 md:flex"
          >
            <AppLink
              href="/#subjects"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-soft hover:text-foreground"
            >
              المواد
            </AppLink>
            <AppLink
              href="/#how"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-soft hover:text-foreground"
            >
              كيف تبدأ؟
            </AppLink>
            <AppLink
              href="/subjects/science/"
              className="me-1 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/5"
            >
              <GraduationIcon className="size-4" />
              العلوم
            </AppLink>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
