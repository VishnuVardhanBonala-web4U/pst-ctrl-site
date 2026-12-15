import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceCard from "@/components/cards/ServiceCard";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import ServiceMethodsSection from "@/components/sections/ServiceMethodsSection";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { WhatsAppIcon, PhoneIcon } from "@/components/ui/icons";
import SectionHeading from "@/components/ui/SectionHeading";
import TermitePipeDiagram from "@/components/ui/TermitePipeDiagram";
import JsonLd from "@/components/seo/JsonLd";
import PageSchema from "@/components/seo/PageSchema";
import { buildPageMetadata } from "@/utils/seo";
import { buildServiceSchema } from "@/utils/structured-data";
import { services } from "@/data/services";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { getPhoneCallLink, getWhatsAppLink } from "@/utils/contact-links";
import { buildPageLink } from "@/utils/language-paths";

type ServicePageProps = PageProps<"/[language]/services/[serviceSlug]">;

const NUMBER_OF_OTHER_SERVICES_SHOWN = 3;

// Only the services listed in `services.ts` exist. Any other address shows "not found".
export const dynamicParams = false;

function findService(serviceSlug: string) {
  return services.find((service) => service.slug === serviceSlug);
}

/** Tells Next.js to build one page for every service (in every language). */
export function generateStaticParams() {
  return services.map((service) => ({ serviceSlug: service.slug }));
}

/** Browser tab title and Google description for this service. */
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceSlug } = await params;
  const service = findService(serviceSlug);
  if (!service) return {};

  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: `services/${service.slug}`,
    title: service.name[language],
    description: service.shortDescription[language],
    // The service name first, because that is what people type into Google.
    keywords: [service.name[language], ...translations.pageInfo.keywords],
  });
}

/** One service: what it is, how we work, common questions and other services. */
export default async function ServicePage({ params }: ServicePageProps) {
  const { serviceSlug } = await params;
  const service = findService(serviceSlug);
  if (!service) notFound();

  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.servicePage;

  const otherServices = services
    .filter((otherService) => otherService.slug !== service.slug)
    .slice(0, NUMBER_OF_OTHER_SERVICES_SHOWN);
  // The service name goes on its own first line, above the ready-made message.
  const whatsAppMessage = `${service.name[language]}\n\n${translations.contact.whatsAppGreeting}`;

  return (
    <main className="flex-1">
      <JsonLd data={buildServiceSchema(service, language)} />
      <PageSchema
        pagePath={`services/${service.slug}`}
        name={service.name[language]}
        description={service.shortDescription[language]}
      />
      <PageHeader
        title={service.name[language]}
        subtitle={service.shortDescription[language]}
        icon={service.imagePath ? undefined : service.icon}
      >
        <Button
          link={getPhoneCallLink()}
          variant="accent"
          icon={<PhoneIcon width={20} height={20} />}
        >
          {translations.contact.callNow}
        </Button>
        <Button
          link={getWhatsAppLink(whatsAppMessage)}
          variant="lightOutline"
          opensInNewTab
          icon={<WhatsAppIcon width={20} height={20} />}
        >
          {translations.contact.chatOnWhatsApp}
        </Button>
      </PageHeader>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Link
              href={buildPageLink(language, "services")}
              className="text-sm font-medium text-brand-800 hover:underline"
            >
              {pageText.backToServices}
            </Link>
            {service.imagePath && (
              <Image
                src={service.imagePath}
                alt={service.name[language]}
                width={960}
                height={640}
                priority
                className="mt-6 h-56 w-full rounded-3xl object-cover shadow-lift sm:h-80"
              />
            )}
            <h2 className="mt-6 text-2xl font-bold text-zinc-900">{pageText.overviewHeading}</h2>
            <p className="mt-3 text-lg text-zinc-700">{service.overview[language]}</p>
          </div>
        </Container>
      </section>

      {service.methods && (
        <ServiceMethodsSection heading={pageText.methodsHeading} methods={service.methods} language={language}>
          {service.hasPipeSystemDiagram && (
            <TermitePipeDiagram
              heading={pageText.pipeDiagram.heading}
              intro={pageText.pipeDiagram.intro}
              legend={pageText.pipeDiagram.legend}
            />
          )}
        </ServiceMethodsSection>
      )}

      <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.howWeWork.heading} />
          <div className="grid gap-8 md:grid-cols-3">
            {pageText.howWeWork.steps.map((step, stepIndex) => (
              <div key={step.title} data-reveal="" data-reveal-from="zoom" className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-800 text-xl font-bold text-white shadow-lg shadow-brand-700/30">
                  {stepIndex + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900">{step.title}</h3>
                <p className="mt-2 text-zinc-600">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.faqHeading} />
          <div className="mx-auto max-w-2xl">
            <Accordion items={pageText.faqs} />
          </div>
        </Container>
      </section>

      <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.otherServicesHeading} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((otherService) => (
              <ServiceCard
                key={otherService.slug}
                service={otherService}
                language={language}
                learnMoreLabel={translations.common.learnMore}
              />
            ))}
          </div>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
