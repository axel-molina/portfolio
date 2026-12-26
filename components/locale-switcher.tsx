"use client";

import Link from "next/link";
import { locales } from "@/lib/i18n";
import { useI18n } from "@/components/i18n";

export function LocaleSwitcher() {
  const { lang } = useI18n();

  return (
    <div className="lang-switch" role="group" aria-label="Idioma / Language">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          className={locale === lang ? "active" : undefined}
          aria-current={locale === lang ? "page" : undefined}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
