import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";

import FeatureCard from "./FeatureCard";
import { features } from "./data";

export default function Features() {
  return (
    <Section id="features">
      <Container>
        <SectionHeading
          badge="AI-Powered Features"
          title="Everything You Need For Healthier Skin"
          description="AI Skincare Doctor combines artificial intelligence with personalized skincare recommendations to help you build healthier skin habits."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}