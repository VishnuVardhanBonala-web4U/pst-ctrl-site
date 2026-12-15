import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import AnimatedWaves from "@/components/ui/AnimatedWaves";
import FloatingBubbles from "@/components/ui/FloatingBubbles";
import LightBeams from "@/components/ui/LightBeams";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Emoji shown above the title. */
  icon?: string;
  /** Optional buttons shown under the text. */
  children?: ReactNode;
};

/** Green banner with the page title, at the top of every page except Home. */
export default function PageHeader({ title, subtitle, icon, children }: PageHeaderProps) {
  return (
    <section className="animate-gradient relative overflow-hidden bg-linear-to-br from-brand-950 via-brand-800 to-brand-600 bg-[length:200%_200%] pb-24 pt-10 text-white sm:pb-36 sm:pt-14">
      <LightBeams />
      <FloatingBubbles />
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          {icon && (
            <span
              className="animate-float mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-white/25 bg-white/10 text-4xl shadow-glass backdrop-blur-md sm:h-24 sm:w-24 sm:text-5xl"
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
          <h1 className="animate-fade-up mt-4 text-2xl font-bold sm:text-4xl">{title}</h1>
          {subtitle && <p className="animate-fade-up mt-3 text-base text-brand-50 [animation-delay:150ms] sm:mt-4 sm:text-lg">{subtitle}</p>}
          {children && <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center [&>a]:w-full sm:[&>a]:w-auto">{children}</div>}
        </div>
      </Container>
      <AnimatedWaves />
    </section>
  );
}
