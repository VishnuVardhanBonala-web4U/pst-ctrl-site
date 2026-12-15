type MapEmbedProps = {
  /** The "src" link from Google Maps: Share > Embed a map. */
  mapUrl: string;
  /** Short description of the map, read aloud by screen readers. */
  title: string;
};

/** Google Map shown inside the page. It loads only when the visitor scrolls near it. */
export default function MapEmbed({ mapUrl, title }: MapEmbedProps) {
  return (
    <div className="h-64 w-full overflow-hidden rounded-3xl bg-zinc-200 shadow-lift ring-1 ring-brand-900/5 sm:h-80">
      <iframe
        src={mapUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
      />
    </div>
  );
}
