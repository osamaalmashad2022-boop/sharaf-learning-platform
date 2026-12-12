import { z } from "zod";

/**
 * مفردات هوية المواد والألوان المستخدمة في الواجهة.
 * تُبقى ثابتة حتى تتطابق مع مفاتيح الأنماط في src/lib/subject-styles.ts.
 */
export const SUBJECT_SLUGS = [
  "science",
  "arabic",
  "english",
  "math",
  "social-studies",
  "ict",
] as const;

export const SUBJECT_TONES = [
  "emerald",
  "rose",
  "sky",
  "violet",
  "amber",
  "cyan",
] as const;

export const SUBJECT_ICONS = [
  "flask",
  "book",
  "globe",
  "calculator",
  "map",
  "cpu",
] as const;

const slugSchema = z
  .string()
  .min(2, "المعرّف (slug) قصير جدًا")
  .max(80, "المعرّف (slug) طويل جدًا")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "المعرّف (slug) يجب أن يكون بحروف لاتينية صغيرة وأرقام وشرطات فقط");

const mindsmithUrlSchema = z
  .url("رابط MindSmith غير صالح")
  .refine(
    (value) => {
      const url = new URL(value);
      return (
        url.protocol === "https:" &&
        url.hostname === "app.mindsmith.ai" &&
        url.pathname.startsWith("/learn/") &&
        url.pathname.length > "/learn/".length
      );
    },
    {
      message: "الرابط يجب أن يكون درسًا صالحًا من app.mindsmith.ai/learn/",
    },
  );

export const unitSchema = z.object({
  slug: slugSchema,
  order: z.number().int().positive(),
  title: z.string().min(4, "عنوان الوحدة قصير جدًا"),
  summary: z.string().min(12, "وصف الوحدة قصير جدًا"),
  topics: z.array(z.string().min(2)).min(2, "كل وحدة تحتاج موضوعين على الأقل").max(6),
  mindsmithUrl: mindsmithUrlSchema,
});

export const subjectSchema = z.object({
  slug: z.enum(SUBJECT_SLUGS),
  name: z.string().min(2),
  tagline: z.string().min(6),
  description: z.string().min(16),
  icon: z.enum(SUBJECT_ICONS),
  tone: z.enum(SUBJECT_TONES),
  status: z.enum(["available", "coming-soon"]),
  units: z.array(unitSchema),
});

export const curriculumSchema = z
  .object({
    grade: z.string().min(2),
    term: z.string().min(2),
    subjects: z.array(subjectSchema).length(6, "يجب أن يحتوي المنهج على المواد الست"),
  })
  .superRefine((data, ctx) => {
    const subjectSlugs = new Set<string>();
    const unitSlugs = new Set<string>();

    data.subjects.forEach((subject, subjectIndex) => {
      if (subjectSlugs.has(subject.slug)) {
        ctx.addIssue({
          code: "custom",
          message: `معرّف المادة مكرر: ${subject.slug}`,
          path: ["subjects", subjectIndex, "slug"],
        });
      }
      subjectSlugs.add(subject.slug);

      if (subject.status === "available" && subject.units.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: `المادة المتاحة ${subject.slug} يجب أن تحتوي على وحدة واحدة على الأقل`,
          path: ["subjects", subjectIndex, "units"],
        });
      }

      if (subject.status === "coming-soon" && subject.units.length > 0) {
        ctx.addIssue({
          code: "custom",
          message: `المادة ${subject.slug} ما زالت قريبًا، فلا يجب أن تحتوي على وحدات`,
          path: ["subjects", subjectIndex, "units"],
        });
      }

      const orders = new Set<number>();
      subject.units.forEach((unit, unitIndex) => {
        if (unitSlugs.has(unit.slug)) {
          ctx.addIssue({
            code: "custom",
            message: `معرّف الوحدة مكرر عبر المنهج: ${unit.slug}`,
            path: ["subjects", subjectIndex, "units", unitIndex, "slug"],
          });
        }
        unitSlugs.add(unit.slug);

        if (orders.has(unit.order)) {
          ctx.addIssue({
            code: "custom",
            message: `ترتيب الوحدة مكرر داخل ${subject.name}`,
            path: ["subjects", subjectIndex, "units", unitIndex, "order"],
          });
        }
        orders.add(unit.order);
      });
    });

    const missingSubjects = SUBJECT_SLUGS.filter((slug) => !subjectSlugs.has(slug));
    if (missingSubjects.length > 0) {
      ctx.addIssue({
        code: "custom",
        message: `مواد ناقصة من المنهج: ${missingSubjects.join(", ")}`,
        path: ["subjects"],
      });
    }
  });

export type Unit = z.infer<typeof unitSchema>;
export type Subject = z.infer<typeof subjectSchema>;
export type SubjectSlug = Subject["slug"];
export type SubjectTone = Subject["tone"];
export type SubjectIconName = Subject["icon"];
export type Curriculum = z.infer<typeof curriculumSchema>;

