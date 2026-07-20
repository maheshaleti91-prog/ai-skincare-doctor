import { CheckCircle2, Sparkles } from "lucide-react";
import type { PricingPlan } from "./types";

export const pricingPlans: PricingPlan[] = [
  {
    badge: "Available Today",
    title: "Free",
    price: "₹0",
    description:
      "Everything you need to begin understanding your skin with confidence.",
    buttonText: "Start Free",
    highlighted: true,
    icon: CheckCircle2,
    features: [
      { text: "AI Skin Health Quiz" },
      { text: "Optional AI Photo Analysis" },
      { text: "Personalized skincare routine" },
      { text: "Explainable AI recommendations" },
      { text: "Progress tracking" },
    ],
  },
  {
    badge: "Coming Soon",
    title: "Premium",
    price: "Planned",
    description:
      "Additional insights and convenience features for users who want to go further.",
    buttonText: "Coming Soon",
    buttonDisabled: true,
    icon: Sparkles,
    features: [
      { text: "Advanced progress insights" },
      { text: "Extended routine history" },
      { text: "Early access to new AI features" },
      { text: "Premium educational content" },
    ],
  },
];