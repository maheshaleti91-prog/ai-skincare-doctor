"use client";

import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardHero() {
  const [greeting, setGreeting] = useState("Welcome");
  const [currentDate, setCurrentDate] = useState("");

  // Temporary until Clerk user is connected
  const firstName = "Mahesh";

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();

    if (hour < 12) {
      setGreeting("Good morning");
    } else if (hour < 18) {
      setGreeting("Good afternoon");
    } else {
      setGreeting("Good evening");
    }

    setCurrentDate(
      new Intl.DateTimeFormat("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(now),
    );
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-8 py-8 shadow-sm">
      <div
        className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-violet-100 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="absolute -bottom-20 left-2/3 h-44 w-44 rounded-full bg-emerald-100 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Personalized AI Skin Coach
          </div>

          <p className="mt-5 text-sm font-medium text-slate-500">
            {greeting}
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
            Welcome back, {firstName}.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            You're building healthier skin one consistent day at a time.
            Let's continue your journey.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {currentDate}
          </div>

          <button
            type="button"
            className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            View latest analysis
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}