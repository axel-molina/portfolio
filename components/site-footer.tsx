import { lang } from "next/root-params";
import { BrandMark } from "@/components/brand-mark";
import { getDictionaryForLocale } from "@/lib/i18n";

export async function SiteFooter() {
  const dict = getDictionaryForLocale(await lang());

  return (
    <footer>
      <div className="container">
        <a className="brand" href="#top" aria-label={dict.ui.toTop}>
          <BrandMark gradientId="brand-footer" />
          {dict.profile.name.toUpperCase()}
        </a>
        <nav className="foot-links" aria-label={dict.ui.footer.aria}>
          {dict.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="foot-copy">{dict.ui.footer.copy}</p>
      </div>
    </footer>
  );
}
