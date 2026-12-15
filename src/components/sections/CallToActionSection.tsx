import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { WhatsAppIcon, PhoneIcon } from "@/components/ui/icons";
import { getTranslations } from "@/translations/get-translations";
import { getPhoneCallLink, getWhatsAppLink } from "@/utils/contact-links";

/** Last block before the footer on most pages: asks the visitor to call or message us. */
export default async function CallToActionSection() {
  const translations = await getTranslations();
  const sectionText = translations.callToAction;

  return (
    <section className="animate-gradient relative overflow-hidden bg-linear-to-r from-brand-800 via-brand-600 to-brand-800 bg-[length:200%_200%] py-14 text-white sm:py-20">
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/20 bg-white/10 px-5 py-8 text-center shadow-glass backdrop-blur-xl sm:px-12 sm:py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">{sectionText.heading}</h2>
          <p className="mt-3 text-base text-brand-50 sm:text-lg">{sectionText.subheading}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center [&>a]:w-full sm:[&>a]:w-auto">
            <Button
              link={getPhoneCallLink()}
              variant="accent"
              icon={<PhoneIcon width={20} height={20} />}
            >
              {translations.contact.callNow}
            </Button>
            <Button
              link={getWhatsAppLink(translations.contact.whatsAppGreeting)}
              variant="lightOutline"
              opensInNewTab
              icon={<WhatsAppIcon width={20} height={20} />}
            >
              {translations.contact.chatOnWhatsApp}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
