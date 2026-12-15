import Image from "next/image";
import type { GalleryPhoto } from "@/data/photo-gallery";
import type { Language } from "@/translations/languages";

type PhotoTileProps = {
  photo: GalleryPhoto;
  language: Language;
};

/** One photo with its caption on a dark fade at the bottom. The photo zooms slowly when the mouse is over it. */
export default function PhotoTile({ photo, language }: PhotoTileProps) {
  const caption = photo.caption[language];

  return (
    <figure
      data-reveal=""
      className={`group relative aspect-16/10 overflow-hidden rounded-2xl shadow-soft ${photo.isIllustration ? "bg-white" : "bg-zinc-200"} transition duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lift`}
    >
      <Image
        src={photo.imagePath}
        alt={caption}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className={`transition-transform duration-700 ease-smooth group-hover:scale-105 ${photo.isIllustration ? "object-contain" : "object-cover object-top"}`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-950/85 via-brand-950/40 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white sm:text-base">
        {caption}
      </figcaption>
    </figure>
  );
}
