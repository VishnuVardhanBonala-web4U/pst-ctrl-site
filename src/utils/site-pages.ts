import { navigationLinks } from "@/data/navigation-links";
import { services } from "@/data/services";

/** Address of every page after the language: "", "services", "services/termite-control" ... */
export function getAllPagePaths(): string[] {
  const menuPagePaths = navigationLinks.map((navigationLink) => navigationLink.pagePath);
  const servicePagePaths = services.map((service) => `services/${service.slug}`);

  return [...menuPagePaths, ...servicePagePaths];
}
