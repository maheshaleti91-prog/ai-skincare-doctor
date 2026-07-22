"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Layout from "@/components/onboarding/Layout";
import ProgressBar from "@/components/onboarding/ProgressBar/ProgressBar";
import QuestionCard from "@/components/onboarding/QuestionCard/QuestionCard";
import { onboardingQuestions } from "@/components/onboarding/data/questions";
import type { OnboardingAnswers } from "@/components/onboarding/types/answers";

export default function OnboardingQuestionsPage() {
  const router = useRouter();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = onboardingQuestions[currentQuestionIndex];
  const currentSelectedValues = answers[currentQuestion.id] ?? [];

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion =
    currentQuestionIndex === onboardingQuestions.length - 1;

  function handleOptionSelect(value: string) {
    if (isSubmitting) {
      return;
    }

    setAnswers((previousAnswers) => {
      const existingValues = previousAnswers[currentQuestion.id] ?? [];

      if (currentQuestion.type === "single") {
        return {
          ...previousAnswers,
          [currentQuestion.id]: [value],
        };
      }

      const isAlreadySelected = existingValues.includes(value);

      const updatedValues = isAlreadySelected
        ? existingValues.filter(
            (selectedValue) => selectedValue !== value,
          )
        : [...existingValues, value];

      return {
        ...previousAnswers,
        [currentQuestion.id]: updatedValues,
      };
    });
  }

  async function handleContinue() {
    if (currentSelectedValues.length === 0 || isSubmitting) {
      return;
    }

    if (!isLastQuestion) {
      setCurrentQuestionIndex((previousIndex) => previousIndex + 1);
      return;
    }

    setIsSubmitting(true);

    try {
      // Temporary placeholder.
      // In the next sprint this will be replaced
      // with the real API/database save.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Onboarding Answers:", answers);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  }

  function handleBack() {
    if (isFirstQuestion || isSubmitting) {
      return;
    }

    setCurrentQuestionIndex((previousIndex) => previousIndex - 1);
  }

  return (
    <Layout>
      <ProgressBar
        currentStep={currentQuestionIndex + 1}
        totalSteps={onboardingQuestions.length}
      />

      <div className="mt-8">
        <QuestionCard
          question={currentQuestion}
          selectedValues={currentSelectedValues}
          onOptionSelect={handleOptionSelect}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        {!isFirstQuestion ? (
          <button
            type="button"
            onClick={handleBack}
            disabled={isSubmitting}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ← Back
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={handleContinue}
          disabled={
            currentSelectedValues.length === 0 || isSubmitting
          }
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isSubmitting
            ? "Creating your profile..."
            : isLastQuestion
              ? "Complete onboarding"
              : "Continue"}
        </button>
      </div>
    </Layout>
  );
}