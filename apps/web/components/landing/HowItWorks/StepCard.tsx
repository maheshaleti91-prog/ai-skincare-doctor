import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { HowItWorksStep } from "./types";

type StepCardProps = {
  step: HowItWorksStep;
};

export default function StepCard({ step }: StepCardProps) {
  const Icon = step.icon;

  return (
    <Card className="relative h-full rounded-2xl border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
            {step.step}
          </span>

          <Icon
            className="h-8 w-8 text-emerald-600"
            aria-hidden="true"
          />
        </div>

        <CardTitle className="text-xl leading-snug">
          {step.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="leading-7 text-slate-600">
          {step.description}
        </p>

        {step.methods && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <div className="text-2xl" aria-hidden="true">
                📷
              </div>

              <p className="mt-2 font-medium text-slate-900">
                AI Photo
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <div className="text-2xl" aria-hidden="true">
                📝
              </div>

              <p className="mt-2 font-medium text-slate-900">
                Skin Quiz
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}