"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/components/i18n";

export function ToTop() {
  const { dict } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShow(window.scrollY > 600));
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function handleClick() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      className={`to-top${show ? " show" : ""}`}
      id="toTop"
      type="button"
      aria-label={dict.ui.toTop}
      onClick={handleClick}
    >
      <ArrowUp aria-hidden="true" />
    </button>
  );
}