const curriculumSource = {
  grade: "الصف الثالث الإعدادي",
  term: "الترم الأول",
  subjects: [
    {
      slug: "science",
      name: "العلوم",
      tagline: "افهم العالم من حولك",
      description:
        "رحلة تفاعلية بين الكيمياء والكهرباء وتنوع الكائنات الحية وتاريخ كوكب الأرض، مصممة لتجعلك تفهم لا تحفظ.",
      icon: "flask",
      tone: "emerald",
      status: "available",
      units: [
        {
          slug: "chemical-reactions-and-environment",
          order: 1,
          title: "الوحدة الأولى: التفاعلات الكيميائية وآثارها البيئية",
          summary:
            "اكتشف كيف تتحد المواد وتتفكك، وكيف تنعكس هذه التفاعلات على الهواء والماء والتربة من حولنا.",
          topics: ["التفاعلات الكيميائية", "البيئة والموارد", "التوازن البيئي"],
          mindsmithUrl:
            "https://app.mindsmith.ai/learn/cmxb2uscg004502nqqn47lx9c",
        },
        {
          slug: "electricity-and-magnetism",
          order: 2,
          title: "الوحدة الثانية: الكهربية والمغناطيسية",
          summary:
            "اكتشف العلاقة بين الكهرباء والمغناطيسية، من الشحنات والتيار إلى المجالات المغناطيسية وتطبيقاتها.",
          topics: ["الشحنة الكهربية", "الدوائر الكهربية", "المغناطيسية"],
          mindsmithUrl:
            "https://app.mindsmith.ai/learn/cmxkq87c2002502lcbze62685",
        },
        {
          slug: "variation-in-living-organisms",
          order: 3,
          title: "الوحدة الثالثة: تنوع الصفات فى الكائنات الحية",
          summary:
            "افهم كيف تختلف الصفات بين الكائنات الحية، وكيف تنتقل هذه الصفات من جيل إلى الجيل التالي.",
          topics: ["تنوع الصفات", "الوراثة", "انتقال الصفات"],
          mindsmithUrl:
            "https://app.mindsmith.ai/learn/cmxks966g005m02qbl6yd3lji",
        },
        {
          slug: "history-of-planet-earth",
          order: 4,
          title: "الوحدة الرابعة: تأريخ كوكب الأرض",
          summary:
            "سافر عبر الزمن لتعرف كيف تشكّلت الأرض، وكيف ساعدتنا الصخور والحفريات على قراءة تاريخها.",
          topics: ["تاريخ الأرض", "الصخور والحفريات", "مقياس الزمن الجيولوجي"],
          mindsmithUrl:
            "https://app.mindsmith.ai/learn/cmxkuhe5a002i09jysqr0c11z",
        },
      ],
    },
    {
      slug: "arabic",
      name: "اللغة العربية",
      tagline: "لغتنا الجميلة، بوعي وإتقان",
      description:
        "نصوص وقواعد وبلاغة وتعبير في رحلة متكاملة تعينك على القراءة الواعية والكتابة السليمة بثقة.",
      icon: "book",
      tone: "rose",
      status: "coming-soon",
      units: [],
    },
    {
      slug: "english",
      name: "اللغة الإنجليزية",
      tagline: "English with confidence",
      description:
        "مفردات وقواعد وقراءة وكتابة بأسلوب واضح ومتدرج، يساعدك على استخدام الإنجليزية في الحياة والدراسة.",
      icon: "globe",
      tone: "sky",
      status: "coming-soon",
      units: [],
    },
    {
      slug: "math",
      name: "الرياضيات",
      tagline: "الجبر والهندسة بخطوات واضحة",
      description:
        "أفكار رياضية مشروحة خطوة بخطوة، مع تدريبات تساعدك على بناء أساس قوي وتفكير منطقي منظم.",
      icon: "calculator",
      tone: "violet",
      status: "coming-soon",
      units: [],
    },
    {
      slug: "social-studies",
      name: "الدراسات الاجتماعية",
      tagline: "التاريخ والجغرافيا والمجتمع",
      description:
        "فهم أعمق لتاريخ مصر وجغرافيتها ومجتمعها، بروابط تربط بين الماضي والحاضر وتجعل المادة أقرب إليك.",
      icon: "map",
      tone: "amber",
      status: "coming-soon",
      units: [],
    },
    {
      slug: "ict",
      name: "ICT",
      tagline: "مهارات رقمية للمستقبل",
      description:
        "أساسيات الحاسوب والإنترنت والتقنيات الحديثة، بأسلوب عملي يبني مهاراتك الرقمية خطوة بخطوة.",
      icon: "cpu",
      tone: "cyan",
      status: "coming-soon",
      units: [],
    },
  ],
} satisfies z.input<typeof curriculumSchema>;

/**
 * يتم التحقق من المنهج بالكامل وقت الاستيراد، أي أثناء بناء Next.js.
 * أي رابط أو معرّف أو بنية غير صحيحة توقف البناء بدل أن تظهر للطالب.
 */
export const curriculum: Curriculum = curriculumSchema.parse(curriculumSource);

export const SUBJECTS: readonly Subject[] = curriculum.subjects;

export const TOTAL_UNITS: number = SUBJECTS.reduce(
  (total, subject) => total + subject.units.length,
  0,
);

export const ALL_UNIT_KEYS: readonly string[] = SUBJECTS.flatMap((subject) =>
  subject.units.map((unit) => `${subject.slug}/${unit.slug}`),
);

export function getSubjectBySlug(slug: string): Subject | undefined {
  return SUBJECTS.find((subject) => subject.slug === slug);
}

export function getUnitBySlug(
  subjectSlug: string,
  unitSlug: string,
): { subject: Subject; unit: Unit; index: number } | undefined {
  const subject = getSubjectBySlug(subjectSlug);
  if (!subject) return undefined;

  const index = subject.units.findIndex((unit) => unit.slug === unitSlug);
  if (index === -1) return undefined;

  return { subject, unit: subject.units[index], index };
}

export function getAllSubjectParams(): Array<{ subject: SubjectSlug }> {
  return SUBJECTS.map((subject) => ({ subject: subject.slug }));
}

export function getAllUnitParams(): Array<{
  subject: SubjectSlug;
  unit: string;
}> {
  return SUBJECTS.flatMap((subject) =>
    subject.units.map((unit) => ({
      subject: subject.slug,
      unit: unit.slug,
    })),
  );
}
