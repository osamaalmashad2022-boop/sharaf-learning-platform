import { describe, expect, it } from "vitest";
import {
  ALL_UNIT_KEYS,
  SUBJECTS,
  SUBJECT_SLUGS,
  TOTAL_UNITS,
  curriculum,
} from "./curriculum";
import { PROGRESS_STORAGE_KEY } from "@/lib/progress";

describe("بيانات المنهج", () => {
  it("تحتوي على المواد الست المقررة للترم الأول", () => {
    expect(curriculum.subjects).toHaveLength(6);
    expect(SUBJECTS.map((subject) => subject.slug).sort()).toEqual(
      [...SUBJECT_SLUGS].sort(),
    );
    expect(curriculum.grade).toBe("الصف الثالث الإعدادي");
    expect(curriculum.term).toBe("الترم الأول");
  });

  it("كل وحدة علوم لها رابط MindSmith صالح وفريد", () => {
    const science = SUBJECTS.find((subject) => subject.slug === "science");

    expect(science).toBeDefined();
    expect(science?.units).toHaveLength(4);

    const urls = new Set<string>();

    science?.units.forEach((unit) => {
      const url = new URL(unit.mindsmithUrl);
      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe("app.mindsmith.ai");
      expect(url.pathname).toMatch(/^\/learn\/[a-z0-9]+$/i);
      expect(urls.has(unit.mindsmithUrl)).toBe(false);
      urls.add(unit.mindsmithUrl);
    });
  });

  it("معرّفات المواد والوحدات فريدة، ومفاتيح التقدم كذلك", () => {
    const subjectSlugs = SUBJECTS.map((subject) => subject.slug);
    const unitSlugs = SUBJECTS.flatMap((subject) =>
      subject.units.map((unit) => unit.slug),
    );

    expect(new Set(subjectSlugs).size).toBe(subjectSlugs.length);
    expect(new Set(unitSlugs).size).toBe(unitSlugs.length);
    expect(new Set(ALL_UNIT_KEYS).size).toBe(ALL_UNIT_KEYS.length);
    expect(ALL_UNIT_KEYS).toHaveLength(TOTAL_UNITS);
    expect(TOTAL_UNITS).toBe(4);
  });

  it("المواد غير الجاهزة تعرض حالة (قريبًا) بدون وحدات وهمية", () => {
    const comingSoon = SUBJECTS.filter(
      (subject) => subject.status === "coming-soon",
    );

    expect(comingSoon).toHaveLength(5);
    comingSoon.forEach((subject) => {
      expect(subject.units).toHaveLength(0);
    });
  });

  it("مفتاح تقدم الطالب مُصدَّر ويحمل إصدارًا", () => {
    expect(PROGRESS_STORAGE_KEY).toMatch(/^sharaf\.progress\.v\d+$/);
  });
});
