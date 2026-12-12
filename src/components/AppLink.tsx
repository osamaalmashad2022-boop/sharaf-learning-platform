import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * في التصدير الثابت لا تتوفر ملفات التحميل المسبق لشرائح المسارات الديناميكية،
 * لذا نعطّل التحميل المسبق ونبقي التنقل من جانب العميل يعمل بشكل طبيعي.
 */
export function AppLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
