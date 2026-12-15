/** Which icon (from components/ui/icons.tsx) belongs to each page in the phone menu. */
export type PageIconName =
  | "home"
  | "services"
  | "products"
  | "gallery"
  | "testimonials"
  | "areas"
  | "about"
  | "faq"
  | "contact";

export type NavigationLink = {
  /** Page address after the language, e.g. "services" gives /en/services/. Empty means home. */
  pagePath: string;
  /** Name of the menu text inside "navigation" in the translation files. */
  labelKey:
    | "home"
    | "services"
    | "products"
    | "gallery"
    | "testimonials"
    | "areas"
    | "about"
    | "faq"
    | "contact";
  /** Which icon to show next to the name in the phone menu. */
  icon: PageIconName;
  /** false means the page is only in the footer and the phone menu, to keep the top bar short. */
  showInMainMenu: boolean;
};

/** All pages of the website, in menu order. */
export const navigationLinks: NavigationLink[] = [
  { pagePath: "", labelKey: "home", icon: "home", showInMainMenu: true },
  { pagePath: "services", labelKey: "services", icon: "services", showInMainMenu: true },
  // Products page is switched off for now. To show it again: remove the comment here and rename the
  // folder src/app/[language]/_products back to "products".
  // { pagePath: "products", labelKey: "products", icon: "products", showInMainMenu: true },
  { pagePath: "gallery", labelKey: "gallery", icon: "gallery", showInMainMenu: true },
  { pagePath: "testimonials", labelKey: "testimonials", icon: "testimonials", showInMainMenu: true },
  { pagePath: "areas", labelKey: "areas", icon: "areas", showInMainMenu: true },
  { pagePath: "about", labelKey: "about", icon: "about", showInMainMenu: true },
  { pagePath: "faq", labelKey: "faq", icon: "faq", showInMainMenu: false },
  { pagePath: "contact", labelKey: "contact", icon: "contact", showInMainMenu: true },
];
