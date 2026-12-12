/**
 * تقدم الطالب يُحفظ محليًا على جهازه فقط.
 * المفتاح مُصدَّر ويحمل إصدارًا حتى يمكن تطوير شكل البيانات لاحقًا دون كسر القديم.
 */
export const PROGRESS_STORAGE_KEY = "sharaf.progress.v1";
export const PROGRESS_STORAGE_VERSION = 1;
export const PROGRESS_EVENT = "sharaf:progress-changed";

type StoredProgress = {
  version: typeof PROGRESS_STORAGE_VERSION;
  completed: string[];
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function unitProgressKey(subjectSlug: string, unitSlug: string): string {
  return `${subjectSlug}/${unitSlug}`;
}

export function readCompletedUnitKeys(): string[] {
  if (!isBrowser()) return [];

  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return [];

    const record = parsed as Partial<StoredProgress>;
    if (
      record.version !== PROGRESS_STORAGE_VERSION ||
      !Array.isArray(record.completed)
    ) {
      return [];
    }

    return Array.from(
      new Set(record.completed.filter((key) => typeof key === "string")),
    );
  } catch {
    return [];
  }
}

export function writeCompletedUnitKeys(keys: Iterable<string>): void {
  if (!isBrowser()) return;

  const completed = Array.from(new Set(keys)).sort();
  const payload: StoredProgress = {
    version: PROGRESS_STORAGE_VERSION,
    completed,
  };

  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // قد يمنع المتصفح التخزين المحلي؛ لا نُعطّل تجربة الدرس بسبب ذلك.
  }

  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function isUnitCompleted(key: string): boolean {
  return readCompletedUnitKeys().includes(key);
}

export function setUnitCompleted(key: string, completed: boolean): void {
  const keys = new Set(readCompletedUnitKeys());
  if (completed) {
    keys.add(key);
  } else {
    keys.delete(key);
  }
  writeCompletedUnitKeys(keys);
}

/**
 * يعيد الحالة الجديدة للوحدة بعد التبديل.
 */
export function toggleUnitCompleted(key: string): boolean {
  const keys = new Set(readCompletedUnitKeys());
  const nextCompleted = !keys.has(key);

  if (nextCompleted) {
    keys.add(key);
  } else {
    keys.delete(key);
  }

  writeCompletedUnitKeys(keys);
  return nextCompleted;
}
