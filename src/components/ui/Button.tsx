import type { ReactNode } from "react";
import Link from "next/link";

/** "accent" is the gold button for the most important action. "light" and "lightOutline" are for dark backgrounds. */
type ButtonVariant = "primary" | "accent" | "secondary" | "whatsApp" | "light" | "lightOutline";

type ButtonProps = {
  /** Page link ("/en/services/") or outside link ("tel:...", "https://..."). */
  link: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  opensInNewTab?: boolean;
  className?: string;
};

const baseClassName =
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 font-semibold transition duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:scale-95 before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:w-1/2 before:-skew-x-12 before:bg-white/30 hover:before:animate-shine";

const variantClassNames: Record<ButtonVariant, string> = {
  primary: "bg-linear-to-r from-brand-600 to-brand-700 text-white shadow-md shadow-brand-700/30 hover:from-brand-700 hover:to-brand-800",
  accent: "bg-accent-400 text-brand-950 shadow-md shadow-accent-500/40 hover:bg-accent-300",
  secondary: "border border-brand-700 text-brand-800 hover:bg-brand-50",
  whatsApp: "bg-emerald-700 text-white hover:bg-emerald-800",
  light: "bg-white text-brand-800 hover:bg-brand-50",
  lightOutline: "border border-white text-white hover:bg-white/10",
};

/** Pages of our own website start with "/". Everything else (tel:, https:, mailto:) is an outside link. */
function isPageOfThisWebsite(link: string): boolean {
  return link.startsWith("/");
}

/** Clickable button for any link: pages, phone calls, WhatsApp, Instagram. */
export default function Button({
  link,
  children,
  variant = "primary",
  icon,
  opensInNewTab = false,
  className = "",
}: ButtonProps) {
  const allClassNames = `${baseClassName} ${variantClassNames[variant]} ${className}`;

  if (isPageOfThisWebsite(link)) {
    return (
      <Link href={link} className={allClassNames}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <a
      href={link}
      className={allClassNames}
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noopener noreferrer" : undefined}
    >
      {icon}
      {children}
    </a>
  );
}
