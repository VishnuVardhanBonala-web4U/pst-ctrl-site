import type { ReactNode } from "react";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServiceMethod } from "@/data/services";
import type { Language } from "@/translations/languages";

type ServiceMethodsSectionProps = {
  heading: string;
  methods: ServiceMethod[];
  language: Language;
  /** Extra block under the cards, like a drawing. */
  children?: ReactNode;
};

/** Block on a service's own page: the different ways we do the work, as numbered cards. */
export default function ServiceMethodsSection({ heading, methods, language, children }: ServiceMethodsSectionProps) {
  return (
    <section className="bg-linear-to-b from-white to-brand-50 py-12 sm:py-16">
      <Container>
        <SectionHeading title={heading} />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {methods.map((method, methodNumber) => (
            <Card key={method.title.en} className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent-300 to-accent-500 text-lg font-bold text-brand-950 shadow-md">
                {methodNumber + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">{method.title[language]}</h3>
                <p className="mt-2 text-zinc-600">{method.description[language]}</p>
              </div>
            </Card>
          ))}
        </div>

        {children}
      </Container>
    </section>
  );
}
