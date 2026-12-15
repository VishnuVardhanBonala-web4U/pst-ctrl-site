import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

/** White box with a border and light shadow. Used for services, products, reviews and so on. */
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div data-reveal="" className={`rounded-2xl border border-white/60 bg-white/80 p-5 shadow-soft ring-1 ring-brand-900/5 backdrop-blur-md transition duration-300 ease-smooth hover:border-brand-200 hover:shadow-lift sm:p-6 ${className}`}>
      {children}
    </div>
  );
}
