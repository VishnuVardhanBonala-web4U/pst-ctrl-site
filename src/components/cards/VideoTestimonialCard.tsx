import Card from "@/components/ui/Card";
import VideoEmbed from "@/components/ui/VideoEmbed";
import type { Testimonial } from "@/data/testimonials";
import type { Language } from "@/translations/languages";

type VideoTestimonialCardProps = {
  testimonial: Testimonial;
  language: Language;
};

/** Card for one video review: the video, what the customer said, their name and place. */
export default function VideoTestimonialCard({ testimonial, language }: VideoTestimonialCardProps) {
  if (!testimonial.youTubeUrl) return null;

  return (
    <Card className="flex h-full flex-col">
      <VideoEmbed
        youTubeUrl={testimonial.youTubeUrl}
        title={`${testimonial.customerName}, ${testimonial.location}`}
      />
      <p className="mt-4 flex-1 text-zinc-700">“{testimonial.text[language]}”</p>
      <p className="mt-3 font-semibold text-zinc-900">{testimonial.customerName}</p>
      <p className="text-sm text-zinc-500">{testimonial.location}</p>
    </Card>
  );
}
