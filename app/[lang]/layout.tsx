import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "../globals.css";
import { Ambient } from "@/components/ambient";
import { I18nProvider } from "@/components/i18n";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToTop } from "@/components/to-top";
import { defaultLocale, getDictionary, hasLocale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n/types";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0605",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL("https://axel-molina.netlify.app"),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: "Axel Molina · Portfolio 2027",
    authors: [{ name: "Axel Molina" }],
    keywords: dict.meta.keywords,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
      siteName: "Axel Molina",
      images: [
        {
          url: `/og/og-${locale}.png`,
          width: 1200,
          height: 630,
          alt: locale === "es"
            ? "Axel Molina, Desarrollador Full Stack: React, Next.js, TypeScript, .NET y AWS"
            : "Axel Molina, Full Stack Developer: React, Next.js, TypeScript, .NET and AWS",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`/og/og-${locale}.png`],
    },
    robots: { index: true, follow: true },
  };
}

function personJsonLd(dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dict.profile.name,
    jobTitle: dict.profile.role,
    email: `mailto:${dict.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Buenos Aires",
      addressCountry: "AR",
    },
    sameAs: [dict.profile.linkedin, dict.profile.github],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "C#",
      ".NET",
      "SQL Server",
      "AWS",
      "AI-Assisted Development",
      "Model Context Protocol (MCP)",
      "Custom skills",
      "Agent orchestration",
    ],
  };
}

export default async function RootLayout({
  children,
  params,
}: LangParams & { children: React.ReactNode }) {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <I18nProvider lang={locale} dict={dict}>
          <ScrollProgress />
          <Ambient />
          <SiteHeader />
          {children}
          <SiteFooter />
          <ToTop />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(dict)) }}
          />
        </I18nProvider>
      </body>
    </html>
  );
}
