import { ChevronDownIcon } from "./icons";

export type AccordionItem = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

/**
 * List of questions that open to show the answer (used for FAQs).
 * Built with the browser's own <details> tag: no JavaScript needed,
 * and Google can still read every answer.
 */
export default function Accordion({ items }: AccordionProps) {
  return (
    <div className="divide-y divide-brand-100 overflow-hidden rounded-2xl border border-white/60 bg-white/80 shadow-soft ring-1 ring-brand-900/5 backdrop-blur-md">
      {items.map((item) => (
        <details key={item.question} className="group p-5 transition-colors duration-300 open:bg-brand-50/60">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-zinc-900 transition-colors hover:text-brand-700 [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDownIcon className="shrink-0 text-brand-600 transition duration-300 ease-smooth group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-zinc-600 group-open:animate-fade-down">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
