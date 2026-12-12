"use client";

import { useSyncExternalStore } from "react";
import {
  parseCompletedUnitKeys,
  PROGRESS_EVENT,
  PROGRESS_STORAGE_KEY,
} from "./progress";

const EMPTY: readonly string[] = [];
let cachedRaw: string | null | undefined;
let cachedSnapshot: readonly string[] = EMPTY;

function getSnapshot(): readonly string[] {
  if (typeof window === "undefined") return EMPTY;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
  } catch {
    return EMPTY;
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parseCompletedUnitKeys(raw);
  }

  return cachedSnapshot;
}

function getServerSnapshot(): readonly string[] {
  return EMPTY;
}

function subscribe(onStoreChange: () => void): () => void {
  const handleChange = () => onStoreChange();

  window.addEventListener("storage", handleChange);
  window.addEventListener(PROGRESS_EVENT, handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(PROGRESS_EVENT, handleChange);
  };
}

export function useCompletedUnits(): readonly string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
