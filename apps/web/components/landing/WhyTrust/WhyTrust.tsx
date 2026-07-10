import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";

import TrustCard from "./TrustCard";
import { trustPillars } from "./data";

export default function WhyTrust() {
  return (
    <Section id="why-trust" className="bg-slate-50">
      <Container>
        <SectionHeading
          badge="Why Trust Us"
          title="Skincare Guidance Built Around Trust"
          description="AI Skincare Doctor is designed to protect your privacy, explain its recommendations, respect your choices, and support—not replace—professional medical care."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {trustPillars.map((pillar) => (
            <TrustCard key={pillar.title} pillar={pillar} />
          ))}
        </div>
      </Container>
    </Section>
  );
}