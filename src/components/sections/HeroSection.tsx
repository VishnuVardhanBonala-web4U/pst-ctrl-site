import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import FloatingBubbles from "@/components/ui/FloatingBubbles";
import LightBeams from "@/components/ui/LightBeams";
import AnimatedWaves from "@/components/ui/AnimatedWaves";
import { BadgeCheckIcon, HeartIcon, PhoneIcon, RupeeIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getTranslations } from "@/translations/get-translations";
import { getPhoneCallLink, getWhatsAppLink } from "@/utils/contact-links";

// One icon for each trust point, in the SAME ORDER as "trustPoints" in the translation files:
// prices, safe for children & pets, guarantee.
const TRUST_POINT_ICONS = [RupeeIcon, HeartIcon, BadgeCheckIcon];

// Each trust icon starts its hop a little later than the one before.
const TRUST_ICON_DELAY_CLASSES = ["[--hop-delay:0s]", "[--hop-delay:0.8s]", "[--hop-delay:1.6s]"];

/** Big banner at the top of the home page: main message and the two contact buttons. */
export default async function HeroSection() {
  const translations = await getTranslations();
  const { hero } = translations.home;

  return (
    <section className="animate-gradient relative overflow-hidden bg-linear-to-br from-brand-950 via-brand-800 to-brand-600 bg-[length:200%_200%] pb-28 pt-14 text-white sm:pb-44 sm:pt-28">
      <LightBeams />
      <FloatingBubbles />
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-400/25 blur-3xl" />
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl [animation-delay:-6s]" />
      <Container className="relative">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/20 bg-white/10 px-5 py-8 text-center shadow-glass backdrop-blur-xl sm:px-12 sm:py-14">
          <span
            aria-hidden="true"
            className="hero-card-shine pointer-events-none absolute -left-[45%] top-0 h-full w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent"
          />
          <h1 className="animate-fade-up text-3xl font-bold leading-tight sm:text-5xl">{hero.heading}</h1>
          <p className="animate-fade-up mt-4 text-base text-brand-50 [animation-delay:150ms] sm:mt-5 sm:text-xl">{hero.subheading}</p>

          <div className="animate-fade-up mt-8 flex flex-col gap-3 [animation-delay:300ms] sm:flex-row sm:flex-wrap sm:justify-center [&>a]:w-full sm:[&>a]:w-auto">
            <Button
              link={getPhoneCallLink()}
              variant="accent"
              className="hero-call-pulse"
              icon={<PhoneIcon width={20} height={20} className="hero-icon-wiggle" />}
            >
              {translations.contact.callNow}
            </Button>
            <Button
              link={getWhatsAppLink(translations.contact.whatsAppGreeting)}
              variant="lightOutline"
              opensInNewTab
              icon={<WhatsAppIcon width={20} height={20} className="hero-icon-wiggle [--hop-delay:3.8s]" />}
            >
              {translations.contact.chatOnWhatsApp}
            </Button>
          </div>

          <ul className="animate-fade-up mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-brand-50 [animation-delay:450ms]">
            {hero.trustPoints.map((trustPoint, trustPointNumber) => {
              const TrustPointIcon = TRUST_POINT_ICONS[trustPointNumber];

              return (
                <li key={trustPoint} className="flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                  {TrustPointIcon && (
                    <TrustPointIcon
                      width={16}
                      height={16}
                      className={`hero-trust-icon shrink-0 text-accent-300 ${TRUST_ICON_DELAY_CLASSES[trustPointNumber]}`}
                    />
                  )}
                  {trustPoint}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
      <AnimatedWaves />
    </section>
  );
}
