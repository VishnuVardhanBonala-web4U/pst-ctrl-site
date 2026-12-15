import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import {
  buildBreadcrumbItems,
  buildPageSchema,
  type PageType,
} from "@/utils/structured-data";
import JsonLd from "./JsonLd";

type PageSchemaProps = {
  /** Page address after the language, e.g. "about" or "services/termite-control". Empty means home. */
  pagePath: string;
  name: string;
  description: string;
  pageType?: PageType;
};

/**
 * Hidden data that tells Google what kind of page this is and where it sits
 * ("Home > Services > Termite Control"). Add one to every page.
 */
export default async function PageSchema({
  pagePath,
  name,
  description,
  pageType = "WebPage",
}: PageSchemaProps) {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  const pageSchema = buildPageSchema({
    language,
    pagePath,
    name,
    description,
    pageType,
    breadcrumbItems: buildBreadcrumbItems(pagePath, language, translations),
  });

  return <JsonLd data={pageSchema} />;
}
