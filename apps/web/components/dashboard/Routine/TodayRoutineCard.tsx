"use client";

import { Check, ChevronRight, Moon, Sun } from "lucide-react";
import { useMemo, useState } from "react";

type RoutineStep = {
  id: string;
  name: string;
  detail: string;
};

const morningSteps: RoutineStep[] = [
  {
    id: "morning-cleanser",
    name: "Gentle cleanser",
    detail: "Cleanse without stripping your skin.",
  },
  {
    id: "morning-serum",
    name: "Vitamin C serum",
    detail: "Support brightness and antioxidant protection.",
  },
  {
    id: "morning-moisturizer",
    name: "Lightweight moisturizer",
    detail: "Help maintain your skin barrier.",
  },
  {
    id: "morning-sunscreen",
    name: "Sunscreen SPF 50",
    detail: "Protect your skin from daily UV exposure.",
  },
];

const eveningSteps: RoutineStep[] = [
  {
    id: "evening-cleanser",
    name: "Gentle cleanser",
    detail: "Remove sunscreen, oil, and daily buildup.",
  },
  {
    id: "evening-serum",
    name: "Niacinamide serum",
    detail: "Support balance, texture, and barrier health.",
  },
  {
    id: "evening-moisturizer",
    name: "Barrier moisturizer",
    detail: "Lock in hydration while your skin rests.",
  },
];

export default function TodayRoutineCard() {
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const allSteps = useMemo(
    () => [...morningSteps, ...eveningSteps],
    [],
  );

  const completedCount = completedSteps.length;
  const totalCount = allSteps.length;
  const progressPercentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  function toggleStep(stepId: string) {
    setCompletedSteps((currentSteps) =>
      currentSteps.includes(stepId)
        ? currentSteps.filter((id) => id !== stepId)
        : [...currentSteps, stepId],
    );
  }

  function renderRoutineSection(
    title: string,
    icon: typeof Sun,
    steps: RoutineStep[],
    iconClassName: string,
  ) {
    const Icon = icon;

    return (
      <div>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-2xl ${iconClassName}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-950">
              {title}
            </h3>

            <p className="text-sm text-slate-500">
              {steps.length} skincare steps
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {steps.map((step) => {
            const isCompleted = completedSteps.includes(step.id);

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleStep(step.id)}
                aria-pressed={isCompleted}
                className="group flex w-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                    isCompleted
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-slate-300 bg-white text-transparent group-hover:border-slate-400"
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-sm font-semibold ${
                      isCompleted
                        ? "text-slate-500 line-through"
                        : "text-slate-900"
                    }`}
                  >
                    {step.name}
                  </span>

                  <span className="mt-1 block text-sm leading-6 text-slate-500">
                    {step.detail}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700">
            Daily skincare
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
            Today&apos;s routine
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Complete each step at your own pace. Consistency matters more than
            perfection.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
        >
          View full routine
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-8 py-8 xl:grid-cols-2">
        {renderRoutineSection(
          "Morning routine",
          Sun,
          morningSteps,
          "bg-amber-100 text-amber-700",
        )}

        {renderRoutineSection(
          "Evening routine",
          Moon,
          eveningSteps,
          "bg-violet-100 text-violet-700",
        )}
      </div>

      <div className="rounded-2xl bg-slate-950 p-5 text-white">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold">
              Daily progress
            </p>

            <p className="mt-1 text-sm text-slate-300">
              {completedCount} of {totalCount} steps completed
            </p>
          </div>

          <p className="text-2xl font-bold">
            {progressPercentage}%
          </p>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-white transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}