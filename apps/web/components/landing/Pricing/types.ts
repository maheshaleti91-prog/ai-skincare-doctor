import type { LucideIcon } from "lucide-react";

export type PricingFeature = {
  text: string;
};

export type PricingPlan = {
  badge: string;
  title: string;
  price: string;
  description: string;
  buttonText: string;
  features: PricingFeature[];
  icon: LucideIcon;
  highlighted?: boolean;
  buttonDisabled?: boolean;
};
