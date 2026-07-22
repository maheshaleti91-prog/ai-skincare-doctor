import type { OnboardingQuestion } from "../types";

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: "age-range",
    title: "What is your age range?",
    description:
      "Age can influence skin behavior, so this helps us make more relevant suggestions.",
    type: "single",
    options: [
      { label: "Under 18", value: "under-18" },
      { label: "18–24", value: "18-24" },
      { label: "25–34", value: "25-34" },
      { label: "35–44", value: "35-44" },
      { label: "45–54", value: "45-54" },
      { label: "55 or older", value: "55-plus" },
      { label: "Prefer not to say", value: "prefer-not-to-say" },
    ],
  },
  {
    id: "skin-type",
    title: "What best describes your skin?",
    description:
      "Choose the option that feels closest. It is okay if you are not completely sure.",
    type: "single",
    options: [
      { label: "Oily", value: "oily" },
      { label: "Dry", value: "dry" },
      { label: "Combination", value: "combination" },
      { label: "Normal", value: "normal" },
      { label: "Not sure", value: "not-sure" },
    ],
  },
  {
    id: "sensitivity",
    title: "How sensitive is your skin?",
    description:
      "Think about how often your skin reacts with redness, burning, itching, or irritation.",
    type: "single",
    options: [
      { label: "Not sensitive", value: "not-sensitive" },
      { label: "Slightly sensitive", value: "slightly-sensitive" },
      { label: "Moderately sensitive", value: "moderately-sensitive" },
      { label: "Very sensitive", value: "very-sensitive" },
      { label: "Not sure", value: "not-sure" },
    ],
  },
  {
    id: "concerns",
    title: "What are your main skin concerns?",
    description:
      "Select every concern that matters to you. You can update these later.",
    type: "multiple",
    options: [
      { label: "Acne or breakouts", value: "acne" },
      { label: "Dark spots or pigmentation", value: "pigmentation" },
      { label: "Dryness or dehydration", value: "dryness" },
      { label: "Redness or irritation", value: "redness" },
      { label: "Fine lines or wrinkles", value: "fine-lines" },
      { label: "Uneven texture", value: "uneven-texture" },
      { label: "Large or visible pores", value: "pores" },
      { label: "Dark circles", value: "dark-circles" },
    ],
  },
];