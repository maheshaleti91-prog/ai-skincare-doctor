import { Check } from "lucide-react";

import type { PricingFeature } from "./types";

type FeatureItemProps = {
  feature: PricingFeature;
};

export default function FeatureItem({ feature }: FeatureItemProps) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      </div>

      <span className="leading-6 text-slate-600">{feature.text}</span>
    </li>
  );
}