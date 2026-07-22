export type QuestionOption = {
  label: string;
  value: string;
};

export type OnboardingQuestion = {
  id: string;
  title: string;
  description?: string;
  type: "single" | "multiple";
  options: QuestionOption[];
};