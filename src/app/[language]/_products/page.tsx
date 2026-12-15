import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import PageSchema from "@/components/seo/PageSchema";
import ProductCard from "@/components/cards/ProductCard";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import Container from "@/components/ui/Container";
import { buildPageMetadata } from "@/utils/seo";
import { buildProductListSchema } from "@/utils/structured-data";
import { products } from "@/data/products";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "products",
    title: translations.productsPage.title,
    description: translations.productsPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** Products page: the products we use, as cards. */
export default async function ProductsPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.productsPage;

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="products"
        name={translations.productsPage.title}
        description={translations.productsPage.description}
        pageType="CollectionPage"
      />
      <JsonLd data={buildProductListSchema(language)} />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                language={language}
                usedForLabel={pageText.usedForLabel}
              />
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-zinc-600">{pageText.safetyNote}</p>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
