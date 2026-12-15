import { getYouTubeEmbedLink } from "@/utils/video-links";

type VideoEmbedProps = {
  /** Any normal YouTube link: copy it from the browser address bar or the Share button. */
  youTubeUrl: string;
  /** Short description of the video, read aloud by screen readers. */
  title: string;
};

/** Shows a YouTube video inside the page. It loads only when the visitor scrolls near it. */
export default function VideoEmbed({ youTubeUrl, title }: VideoEmbedProps) {
  const embedLink = getYouTubeEmbedLink(youTubeUrl);
  if (!embedLink) return null;

  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-zinc-200 shadow-soft">
      <iframe
        src={embedLink}
        title={title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
