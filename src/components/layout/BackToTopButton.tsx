"use client";

import { useEffect, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";

type BackToTopButtonProps = {
  label: string;
};

/** The button appears after the visitor has scrolled down this far (in pixels). */
const SHOW_AFTER_SCROLL_IN_PIXELS = 600;

/** Round button in the bottom-left corner that brings the visitor back to the top of a long page. */
export default function BackToTopButton({ label }: BackToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function showOrHideButton() {
      setIsVisible(window.scrollY > SHOW_AFTER_SCROLL_IN_PIXELS);
    }

    showOrHideButton();
    window.addEventListener("scroll", showOrHideButton, { passive: true });
    return () => window.removeEventListener("scroll", showOrHideButton);
  }, []);

  function scrollToTop() {
    // Visitors who prefer less motion jump straight up instead of gliding.
    const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersLessMotion ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      tabIndex={isVisible ? 0 : -1}
      // On phones it sits above the Call / WhatsApp bar at the bottom.
      className={`fixed bottom-20 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br from-brand-600 to-brand-800 text-white shadow-lift ring-2 ring-white/70 transition duration-300 ease-smooth hover:-translate-y-1 hover:from-accent-400 hover:to-accent-500 hover:text-brand-950 active:scale-95 sm:bottom-6 sm:left-6 sm:h-12 sm:w-12 ${
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ChevronDownIcon width={22} height={22} className="rotate-180" />
    </button>
  );
}
