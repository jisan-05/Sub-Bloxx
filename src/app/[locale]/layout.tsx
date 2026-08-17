import type { Metadata, Viewport } from "next";
import "../globals.css";
import { getDirection, Locale } from "@/lib/i18n/config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getDictionary } from "@/lib/i18n/getDictionary";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "SUN BLOXX — Nano Ceramic Tint, PPF & Solar Protection | Riyadh",
  description:
    "Riyadh's premier studio for nano ceramic window tinting, paint protection film (PPF), and architectural solar solutions for luxury cars, villas, and commercial buildings.",
  keywords: [
    "Sun Bloxx",
    "Nano Ceramic Tint Riyadh",
    "Car Tinting Riyadh",
    "PPF Riyadh",
    "Paint Protection Film Riyadh",
    "Home Window Film Riyadh",
    "Commercial Solar Film Riyadh",
    "عازل حراري الرياض",
    "تظليل نانو سيراميك",
    "حماية PPF الرياض"
  ],
  authors: [{ name: "SUN BLOXX" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale as Locale;
  const dir = getDirection(locale);
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={dir} className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Tajawal:wght@400;500;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-neutral-950 text-neutral-50 antialiased selection:bg-[#FCC101]/30 selection:text-white flex flex-col min-h-screen">
        <Header locale={locale} dict={dict} />
        <main className="flex-grow">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
