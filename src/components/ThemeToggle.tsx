"use client";

import { useEffect, useState } from "react";
import {
  applyTheme,
  readStoredTheme,
  storeTheme,
  type Theme,
} from "@/lib/theme";
import { MoonIcon, SunIcon } from "./Icons";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = readStoredTheme();
    applyTheme(stored);
    setTheme(stored);
  }, []);

  const isDark = theme === "dark";

  function handleToggle() {
    const nextTheme: Theme = isDark ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
    storeTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      aria-label={
        isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"
      }
      title={isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن"}
      className="group inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-1.5 text-foreground shadow-sm transition-colors duration-300 hover:border-brand/40 hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <span className="relative flex size-7 items-center justify-center rounded-full bg-surface-soft text-brand transition-transform duration-300 group-hover:scale-105">
        {isDark ? (
          <SunIcon className="size-4" />
        ) : (
          <MoonIcon className="size-4" />
        )}
      </span>
      <span className="hidden pe-1.5 text-xs font-bold sm:inline">
        {isDark ? "فاتح" : "داكن"}
      </span>
    </button>
  );
}
