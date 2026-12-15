import { navigationLinks, type NavigationLink, type PageIconName } from "@/data/navigation-links";
import type { Translations } from "@/translations/get-translations";
import type { Language } from "@/translations/languages";
import { buildPageLink } from "./language-paths";

export type MenuItem = {
  /** Which icon to show next to the name in the phone menu. */
  icon: PageIconName;
  label: string;
  link: string;
};

function buildMenuItem(
  navigationLink: NavigationLink,
  language: Language,
  translations: Translations,
): MenuItem {
  return {
    icon: navigationLink.icon,
    label: translations.navigation[navigationLink.labelKey],
    link: buildPageLink(language, navigationLink.pagePath),
  };
}

/** Every page, with text and links in the chosen language. Used in the footer and the phone menu. */
export function buildMenuItems(language: Language, translations: Translations): MenuItem[] {
  return navigationLinks.map((navigationLink) =>
    buildMenuItem(navigationLink, language, translations),
  );
}

/** Only the main pages, for the menu in the top bar of computers. */
export function buildMainMenuItems(language: Language, translations: Translations): MenuItem[] {
  return navigationLinks
    .filter((navigationLink) => navigationLink.showInMainMenu)
    .map((navigationLink) => buildMenuItem(navigationLink, language, translations));
}
