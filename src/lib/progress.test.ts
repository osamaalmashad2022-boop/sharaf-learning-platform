import { describe, expect, it } from "vitest";
import {
  parseCompletedUnitKeys,
  PROGRESS_STORAGE_VERSION,
} from "./progress";

describe("parseCompletedUnitKeys", () => {
  it("returns an empty list for missing or invalid payloads", () => {
    expect(parseCompletedUnitKeys(null)).toEqual([]);
    expect(parseCompletedUnitKeys("")).toEqual([]);
    expect(parseCompletedUnitKeys("not-json")).toEqual([]);
    expect(parseCompletedUnitKeys("[]")).toEqual([]);
    expect(
      parseCompletedUnitKeys(
        JSON.stringify({ version: PROGRESS_STORAGE_VERSION + 1, completed: ["a"] }),
      ),
    ).toEqual([]);
    expect(
      parseCompletedUnitKeys(
        JSON.stringify({ version: PROGRESS_STORAGE_VERSION, completed: "nope" }),
      ),
    ).toEqual([]);
  });

  it("keeps string keys only and removes duplicates", () => {
    const raw = JSON.stringify({
      version: PROGRESS_STORAGE_VERSION,
      completed: ["science/a", "science/b", "science/a", 3, null],
    });

    expect(parseCompletedUnitKeys(raw)).toEqual(["science/a", "science/b"]);
  });
});
