"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { useI18n } from "@/components/i18n";

export function SiteHeader() {
  const { dict } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = dict.navigation
      .map((item) => {
        const element = document.querySelector<HTMLElement>(item.href);
        return element ? { href: item.href, element } : null;
      })
      .filter((entry): entry is { href: string; element: HTMLElement } => entry !== null);

    let frame = 0;

    function update() {
      const y = window.scrollY;
      setScrolled(y > 24);
      let current: string | null = null;
      for (const section of sections) {
        // 120 = --nav-h (72) plus the section top padding; keep in sync with
        // the scroll-margin-top on section in globals.css.
        if (section.element.getBoundingClientRect().top <= 120) {
          current = section.href;
        }
      }
      setActive(current);
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dict.navigation]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
        <div className="container">
          <a className="brand" href="#top" aria-label={`${dict.profile.name}, inicio`}>
            <BrandMark gradientId="brand-nav" />
            {dict.profile.name.toUpperCase()}
          </a>
          <nav className="nav-links" aria-label={dict.ui.nav.navAria}>
            {dict.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={active === item.href ? "active" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <LocaleSwitcher />
            <button
              className="nav-burger"
              id="burger"
              type="button"
              aria-label={open ? dict.ui.nav.close : dict.ui.nav.open}
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <nav
        className={`mobile-menu${open ? " open" : ""}`}
        id="mobileMenu"
        aria-label={dict.ui.nav.mobileAria}
      >
        {dict.mobileNavigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
