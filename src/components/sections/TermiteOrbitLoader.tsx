"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { TermiteOrbitLabels } from "./TermiteOrbitScene";

type TermiteOrbitLoaderProps = {
  description: string;
  fallback: ReactNode;
  labels: TermiteOrbitLabels;
  actions?: ReactNode;
};

/** The 3D code starts downloading when the section is this close to the screen, so the first page load stays fast. */
const START_LOADING_MARGIN = "400px";

const placeholder = <div className="aspect-4/3 w-full animate-pulse rounded-3xl bg-brand-50 ring-1 ring-brand-900/10" />;

// The 3D code is large, so it is downloaded only in the browser.
const TermiteOrbitScene = dynamic(() => import("./TermiteOrbitScene"), {
  ssr: false,
  loading: () => placeholder,
});

export default function TermiteOrbitLoader({ description, fallback, labels, actions }: TermiteOrbitLoaderProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [isNearScreen, setIsNearScreen] = useState(false);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNearScreen(true);
        observer.disconnect();
      },
      { rootMargin: START_LOADING_MARGIN },
    );
    observer.observe(holder);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holderRef}>
      {isNearScreen ? (
        <TermiteOrbitScene description={description} fallback={fallback} labels={labels} actions={actions} />
      ) : (
        placeholder
      )}
    </div>
  );
}
