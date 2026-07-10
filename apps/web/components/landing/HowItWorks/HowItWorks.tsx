import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";

import StepCard from "./StepCard";
import { howItWorksSteps } from "./data";

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-white">
      <Container>
        <SectionHeading
          badge="How It Works"
          title="Start Your Skincare Journey Your Way"
          description="Choose between AI photo analysis or a guided skin quiz, then receive a personalized plan built around your skin goals and comfort level."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {howItWorksSteps.map((step) => (
            <StepCard key={step.step} step={step} />
          ))}
        </div>
      </Container>
    </Section>
  );
}