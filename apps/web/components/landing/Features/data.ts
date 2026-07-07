import { Brain, Sparkles, ChartLine } from "lucide-react";
import type { Feature } from "./types";

export const features: Feature[] = [
  {
    title: "AI Skin Analysis",
    description:
      "Advanced AI analyzes your skin concerns and provides personalized insights within seconds.",
    icon: Brain,
  },
  {
    title: "Personalized Routine",
    description:
      "Receive customized morning and evening skincare routines based on your skin profile.",
    icon: Sparkles,
  },
  {
    title: "Progress Tracking",
    description:
      "Track improvements over time with visual progress reports and skincare history.",
    icon: ChartLine,
  },
];