import type { OnboardingQuestion } from "../types";
import OptionCard from "../OptionCard";

type QuestionCardProps = {
  question: OnboardingQuestion;
  selectedValues: string[];
  onOptionSelect: (value: string) => void;
};

export default function QuestionCard({
  question,
  selectedValues,
  onOptionSelect,
}: QuestionCardProps) {
  return (
    <section
      className="w-full rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.25)] sm:p-8"
      aria-labelledby={`question-${question.id}`}
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
          About your skin
        </p>

        <h2
          id={`question-${question.id}`}
          className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
        >
          {question.title}
        </h2>

        {question.description && (
          <p className="mt-3 text-base leading-7 text-slate-600">
            {question.description}
          </p>
        )}
      </div>

      <div className="mt-8 grid gap-3">
        {question.options.map((option) => (
          <OptionCard
            key={option.value}
            label={option.label}
            selected={selectedValues.includes(option.value)}
            onClick={() => onOptionSelect(option.value)}
          />
        ))}
      </div>

      <p className="mt-6 text-sm leading-6 text-slate-500">
        Choose the answer that feels closest. You can update your skin profile
        later.
      </p>
    </section>
  );
}