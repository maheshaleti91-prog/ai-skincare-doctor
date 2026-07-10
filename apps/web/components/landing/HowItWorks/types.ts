import type { LucideIcon } from "lucide-react";

export type AnalysisMethod = "photo" | "quiz";

export type HowItWorksStep = {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
  methods?: AnalysisMethod[];
};