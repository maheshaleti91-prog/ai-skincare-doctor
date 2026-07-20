import Link from "next/link";

import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CTA() {
  return (
    <Section className="bg-gradient-to-b from-white to-emerald-50">
      <Container>
        <div className="mx-auto max-w-4xl rounded-3xl border border-emerald-100 bg-white px-8 py-16 text-center shadow-sm">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
            Ready to Begin?
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Take the First Step Toward Healthier Skin
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Start with a personalized skin assessment and receive AI-powered
            skincare guidance designed to help you understand your skin with
            confidence.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Start Free
            </Link>

            <Link
              href="#how-it-works"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                })
              )}
            >
              Learn How It Works
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}