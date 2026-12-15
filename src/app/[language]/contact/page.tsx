import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
import ContactMethodCard from "@/components/cards/ContactMethodCard";
// import EnquiryForm from "@/components/forms/EnquiryForm"; // the email form is switched off for now
import WhatsAppEnquiryForm from "@/components/forms/WhatsAppEnquiryForm";
import AreasLinkSection from "@/components/sections/AreasLinkSection";
import PageHeader from "@/components/sections/PageHeader";
import Container from "@/components/ui/Container";
import {
  WhatsAppIcon,
  ClockIcon,
  // InstagramIcon, // switched off for now
  // MailIcon, // switched off for now
  // MapPinIcon, // switched off for now
  PhoneIcon,
} from "@/components/ui/icons";
// import MapEmbed from "@/components/ui/MapEmbed"; // only needed while the "Find Us" map is switched off
// import SectionHeading from "@/components/ui/SectionHeading"; // only needed while the "Find Us" map is switched off
import { businessInfo } from "@/config/business-info";
import { services } from "@/data/services";
import {
  getCurrentLanguage,
  getTranslations,
  type Translations,
} from "@/translations/get-translations";
// import { buildFullAddress } from "@/utils/business-address"; // switched off for now
import { buildPageMetadata } from "@/utils/seo";
import {
  // getEmailLink, // switched off for now
  // getInstagramMessageLink, // switched off for now
  getPhoneCallLink,
  getWhatsAppLink,
} from "@/utils/contact-links";

const ICON_SIZE = 22;

/** The six cards on the left: every way to reach us, in the order they appear. */
function buildContactMethods(translations: Translations) {
  const { contact } = businessInfo;
  const methodTitles = translations.contactPage.methods;

  return [
    {
      id: "call",
      icon: <PhoneIcon width={ICON_SIZE} height={ICON_SIZE} />,
      title: methodTitles.call,
      detail: contact.phoneNumberForDisplay,
      link: getPhoneCallLink(),
      tapHint: translations.contact.tapToCall,
    },
    {
      id: "whatsApp",
      icon: <WhatsAppIcon width={ICON_SIZE} height={ICON_SIZE} />,
      title: methodTitles.whatsApp,
      detail: contact.phoneNumberForDisplay,
      link: getWhatsAppLink(translations.contact.whatsAppGreeting),
      opensInNewTab: true,
      tapHint: translations.contact.tapToChat,
      iconColorClassName: "from-emerald-500 to-emerald-700",
    },
    // Instagram card switched off for now. To switch on: restore the two imports above and use this:
    // {
    //   id: "instagram",
    //   icon: <InstagramIcon width={ICON_SIZE} height={ICON_SIZE} />,
    //   title: methodTitles.instagram,
    //   detail: `@${contact.instagramUsername}`,
    //   link: getInstagramMessageLink(),
    //   opensInNewTab: true,
    // },
    // Email and address cards switched off for now (dummy details). To switch on: restore the MailIcon, MapPinIcon,
    // getEmailLink and buildFullAddress imports above, and use this:
    // {
    //   id: "email",
    //   icon: <MailIcon width={ICON_SIZE} height={ICON_SIZE} />,
    //   title: methodTitles.email,
    //   detail: contact.email,
    //   link: getEmailLink(),
    // },
    // {
    //   id: "address",
    //   icon: <MapPinIcon width={ICON_SIZE} height={ICON_SIZE} />,
    //   title: methodTitles.address,
    //   detail: buildFullAddress(),
    //   link: businessInfo.address.googleMapUrl,
    //   opensInNewTab: true,
    // },
    {
      id: "workingHours",
      icon: <ClockIcon width={ICON_SIZE} height={ICON_SIZE} />,
      title: methodTitles.workingHours,
      // One row for each group of days, with all its time slots.
      hours: businessInfo.workingHours.map((workingHour) => ({
        days: workingHour.days,
        slots: workingHour.slots.map((slot) => slot.time),
      })),
      isWide: true,
    },
  ];
}

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "contact",
    title: translations.contactPage.title,
    description: translations.contactPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** Contact page: every way to reach us, the enquiry form and the map. */
export default async function ContactPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.contactPage;

  const contactMethods = buildContactMethods(translations);
  const serviceOptions = services.map((service) => ({
    value: service.name.en,
    label: service.name[language],
    imagePath: service.imagePath,
  }));

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="contact"
        name={translations.contactPage.title}
        description={translations.contactPage.description}
        pageType="ContactPage"
      />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="grid content-start gap-4 sm:grid-cols-2">
              {contactMethods.map((contactMethod) => (
                <ContactMethodCard
                  key={contactMethod.id}
                  icon={contactMethod.icon}
                  title={contactMethod.title}
                  detail={contactMethod.detail}
                  hours={contactMethod.hours}
                  iconColorClassName={contactMethod.iconColorClassName}
                  link={contactMethod.link}
                  opensInNewTab={contactMethod.opensInNewTab}
                  tapHint={contactMethod.tapHint}
                  isWide={contactMethod.isWide}
                />
              ))}
            </div>

            <div
              data-reveal=""
              className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lift ring-1 ring-brand-900/5 backdrop-blur-md sm:p-8"
            >
              <h2 className="text-2xl font-bold text-zinc-900">{pageText.whatsAppForm.heading}</h2>
              <p className="mb-6 mt-2 text-zinc-600">{pageText.whatsAppForm.subheading}</p>
              <WhatsAppEnquiryForm
                labels={pageText.form}
                whatsAppLabels={pageText.whatsAppForm}
                serviceOptions={serviceOptions}
              />
            </div>

            {/* The old "Send Us an Enquiry" email form is switched off for now. Remove the comment (and restore the EnquiryForm import above) to show it again.
            <div
              data-reveal=""
              className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lift ring-1 ring-brand-900/5 backdrop-blur-md sm:p-8"
            >
              <h2 className="text-2xl font-bold text-zinc-900">{pageText.formHeading}</h2>
              <p className="mb-6 mt-2 text-zinc-600">{pageText.formSubheading}</p>
              <EnquiryForm labels={pageText.form} serviceOptions={serviceOptions} />
            </div>
            */}
          </div>
        </Container>
      </section>

      <AreasLinkSection />

      {/* "Find Us" map is switched off for now. Remove the comment (and the MapEmbed import above) to show it again.
      <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.mapHeading} />
          <MapEmbed mapUrl={businessInfo.address.googleMapEmbedUrl} title={pageText.mapHeading} />
        </Container>
      </section>
      */}
    </main>
  );
}
