/**
 * تقدم الطالب يُحفظ محليًا على جهازه فقط.
 * المفتاح مُصدَّر ويحمل إصدارًا حتى يمكن تطوير شكل البيانات لاحقًا دون كسر القديم.
 */
export const PROGRESS_STORAGE_KEY = "sharaf.progress.v1";
export const PROGRESS_STORAGE_VERSION = 1;
export const PROGRESS_EVENT = "sharaf:progress-changed";

const PROGRESS_LOCK_NAME = "sharaf.progress.v1.lock";

type StoredProgress = {
  version: typeof PROGRESS_STORAGE_VERSION;
  completed: string[];
};

type ProgressLockManager = {
  request<T>(name: string, callback: () => T | Promise<T>): Promise<T>;
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getProgressLockManager(): ProgressLockManager | undefined {
  if (!isBrowser()) return undefined;

  return (navigator as Navigator & { locks?: ProgressLockManager }).locks;
}

async function withProgressLock<T>(
  task: () => T | Promise<T>,
): Promise<T> {
  const locks = getProgressLockManager();
  if (!locks) return task();

  let taskStarted = false;

  try {
    return await locks.request(PROGRESS_LOCK_NAME, () => {
      taskStarted = true;
      return task();
    });
  } catch (error) {
    if (taskStarted) throw error;

    // بعض السياقات تمنع Web Locks؛ نُكمل العملية مباشرة بدل تعطيل الحفظ.
    return task();
  }
}

export function unitProgressKey(subjectSlug: string, unitSlug: string): string {
  return `${subjectSlug}/${unitSlug}`;
}

/**
 * يفكّ بيانات التقدم من نص التخزين نفسه، دون قراءة localStorage مرة ثانية.
 * هذا يضمن أن الواجهة تعرض نفس القيمة التي قارنتها مع الكاش.
 */
export function parseCompletedUnitKeys(raw: string | null): string[] {
  if (!raw) return [];

  try {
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

export function readCompletedUnitKeys(): string[] {
  if (!isBrowser()) return [];

  try {
    return parseCompletedUnitKeys(
      window.localStorage.getItem(PROGRESS_STORAGE_KEY),
    );
  } catch {
    return [];
  }
}

/**
 * يعيد true فقط إذا نجح الحفظ فعليًا في localStorage.
 */
export function writeCompletedUnitKeys(keys: Iterable<string>): boolean {
  if (!isBrowser()) return false;

  const completed = Array.from(new Set(keys)).sort();
  const payload: StoredProgress = {
    version: PROGRESS_STORAGE_VERSION,
    completed,
  };

  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // قد يمنع المتصفح التخزين المحلي؛ لا نُعطّل تجربة الدرس بسبب ذلك.
    return false;
  }

  window.dispatchEvent(new Event(PROGRESS_EVENT));
  return true;
}

export function isUnitCompleted(key: string): boolean {
  return readCompletedUnitKeys().includes(key);
}

export async function setUnitCompleted(
  key: string,
  completed: boolean,
): Promise<boolean> {
  return withProgressLock(() => {
    const keys = new Set(readCompletedUnitKeys());
    if (completed) {
      keys.add(key);
    } else {
      keys.delete(key);
    }
    return writeCompletedUnitKeys(keys);
  });
}

export type ToggleUnitResult =
  | { saved: true; completed: boolean }
  | { saved: false };

/**
 * يقرأ ويعدّل ويكتب تحت قفل مشترك بين التبويبات، حتى لا يمحو
 * إكمال وحدةٍ إكمالَ وحدة أخرى كُتبت من تبويب آخر في اللحظة نفسها.
 */
export async function toggleUnitCompleted(
  key: string,
): Promise<ToggleUnitResult> {
  return withProgressLock(() => {
    const keys = new Set(readCompletedUnitKeys());
    const nextCompleted = !keys.has(key);

    if (nextCompleted) {
      keys.add(key);
    } else {
      keys.delete(key);
    }

    if (!writeCompletedUnitKeys(keys)) {
      return { saved: false };
    }

    return { saved: true, completed: nextCompleted };
  });
}
