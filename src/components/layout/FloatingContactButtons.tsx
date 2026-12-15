import type { ReactNode } from "react";
import { WhatsAppIcon, PhoneIcon } from "@/components/ui/icons"; // add InstagramIcon back when Instagram is switched on
import { businessInfo } from "@/config/business-info";
import { getTranslations } from "@/translations/get-translations";
import {
  // getInstagramMessageLink, // switched off for now
  getPhoneCallLink,
  getWhatsAppLink,
} from "@/utils/contact-links";

// Brand names are the same in every language.
const WHATSAPP_NAME = "WhatsApp";
// const INSTAGRAM_NAME = "Instagram"; // switched off for now

type ContactButtonProps = {
  link: string;
  /** Read aloud by screen readers. */
  fullLabel: string;
  /** Short text under the icon on phones. */
  shortLabel: string;
  icon: ReactNode;
  circleColorClassName: string;
  /** Text that slides out to the left of the round button on bigger screens, when the mouse is over it. */
  hoverLabel: string;
  /** Background colour of that sliding text (same colour as the button). */
  hoverLabelColorClassName: string;
  opensInNewTab?: boolean;
};

/**
 * Phones: icon with a short label inside the bottom bar.
 * Tablets and bigger: a round button. When the mouse is over it, a coloured label slides out from it (like "Tap to call").
 */
function ContactButton({
  link,
  fullLabel,
  shortLabel,
  icon,
  circleColorClassName,
  hoverLabel,
  hoverLabelColorClassName,
  opensInNewTab = false,
}: ContactButtonProps) {
  return (
    <a
      href={link}
      aria-label={fullLabel}
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noopener noreferrer" : undefined}
      className="group flex flex-col items-center gap-1 py-2 text-xs font-medium text-zinc-700 transition sm:flex-row sm:justify-end sm:gap-2 sm:py-0"
    >
      <span
        aria-hidden="true"
        className={`hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full py-2.5 text-sm font-semibold text-white opacity-0 shadow-lg transition-all duration-500 ease-smooth group-hover:max-w-80 group-hover:px-4 group-hover:opacity-100 group-focus-visible:max-w-80 group-focus-visible:px-4 group-focus-visible:opacity-100 sm:block ${hoverLabelColorClassName}`}
      >
        {hoverLabel}
      </span>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition duration-300 ease-smooth sm:h-12 sm:w-12 sm:shadow-lg sm:group-hover:scale-110 ${circleColorClassName}`}
      >
        {icon}
      </span>
      <span className="sm:hidden" aria-hidden="true">
        {shortLabel}
      </span>
    </a>
  );
}

/**
 * WhatsApp, Call and Instagram buttons that stay on screen while scrolling, on every page.
 * Phones get a bottom bar (nothing hides the page text), bigger screens get round buttons at the corner.
 */
export default async function FloatingContactButtons() {
  const translations = await getTranslations();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-white/60 bg-white/80 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgb(15_118_110/0.12)] backdrop-blur-xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:flex sm:flex-col sm:items-end sm:gap-3 sm:border-0 sm:bg-transparent sm:shadow-none sm:backdrop-blur-none sm:pb-0">
      {/* Instagram button switched off for now. To switch on: restore the imports above, change grid-cols-2 to grid-cols-3, and use this:
      <ContactButton
        link={getInstagramMessageLink()}
        fullLabel={translations.contact.messageOnInstagram}
        shortLabel={INSTAGRAM_NAME}
        icon={<InstagramIcon />}
        circleColorClassName="bg-pink-600"
        opensInNewTab
      />
      */}
      <ContactButton
        link={getPhoneCallLink()}
        fullLabel={translations.contact.callNow}
        shortLabel={translations.contact.callNow}
        icon={<PhoneIcon />}
        circleColorClassName="bg-blue-600"
        hoverLabel={`${translations.contact.tapToCall}: ${businessInfo.contact.phoneNumberForDisplay}`}
        hoverLabelColorClassName="bg-blue-600"
      />
      <ContactButton
        link={getWhatsAppLink(translations.contact.whatsAppGreeting)}
        fullLabel={translations.contact.chatOnWhatsApp}
        shortLabel={WHATSAPP_NAME}
        icon={<WhatsAppIcon />}
        circleColorClassName="animate-pulse-ring bg-green-600"
        hoverLabel={translations.contact.chatOnWhatsApp}
        hoverLabelColorClassName="bg-green-600"
        opensInNewTab
      />
    </div>
  );
}
