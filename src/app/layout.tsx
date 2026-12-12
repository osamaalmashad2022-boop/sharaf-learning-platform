import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "منصة شرف التعليمية | الصف الثالث الإعدادي",
    template: "%s | منصة شرف",
  },
  description:
    "منصة تعليمية عربية للصف الثالث الإعدادي، الترم الأول: دروس العلوم التفاعلية، ومتابعة تقدمك، وباقي المواد تباعًا.",
  applicationName: "منصة شرف التعليمية",
  authors: [{ name: "منصة شرف" }],
  keywords: [
    "الصف الثالث الإعدادي",
    "الترم الأول",
    "العلوم",
    "منصة تعليمية",
    "دروس تفاعلية",
    "MindSmith",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar-EG" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={`${cairo.variable} bg-background font-sans text-foreground antialiased`}>
        <div className="flex min-h-dvh flex-col">
          <a href="#main-content" className="skip-link">
            تخطَّ إلى المحتوى الرئيسي
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
