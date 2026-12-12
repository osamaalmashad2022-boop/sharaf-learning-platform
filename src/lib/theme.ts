export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "sharaf.theme.v1";
export const DEFAULT_THEME: Theme = "light";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

export function readStoredTheme(): Theme {
  if (typeof window === "undefined") return DEFAULT_THEME;

  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function storeTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // اختيار الثيم يظل ساريًا في الصفحة الحالية حتى لو مُنع التخزين.
  }
}

/**
 * سكربت صغير يعمل قبل الرسم لتطبيق الثيم المحفوظ.
 * الفاتح هو الافتراضي دائمًا، ولا نقرأ تفضيل النظام إطلاقًا.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var theme=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(theme==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}}catch(e){document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}})();`;
