import Accordion from "@/components/ui/Accordion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import { WhatsAppIcon, PhoneIcon } from "@/components/ui/icons";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoEmbed from "@/components/ui/VideoEmbed";
import { getPhoneCallLink, getWhatsAppLink } from "@/utils/contact-links";

const dummyQuestions = [
  {
    question: "Is the treatment safe for children and pets?",
    answer: "Yes. We use approved products, and we tell you how long to keep the area empty.",
  },
  {
    question: "How long does a visit take?",
    answer: "Most homes take 1 to 2 hours, depending on the size and the type of pest.",
  },
  {
    question: "Do you give a service guarantee?",
    answer: "Yes. If the pests come back during the guarantee period, we treat again for free.",
  },
];

// TEMPORARY page to look at the reusable pieces. Text is not translated on purpose.
// Delete this whole folder before the website goes live.
export default function ComponentsPreviewPage() {
  return (
    <main className="flex-1 py-12">
      <Container className="space-y-16">
        <section>
          <SectionHeading title="Section Heading" subtitle="This small text sits under the title." />
          <SectionHeading title="Left aligned heading" alignment="left" />
        </section>

        <section>
          <SectionHeading title="Buttons" />
          <div className="flex flex-wrap justify-center gap-3">
            <Button link={getPhoneCallLink()} icon={<PhoneIcon width={20} height={20} />}>
              Primary: Call Now
            </Button>
            <Button link={getWhatsAppLink()} variant="whatsApp" opensInNewTab icon={<WhatsAppIcon width={20} height={20} />}>
              WhatsApp
            </Button>
            <Button link="/en/" variant="secondary">
              Secondary: Go Home
            </Button>
          </div>
        </section>

        <section>
          <SectionHeading title="Cards and Badges" />
          <div className="grid gap-6 sm:grid-cols-3">
            <Card>
              <Badge>Most Popular</Badge>
              <h3 className="mt-3 text-lg font-semibold">Termite Control</h3>
              <p className="mt-2 text-zinc-600">Protect your wood and walls from termites.</p>
            </Card>
            <Card>
              <Badge tone="amber">New</Badge>
              <h3 className="mt-3 text-lg font-semibold">Bed Bug Treatment</h3>
              <p className="mt-2 text-zinc-600">Fast treatment with a service guarantee.</p>
            </Card>
            <Card>
              <Badge tone="gray">Seasonal</Badge>
              <h3 className="mt-3 text-lg font-semibold">Mosquito Control</h3>
              <p className="mt-2 text-zinc-600">Keep your home and garden mosquito free.</p>
            </Card>
          </div>
        </section>

        <section>
          <SectionHeading title="Video" subtitle="Dummy video. Real testimonial videos come later." />
          <div className="mx-auto max-w-2xl">
            <VideoEmbed youTubeUrl="https://www.youtube.com/watch?v=jNQXAC9IVRw" title="Sample video" />
          </div>
        </section>

        <section>
          <SectionHeading title="FAQ Dropdown" />
          <div className="mx-auto max-w-2xl">
            <Accordion items={dummyQuestions} />
          </div>
        </section>
      </Container>
    </main>
  );
}
