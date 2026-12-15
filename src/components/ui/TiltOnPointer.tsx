"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type TiltOnPointerProps = {
  children: ReactNode;
  /** How far the picture turns left-right and up-down at the edges, in degrees. */
  maxTurnInDegrees?: number;
  className?: string;
};

const DEFAULT_MAX_TURN_IN_DEGREES = 12;
const PERSPECTIVE_IN_PIXELS = 1100;
const FOLLOW_POINTER_TRANSITION = "transform 120ms ease-out";
const BACK_TO_REST_TRANSITION = "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Makes what is inside turn in 3D towards the mouse (or the finger), like looking at it from another side,
 * with a soft light that follows the pointer. When the pointer leaves, it glides back.
 * Visitors who prefer less motion get no turning.
 */
export default function TiltOnPointer({
  children,
  maxTurnInDegrees = DEFAULT_MAX_TURN_IN_DEGREES,
  className = "",
}: TiltOnPointerProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function isLessMotionPreferred(): boolean {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function turnTowardsPointer(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card || isLessMotionPreferred()) return;

    const box = card.getBoundingClientRect();
    // From -0.5 (left / top edge) to +0.5 (right / bottom edge).
    const sideShare = (event.clientX - box.left) / box.width - 0.5;
    const heightShare = (event.clientY - box.top) / box.height - 0.5;

    card.style.transition = FOLLOW_POINTER_TRANSITION;
    card.style.transform = `rotateY(${(sideShare * 2 * maxTurnInDegrees).toFixed(2)}deg) rotateX(${(-heightShare * 2 * maxTurnInDegrees * 0.75).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--light-x", `${((sideShare + 0.5) * 100).toFixed(0)}%`);
    card.style.setProperty("--light-y", `${((heightShare + 0.5) * 100).toFixed(0)}%`);
    card.style.setProperty("--light-opacity", "1");
  }

  function turnBackToRest() {
    const card = cardRef.current;
    if (!card) return;

    card.style.transition = BACK_TO_REST_TRANSITION;
    card.style.transform = "rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)";
    card.style.setProperty("--light-opacity", "0");
  }

  return (
    <div style={{ perspective: `${PERSPECTIVE_IN_PIXELS}px` }} className={className}>
      <div
        ref={cardRef}
        onPointerMove={turnTowardsPointer}
        onPointerLeave={turnBackToRest}
        onPointerCancel={turnBackToRest}
        // "pan-y": on phones the page still scrolls up and down, and a sideways drag turns the picture.
        style={{ transformStyle: "preserve-3d", willChange: "transform", touchAction: "pan-y" }}
        className="relative"
      >
        {children}
        {/* Soft light that follows the pointer. Only decoration. */}
        <span
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at var(--light-x, 50%) var(--light-y, 50%), rgb(255 255 255 / 0.35), transparent 55%)",
            opacity: "var(--light-opacity, 0)",
          }}
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        />
      </div>
    </div>
  );
}
