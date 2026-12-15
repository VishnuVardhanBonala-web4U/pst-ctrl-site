import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getTranslations } from "@/translations/get-translations";
import { getPhoneCallLink, getWhatsAppLink } from "@/utils/contact-links";
import TermiteImageScene from "./TermiteImageScene";
import TermiteOrbitLoader from "./TermiteOrbitLoader";

// Same colours as in the 3D picture, so the key under it matches.
const legendDotColors = ["bg-slate-200 ring-1 ring-slate-400", "bg-sky-400", "bg-red-500"];

/** Section with the 3D house picture and live animation: shows how the termite pipe system stops termites before they reach the home. */
export default async function Termite3DSection() {
  const translations = await getTranslations();
  const sectionText = translations.home.termite3d;

  return (
    <section className="bg-linear-to-b from-white to-brand-50 py-12 sm:py-16">
      <Container>
        <SectionHeading title={sectionText.heading} subtitle={sectionText.subheading} />

        <div className="mx-auto max-w-4xl">
          {/* Real 3D: the visitor drags to turn the house all the way round. The still picture shows if 3D is not possible. */}
          <TermiteOrbitLoader
            description={sectionText.sceneDescription}
            fallback={<TermiteImageScene description={sectionText.sceneDescription} />}
            labels={{
              dragHint: sectionText.dragPill,
              zoomIn: sectionText.zoomInLabel,
              zoomOut: sectionText.zoomOutLabel,
              reset: sectionText.resetLabel,
              parts: sectionText.partLabels,
              layers: sectionText.layerLabels,
              layerCaptions: sectionText.layerCaptions,
              seeInside: sectionText.seeInside,
              playTour: sectionText.playTour,
              pauseTour: sectionText.pauseTour,
            }}
            actions={
              <div className="inline-flex max-w-full flex-col gap-2 rounded-2xl bg-white/90 p-2.5 shadow-lg ring-1 ring-brand-900/10 backdrop-blur sm:p-3">
                <p className="px-1 text-xs font-semibold text-brand-900 sm:text-sm">{sectionText.contactPrompt}</p>
                <div className="flex gap-2">
                  <a
                    href={getPhoneCallLink()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-400 px-3 py-2 text-xs font-bold text-brand-950 shadow-md transition duration-300 ease-smooth hover:bg-accent-500 active:scale-95 sm:text-sm"
                  >
                    <PhoneIcon width={16} height={16} />
                    {translations.contact.callNow}
                  </a>
                  <a
                    href={getWhatsAppLink(translations.contact.whatsAppGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-green-600 px-3 py-2 text-xs font-bold text-white shadow-md transition duration-300 ease-smooth hover:bg-green-700 active:scale-95 sm:text-sm"
                  >
                    <WhatsAppIcon width={16} height={16} />
                    {sectionText.whatsAppShort}
                  </a>
                </div>
              </div>
            }
          />

          <p className="mt-3 text-center text-sm font-medium text-brand-700">{sectionText.watchHint}</p>

          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-zinc-700">
            {sectionText.legend.map((legendText, legendNumber) => (
              <li key={legendText} className="flex items-center gap-2">
                <span aria-hidden="true" className={`h-3 w-3 rounded-full ${legendDotColors[legendNumber]}`} />
                {legendText}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
