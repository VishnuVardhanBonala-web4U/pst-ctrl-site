import { businessInfo } from "@/config/business-info";
import { serviceAreas } from "@/data/areas";
import { services } from "@/data/services";
import { defaultLanguage, supportedLanguages } from "@/translations/languages";
import { buildPageLink } from "@/utils/language-paths";
import { buildAbsoluteUrl } from "@/utils/seo";

// The website is built as plain files, so this file is created once, at build time.
export const dynamic = "force-static";

function buildServiceLines(): string[] {
  return services.map((service) => {
    const serviceUrl = buildAbsoluteUrl(buildPageLink(defaultLanguage, `services/${service.slug}`));
    return `- [${service.name.en}](${serviceUrl}): ${service.shortDescription.en}`;
  });
}

function buildLanguageLines(): string[] {
  return supportedLanguages.map(
    (language) => `- ${language}: ${buildAbsoluteUrl(buildPageLink(language, ""))}`,
  );
}

/**
 * A short plain-text summary of the business for AI assistants (ChatGPT, Gemini, Claude...),
 * so they can describe us correctly. Written from our own data, so it always stays up to date.
 * Available at /llms.txt
 */
export function GET() {
  const { contact, address } = businessInfo;

  const text = [
    `# ${businessInfo.name}`,
    "",
    `> ${businessInfo.seo.businessCategory} across India (office in ${address.city}, ${address.state}). Safe treatments for homes, offices and shops.`,
    "",
    "## Contact",
    `- Phone / WhatsApp: ${contact.phoneNumberForDisplay}`,
    `- Email: ${contact.email}`,
    `- Address: ${address.street}, ${address.city}, ${address.state} ${address.postalCode}`,
    ...businessInfo.workingHours.map(
      (workingHour) => `- Hours: ${workingHour.days}: ${workingHour.slots.map((slot) => slot.time).join(", ")}`,
    ),
    "",
    "## Services",
    ...buildServiceLines(),
    "",
    "## Areas we serve",
    "- All states and union territories of India. Major cities:",
    ...serviceAreas.map((area) => `- ${area.stateName.en}: ${area.majorCities.en}`),
    "",
    "## Website languages",
    ...buildLanguageLines(),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
