import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import { Accordion } from "@/components/ui/accordion";

import FAQItem from "./FAQItem";
import { faqItems } from "./data";

export default function FAQ() {
  return (
    <Section id="faq" className="bg-slate-50">
      <Container>
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Clear Answers Before You Get Started"
          description="Learn how AI Skincare Doctor handles privacy, photo analysis, recommendations, and responsible skincare guidance."
        />

        <Accordion className="mx-auto mt-16 max-w-3xl gap-4">
          {faqItems.map((item, index) => (
            <FAQItem
              key={item.question}
              item={item}
              value={`item-${index + 1}`}
            />
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}