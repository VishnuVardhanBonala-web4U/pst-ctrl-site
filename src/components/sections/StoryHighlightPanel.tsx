import FloatingBubbles from "@/components/ui/FloatingBubbles";
import { BadgeCheckIcon, HeartIcon, RupeeIcon, ShieldIcon } from "@/components/ui/icons";
import { businessInfo } from "@/config/business-info";
import { getTranslations } from "@/translations/get-translations";

// One icon for each point in "trustPoints" (home banner texts), in the SAME ORDER:
// prices, safe for children & pets, guarantee.
const TRUST_POINT_ICONS = [RupeeIcon, HeartIcon, BadgeCheckIcon];

/** Green panel with floating bubbles that sits next to "Our Story" on the About page: business name and our three main promises. */
export default async function StoryHighlightPanel() {
  const translations = await getTranslations();

  return (
    <div
      data-reveal=""
      data-reveal-from="right"
      className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-950 via-brand-800 to-brand-600 p-8 text-center text-white shadow-lift sm:p-10"
    >
      <FloatingBubbles />
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-400/20 blur-3xl" />

      <div className="relative">
        <span className="animate-float mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15 shadow-glass backdrop-blur-md">
          <ShieldIcon width={40} height={40} className="text-accent-300" />
        </span>
        <p className="mt-5 text-2xl font-bold">{businessInfo.name}</p>
        <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-14 rounded-full bg-accent-400" />

        <ul className="mt-6 space-y-3 text-left">
          {translations.home.hero.trustPoints.map((trustPoint, trustPointNumber) => {
            const TrustPointIcon = TRUST_POINT_ICONS[trustPointNumber];

            return (
              <li key={trustPoint} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                {TrustPointIcon && <TrustPointIcon width={22} height={22} className="shrink-0 text-accent-300" />}
                <span className="font-medium">{trustPoint}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
