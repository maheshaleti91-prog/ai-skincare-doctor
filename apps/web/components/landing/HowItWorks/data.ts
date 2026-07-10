import { Camera, ClipboardList, Sparkles } from "lucide-react";
import type { HowItWorksStep } from "./types";

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    title: "Choose Your Analysis",
    description:
      "Start with either AI photo analysis or a guided skin health quiz, depending on your comfort level.",
    icon: Camera,
    methods: ["photo", "quiz"],
  },
  {
    step: 2,
    title: "AI Builds Your Skin Profile",
    description:
      "AI reviews your available information to understand visible concerns, preferences, and skincare goals.",
    icon: ClipboardList,
  },
  {
    step: 3,
    title: "Receive Your Personalized Plan",
    description:
      "Get a tailored routine with ingredient guidance, product suggestions, and progress tracking.",
    icon: Sparkles,
  },
];