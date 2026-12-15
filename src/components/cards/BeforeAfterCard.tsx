import Image from "next/image";
import Card from "@/components/ui/Card";
import type { GalleryItem } from "@/data/gallery-items";
import type { Language } from "@/translations/languages";

type BeforeAfterCardProps = {
  item: GalleryItem;
  language: Language;
  beforeLabel: string;
  afterLabel: string;
};

type PhotoProps = {
  imagePath?: string;
  label: string;
  imageDescription: string;
};

/** One photo with a "Before" or "After" tag. Shows a grey box when there is no photo yet. */
function Photo({ imagePath, label, imageDescription }: PhotoProps) {
  return (
    <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-zinc-200">
      {imagePath ? (
        <Image
          src={imagePath}
          alt={imageDescription}
          fill
          sizes="(min-width: 768px) 25vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-4xl text-zinc-400" aria-hidden="true">
          📷
        </div>
      )}
      <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
        {label}
      </span>
    </div>
  );
}

/** Card showing the same place before and after our treatment, side by side. */
export default function BeforeAfterCard({
  item,
  language,
  beforeLabel,
  afterLabel,
}: BeforeAfterCardProps) {
  const title = item.title[language];

  return (
    <Card className="h-full">
      <div className="grid grid-cols-2 gap-3">
        <Photo
          imagePath={item.beforeImagePath}
          label={beforeLabel}
          imageDescription={`${title} (${beforeLabel})`}
        />
        <Photo
          imagePath={item.afterImagePath}
          label={afterLabel}
          imageDescription={`${title} (${afterLabel})`}
        />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-zinc-900">{title}</h3>
      <p className="mt-1 text-zinc-600">{item.description[language]}</p>
    </Card>
  );
}
