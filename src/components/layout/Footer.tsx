import type { ReactNode } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import TapHint from "@/components/ui/TapHint";
import {
  ClockIcon,
  // FacebookIcon, // switched off for now
  // InstagramIcon, // switched off for now
  // MailIcon, // switched off for now
  // MapPinIcon, // switched off for now
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
  // YouTubeIcon, // switched off for now
} from "@/components/ui/icons";
import { businessInfo } from "@/config/business-info";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import {
  // getEmailLink, // switched off for now
  // getInstagramProfileLink, // switched off for now
  getPhoneCallLink,
  getWhatsAppLink,
} from "@/utils/contact-links";
// import { buildFullAddress } from "@/utils/business-address"; // switched off for now
import { buildPageLink } from "@/utils/language-paths";
import { buildMenuItems } from "@/utils/navigation-menu";

type FooterHeadingProps = {
  children: ReactNode;
};

type ContactRowProps = {
  icon: ReactNode;
  children: ReactNode;
  /** Leave empty for details that are not clickable, like the address. */
  link?: string;
  opensInNewTab?: boolean;
};

/** Small title of a footer column, with a gold bar under it. */
function FooterHeading({ children }: FooterHeadingProps) {
  return (
    <div className="mb-5">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{children}</h2>
      <span className="mt-2 block h-0.5 w-10 rounded-full bg-accent-400" aria-hidden="true" />
    </div>
  );
}

/** One contact detail: gold icon in a round glass badge, then the text. */
function ContactRow({ icon, children, link, opensInNewTab = false }: ContactRowProps) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-accent-300 transition duration-300 ease-smooth group-hover/row:scale-110 group-hover/row:bg-accent-400 group-hover/row:text-brand-950">
        {icon}
      </span>
      <span className="min-w-0 break-words pt-2 leading-snug">{children}</span>
    </>
  );

  const rowClassName = "group/row flex items-start gap-3";

  if (!link) return <li className={rowClassName}>{content}</li>;

  return (
    <li>
      <a
        href={link}
        target={opensInNewTab ? "_blank" : undefined}
        rel={opensInNewTab ? "noopener noreferrer" : undefined}
        className={`${rowClassName} transition hover:text-white`}
      >
        {content}
      </a>
    </li>
  );
}

/** Bottom of every page: short about text, page links, contact details and social media. */
export default async function Footer() {
  const currentLanguage = await getCurrentLanguage();
  const translations = await getTranslations();

  const menuItems = buildMenuItems(currentLanguage, translations);
  const { contact } = businessInfo;
  const currentYear = new Date().getFullYear();

  // Social media icons are switched off for now (see "Follow Us" below).
  // const socialLinks = [
  //   { name: "Instagram", link: getInstagramProfileLink(), icon: <InstagramIcon width={20} height={20} /> },
  //   { name: "Facebook", link: contact.facebookPageUrl, icon: <FacebookIcon width={20} height={20} /> },
  //   { name: "YouTube", link: contact.youTubeChannelUrl, icon: <YouTubeIcon width={20} height={20} /> },
  // ];

  return (
    <footer className="relative mt-auto overflow-hidden border-t-4 border-accent-400 bg-linear-to-b from-brand-900 to-brand-950 text-sm text-brand-100/80">
      {/* Soft glowing light in the corners, for depth. */}
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-brand-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -right-24 bottom-20 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl [animation-delay:-7s]"
      />

      <Container className="relative grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* About + social media */}
        <div>
          <Link href={buildPageLink(currentLanguage, "")} className="flex items-center gap-3 text-lg font-bold text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-400 to-brand-700 shadow-lg shadow-black/20">
              <ShieldIcon width={24} height={24} />
            </span>
            {businessInfo.name}
          </Link>
          <p className="mt-4 leading-relaxed">{translations.footer.aboutText}</p>

          {/* "Follow Us" social icons switched off for now. To switch on: restore the socialLinks list above, the icon imports, and use this:
          <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wider text-white">
            {translations.footer.followUsHeading}
          </p>
          <ul className="flex gap-3">
            {socialLinks.map((socialLink) => (
              <li key={socialLink.name}>
                <a
                  href={socialLink.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={socialLink.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition duration-300 ease-smooth hover:-translate-y-1.5 hover:scale-110 hover:border-transparent hover:bg-accent-400 hover:text-brand-950 hover:shadow-lg hover:shadow-accent-500/30 active:scale-95"
                >
                  {socialLink.icon}
                </a>
              </li>
            ))}
          </ul>
          */}
        </div>

        {/* Page links: two in a row on phones, so the list stays short. */}
        <div>
          <FooterHeading>{translations.footer.quickLinksHeading}</FooterHeading>
          <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-1">
            {menuItems.map((menuItem) => (
              <li key={menuItem.link}>
                <Link
                  href={menuItem.link}
                  className="group/link flex items-center gap-2 py-2 transition duration-300 ease-smooth hover:translate-x-1.5 hover:text-accent-300"
                >
                  <span
                    className="text-accent-400 transition duration-300 ease-smooth group-hover/link:translate-x-1"
                    aria-hidden="true"
                  >
                    ›
                  </span>
                  {menuItem.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact details */}
        <div>
          <FooterHeading>{translations.footer.contactHeading}</FooterHeading>
          <ul className="space-y-4">
            <ContactRow icon={<PhoneIcon width={18} height={18} />} link={getPhoneCallLink()}>
              {contact.phoneNumberForDisplay}
              <TapHint label={translations.contact.tapToCall} className="ml-2 align-middle" />
            </ContactRow>
            <ContactRow
              icon={<WhatsAppIcon width={18} height={18} />}
              link={getWhatsAppLink(translations.contact.whatsAppGreeting)}
              opensInNewTab
            >
              {contact.phoneNumberForDisplay}
              <TapHint label={translations.contact.tapToChat} className="ml-2 align-middle" />
            </ContactRow>
            {/* Email and address rows switched off for now (dummy details). To switch on: restore the MailIcon, MapPinIcon, getEmailLink and buildFullAddress imports, and use this:
            <ContactRow icon={<MailIcon width={18} height={18} />} link={getEmailLink()}>
              <span className="break-all">{contact.email}</span>
            </ContactRow>
            <ContactRow icon={<MapPinIcon width={18} height={18} />}>{buildFullAddress()}</ContactRow>
            */}
          </ul>
        </div>

        {/* Working hours + call button */}
        <div>
          <FooterHeading>{translations.footer.workingHoursHeading}</FooterHeading>
          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glass backdrop-blur-md">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent-300">
              <ClockIcon width={18} height={18} />
            </span>
            {/* One block for each group of days: the days in bold, then every time slot on its own line. */}
            <ul className="space-y-3 pt-1 leading-snug text-white">
              {businessInfo.workingHours.map((workingHour) => (
                <li key={workingHour.days}>
                  <span className="font-semibold">{workingHour.days}</span>
                  <ul className="mt-0.5 text-brand-100">
                    {workingHour.slots.map((slot) => (
                      <li key={slot.time}>{slot.time}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <Button
            link={getPhoneCallLink()}
            variant="accent"
            icon={<PhoneIcon width={20} height={20} />}
            className="mt-5 w-full"
          >
            {translations.contact.callNow}
          </Button>
        </div>
      </Container>

      <div className="relative border-t border-white/10 pb-24 pt-5 text-center text-xs text-brand-100/60 sm:pb-5">
        © {currentYear} {businessInfo.name}. {translations.footer.rightsReserved}
      </div>
    </footer>
  );
}
