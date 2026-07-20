import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import FeatureItem from "./FeatureItem";
import type { PricingPlan } from "./types";

type PricingCardProps = {
  plan: PricingPlan;
};

export default function PricingCard({ plan }: PricingCardProps) {
  const Icon = plan.icon;

  return (
    <Card
      className={`group h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        plan.highlighted
          ? "border-emerald-500 bg-white shadow-md"
          : "border-slate-200 bg-white"
      }`}
    >
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            {plan.badge}
          </span>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        <div>
          <CardTitle className="text-2xl leading-tight">
            {plan.title}
          </CardTitle>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {plan.price}
          </p>

          <p className="mt-3 leading-7 text-slate-600">
            {plan.description}
          </p>
        </div>
      </CardHeader>

      <CardContent className="flex h-full flex-col">
        <ul className="space-y-4">
          {plan.features.map((feature) => (
            <FeatureItem
              key={feature.text}
              feature={feature}
            />
          ))}
        </ul>

        <Button
          className="mt-8 w-full"
          disabled={plan.buttonDisabled}
        >
          {plan.buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}