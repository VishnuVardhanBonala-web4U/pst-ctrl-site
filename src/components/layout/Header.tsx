import Link from "next/link";
import { PhoneIcon, ShieldIcon, pageIcons } from "@/components/ui/icons";
import { businessInfo } from "@/config/business-info";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { getPhoneCallLink, getWhatsAppLink } from "@/utils/contact-links";
import { buildPageLink } from "@/utils/language-paths";
import { buildMainMenuItems, buildMenuItems } from "@/utils/navigation-menu";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

/** Top bar of every page: business name, page menu, language dropdown and call button. */
export default async function Header() {
  const currentLanguage = await getCurrentLanguage();
  const translations = await getTranslations();

  const homeLink = buildPageLink(currentLanguage, "");
  const mainMenuItems = buildMainMenuItems(currentLanguage, translations);
  const allMenuItems = buildMenuItems(currentLanguage, translations);
  const callLink = getPhoneCallLink();

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/90 shadow-soft backdrop-blur-xl">
      {/* Wider and taller than the page content below, so the header feels roomy.
          Fits every width: phones (logo + language + menu), tablets (+ Call Now), laptops from 1280px (full menu, Call Now as an icon),
          big screens from 1536px (full menu + glass number card). */}
      <div className="mx-auto flex h-16 w-full max-w-[96rem] items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 xl:px-8 2xl:px-14">
        <Link
          href={homeLink}
          className="flex min-w-0 items-center gap-3 text-sm font-bold leading-tight text-brand-800 min-[400px]:text-base sm:text-xl"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-500 to-brand-800 text-white shadow-md shadow-brand-700/30 sm:h-12 sm:w-12">
            <ShieldIcon width={24} height={24} />
          </span>
          {businessInfo.name}
        </Link>

        <nav aria-label={translations.navigation.mainMenuLabel} className="hidden items-center gap-4 xl:flex 2xl:gap-8">
          {mainMenuItems.map((menuItem) => {
            const MenuIcon = pageIcons[menuItem.icon];

            return (
            <Link
              key={menuItem.link}
              href={menuItem.link}
              className="group relative inline-flex items-center gap-2 whitespace-nowrap py-1 text-sm font-semibold text-zinc-800 2xl:text-base transition duration-300 hover:-translate-y-px hover:text-brand-800 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent-500 after:transition-transform after:duration-300 after:ease-smooth hover:after:scale-x-100"
            >
              {/* Icons from 1366px (normal laptops). Below that the menu has no room for them. */}
              <MenuIcon width={18} height={18} className="hidden text-brand-600 transition duration-300 group-hover:text-accent-500 min-[1366px]:block" />
              {menuItem.label}
            </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher
            currentLanguage={currentLanguage}
            label={translations.languageSwitcher.label}
            changeHint={translations.languageSwitcher.changeHint}
          />

          <a
            href={callLink}
            className="hidden items-center gap-2 whitespace-nowrap rounded-xl bg-linear-to-r from-brand-600 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-700/30 transition hover:-translate-y-0.5 hover:shadow-lg md:inline-flex min-[1366px]:hidden"
          >
            <PhoneIcon width={18} height={18} />
            {/* From 1280px the menu needs the room, so only the phone icon stays. From 1366px the button is gone (the Call button at the bottom stays) and the menu gets icons. */}
            <span className="xl:sr-only">{translations.contact.callNow}</span>
          </a>

          {/* Visiting-card style box with the business name and mobile number, on big screens only, 1536px and wider (smaller screens keep the Call Now button). */}
          {/* Glass card: colourful shapes drift slowly behind a frosted glass layer, and a light shine sweeps across when the mouse is over it. */}
          <div className="group relative hidden overflow-hidden rounded-2xl shadow-glass 2xl:block">
            <span
              aria-hidden="true"
              className="animate-blob pointer-events-none absolute -left-3 -top-4 h-14 w-14 rounded-full bg-brand-400/70 blur-xl"
            />
            <span
              aria-hidden="true"
              className="animate-blob pointer-events-none absolute -bottom-5 right-0 h-14 w-16 rounded-full bg-accent-400/80 blur-xl [animation-delay:-6s]"
            />
            <a
              href={callLink}
              aria-label={`${translations.contact.callNow}: ${businessInfo.contact.phoneNumberForDisplay}`}
              className="relative flex items-center gap-3 rounded-2xl bg-white/40 py-2 pl-2.5 pr-5 ring-1 ring-inset ring-white/80 backdrop-blur-md transition duration-300 group-hover:bg-white/55"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[60%] top-0 h-full w-1/3 -skew-x-12 bg-white/70 group-hover:animate-shine"
              />
              <span className="animate-pulse-gold flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent-300 to-accent-500 text-brand-950 shadow-md transition duration-300 group-hover:scale-110">
                <PhoneIcon width={20} height={20} className="group-hover:animate-wiggle" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-800">{translations.contact.tapToCall}</span>
                <span className="mt-0.5 text-lg font-bold tracking-wide text-brand-950">{businessInfo.contact.phoneNumberForDisplay}</span>
              </span>
            </a>
          </div>

          <MobileMenu
            menuItems={allMenuItems}
            callLink={callLink}
            callLabel={translations.contact.callNow}
            whatsAppLink={getWhatsAppLink(translations.contact.whatsAppGreeting)}
            menuLabel={translations.navigation.mainMenuLabel}
            openMenuLabel={translations.navigation.openMenu}
            closeMenuLabel={translations.navigation.closeMenu}
          />
        </div>
      </div>
    </header>
  );
}
