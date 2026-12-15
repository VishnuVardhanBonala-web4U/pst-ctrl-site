"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** The final number, e.g. 5000. */
  endValue: number;
  /** Number of digits after the dot, e.g. 1 for a rating like 4.8. */
  decimals?: number;
  /** Text after the number, e.g. "+" or " ★". */
  suffix?: string;
};

const COUNT_DURATION_IN_MS = 1600;

function formatNumber(value: number, decimals: number): string {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Starts slow, ends slow: feels smoother than counting at a constant speed. */
function easeOut(progress: number): number {
  return 1 - Math.pow(1 - progress, 3);
}

/**
 * Number that counts up from 0 when it scrolls into view.
 * The page is built with the final number already inside, so Google and
 * visitors without JavaScript (or with "reduce motion") see the real value.
 */
export default function CountUp({ endValue, decimals = 0, suffix = "" }: CountUpProps) {
  const [shownValue, setShownValue] = useState(endValue);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationFrame = 0;

    function startCounting() {
      const startTime = performance.now();

      function showNextStep(currentTime: number) {
        const progress = Math.min((currentTime - startTime) / COUNT_DURATION_IN_MS, 1);
        setShownValue(endValue * easeOut(progress));
        if (progress < 1) animationFrame = requestAnimationFrame(showNextStep);
      }

      animationFrame = requestAnimationFrame(showNextStep);
    }

    // Go back to 0 and wait until the visitor scrolls here, then count up.
    setShownValue(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startCounting();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [endValue]);

  return (
    <span ref={elementRef}>
      {formatNumber(shownValue, decimals)}
      {suffix}
    </span>
  );
}
