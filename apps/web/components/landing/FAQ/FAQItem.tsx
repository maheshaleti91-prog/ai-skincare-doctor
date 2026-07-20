import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import type { FAQItem as FAQItemType } from "./types";

type FAQItemProps = {
  item: FAQItemType;
  value: string;
};

export default function FAQItem({ item, value }: FAQItemProps) {
  return (
    <AccordionItem
      value={value}
      className="rounded-2xl border border-slate-200 bg-white px-6"
    >
      <AccordionTrigger className="text-left text-lg font-semibold text-slate-900 hover:no-underline">
        {item.question}
      </AccordionTrigger>

      <AccordionContent className="pb-6 leading-7 text-slate-600">
        {item.answer}
      </AccordionContent>
    </AccordionItem>
  );
}