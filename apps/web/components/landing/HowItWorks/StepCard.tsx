import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { HowItWorksStep } from "./types";

type StepCardProps = {
  step: HowItWorksStep;
};

export default function StepCard({ step }: StepCardProps) {
  const Icon = step.icon;

  return (
    <Card className="relative border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
            {step.step}
          </span>

          <Icon className="h-8 w-8 text-emerald-600" aria-hidden="true" />
        </div>

        <CardTitle>{step.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="leading-7 text-slate-600">{step.description}</p>

        {step.methods && (
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-3 text-center">
              <div className="text-2xl" aria-hidden="true">
                📷
              </div>
              <div className="mt-2 font-medium">AI Photo</div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3 text-center">
              <div className="text-2xl" aria-hidden="true">
                📝
              </div>
              <div className="mt-2 font-medium">Skin Quiz</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}