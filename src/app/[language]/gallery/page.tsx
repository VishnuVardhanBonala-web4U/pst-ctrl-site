import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// import BeforeAfterCard from "@/components/cards/BeforeAfterCard"; // switched off until real before/after photos are added
import EquipmentCard from "@/components/cards/EquipmentCard";
import PhotoTile from "@/components/cards/PhotoTile";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PestTypesSection from "@/components/sections/PestTypesSection";
import PageHeader from "@/components/sections/PageHeader";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { buildPageMetadata } from "@/utils/seo";
import { equipmentList } from "@/data/equipment";
// import { galleryItems } from "@/data/gallery-items"; // switched off until real before/after photos are added
import { galleryPhotos } from "@/data/photo-gallery";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "gallery",
    title: translations.galleryPage.title,
    description: translations.galleryPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** Gallery page: before and after photos of our work. */
export default async function GalleryPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.galleryPage;

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="gallery"
        name={translations.galleryPage.title}
        description={translations.galleryPage.description}
        pageType="CollectionPage"
      />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      {/* Before & After section switched off until real job photos are added. To switch on: restore the two imports above and use this:
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {galleryItems.map((item) => (
              <BeforeAfterCard
                key={item.id}
                item={item}
                language={language}
                beforeLabel={pageText.beforeLabel}
                afterLabel={pageText.afterLabel}
              />
            ))}
          </div>
        </Container>
      </section>
      */}

      <PestTypesSection />

      <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.photosHeading} subtitle={pageText.photosSubheading} />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <PhotoTile key={photo.id} photo={photo} language={language} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.equipmentHeading} subtitle={pageText.equipmentSubheading} />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {equipmentList.map((equipment) => (
              <EquipmentCard key={equipment.id} equipment={equipment} language={language} />
            ))}
          </div>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
