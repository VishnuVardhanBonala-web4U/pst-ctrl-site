"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Keep these in step with the "shown" transition in globals.css.
const REVEAL_DURATION_IN_MS = 800;
const DELAY_BETWEEN_NEIGHBOURS_IN_MS = 120;
const MAXIMUM_NEIGHBOURS_DELAYED = 3;

// Marks used on the `data-reveal` attribute. An empty value means "not looked at yet".
const HIDDEN = "hidden";
const SHOWN = "shown";

function isReducedMotionPreferred(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Things already visible (or above the screen) when the page opens are never hidden, so nothing flashes. */
function isAlreadyOnScreen(element: HTMLElement): boolean {
  return element.getBoundingClientRect().top < window.innerHeight;
}

/** Fades the element in, then removes our mark so normal hover effects work again. */
function revealElement(element: HTMLElement, delayInMs: number) {
  element.style.setProperty("--reveal-delay", `${delayInMs}ms`);
  element.dataset.reveal = SHOWN;

  window.setTimeout(() => {
    element.removeAttribute("data-reveal");
    element.style.removeProperty("--reveal-delay");
  }, REVEAL_DURATION_IN_MS + delayInMs + 100);
}

/** Neighbours that appear together come in one after another, not all at once. */
function revealEntries(entries: IntersectionObserverEntry[], observer: IntersectionObserver) {
  const visibleEntries = entries.filter((entry) => entry.isIntersecting);

  visibleEntries.forEach((entry, position) => {
    observer.unobserve(entry.target);
    const neighbourNumber = Math.min(position, MAXIMUM_NEIGHBOURS_DELAYED);
    revealElement(entry.target as HTMLElement, neighbourNumber * DELAY_BETWEEN_NEIGHBOURS_IN_MS);
  });
}

/**
 * Shows nothing. Makes every element marked with `data-reveal` fade in
 * when the visitor scrolls to it. Without JavaScript (or with "reduce motion" on)
 * everything is simply visible, so the page text always stays readable.
 */
export default function ScrollReveal() {
  const currentPath = usePathname();

  // Runs again on every page change, because new pages bring new elements.
  useEffect(() => {
    if (isReducedMotionPreferred()) return;

    const observer = new IntersectionObserver(revealEntries, {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px",
    });

    const waitingElements = document.querySelectorAll<HTMLElement>(
      `[data-reveal=""], [data-reveal="${HIDDEN}"]`,
    );

    waitingElements.forEach((element) => {
      const isNew = element.dataset.reveal === "";
      if (isNew && isAlreadyOnScreen(element)) {
        element.removeAttribute("data-reveal");
        return;
      }
      element.dataset.reveal = HIDDEN;
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [currentPath]);

  return null;
}
