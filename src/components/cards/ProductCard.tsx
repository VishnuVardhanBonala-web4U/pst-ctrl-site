import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import type { Product } from "@/data/products";
import type { Language } from "@/translations/languages";

type ProductCardProps = {
  product: Product;
  language: Language;
  usedForLabel: string;
};

/** Card for one product: picture, name, short description and which pest it is used for. */
export default function ProductCard({ product, language, usedForLabel }: ProductCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-4xl" aria-hidden="true">
        {product.icon}
      </span>
      <h3 className="mt-4 text-xl font-semibold text-zinc-900">{product.name}</h3>
      <p className="mt-2 flex-1 text-zinc-600">{product.description[language]}</p>
      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
        {usedForLabel}: <Badge>{product.usedFor[language]}</Badge>
      </p>
    </Card>
  );
}
