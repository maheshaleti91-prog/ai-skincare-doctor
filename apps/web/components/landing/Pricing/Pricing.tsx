import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";

import PricingCard from "./PricingCard";
import { pricingPlans } from "./data";

export default function Pricing() {
  return (
    <Section id="pricing">
      <Container>
        <SectionHeading
          badge="Simple Pricing"
          title="Start Free. Grow With Your Skin Journey."
          description="Begin with the essential tools at no cost. Premium features will be introduced later as optional enhancements—not barriers to core skincare guidance."
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.title} plan={plan} />
          ))}
        </div>
      </Container>
    </Section>
  );
}