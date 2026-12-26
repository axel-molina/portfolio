import Link from "next/link";
import { lang } from "next/root-params";
import { defaultLocale, hasLocale } from "@/lib/i18n";

export default async function NotFound() {
  const raw = await lang();
  const locale = hasLocale(raw) ? raw : defaultLocale;
  const isEs = locale === "es";

  return (
    <main className="notfound">
      <div className="container notfound-inner">
        <span className="eyebrow">
          <i />
          404
        </span>
        <h1 className="sec-title">{isEs ? "Página no encontrada" : "Page not found"}</h1>
        <p className="sec-sub">
          {isEs
            ? "La página que buscás no existe o cambió de lugar."
            : "The page you're looking for doesn't exist or has moved."}
        </p>
        <Link className="btn btn-primary" href={`/${locale}`}>
          {isEs ? "Volver al inicio" : "Back to home"}
        </Link>
      </div>
    </main>
  );
}
