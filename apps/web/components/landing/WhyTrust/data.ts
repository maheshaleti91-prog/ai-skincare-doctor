import { Brain, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";

import type { TrustPillar } from "./types";

export const trustPillars: TrustPillar[] = [
  {
    title: "Privacy Comes First",
    description:
      "Your skin photos and personal information are protected with privacy-first safeguards. We never sell your personal data.",
    icon: ShieldCheck,
  },
  {
    title: "Recommendations You Can Understand",
    description:
      "Every recommendation includes a clear explanation, so you understand why it was suggested and stay in control.",
    icon: Brain,
  },
  {
    title: "Evidence-Informed Guidance",
    description:
      "Our AI is designed to educate and support skincare decisions. It does not replace professional medical care.",
    icon: Leaf,
  },
  {
    title: "Your Choice, Your Journey",
    description:
      "Start with AI Photo Analysis or the Skin Health Quiz. You choose the path that feels most comfortable.",
    icon: HeartHandshake,
  },
];