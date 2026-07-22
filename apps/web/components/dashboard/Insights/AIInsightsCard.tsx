import { ArrowRight, Brain, ShieldCheck } from "lucide-react";

export default function AIInsightsCard() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">
            <Brain className="h-4 w-4" aria-hidden="true" />
            AI Insight
          </div>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
            Your latest skin insight
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Based on your onboarding information, your skin appears to benefit
            most from strengthening its moisture barrier before introducing more
            advanced active ingredients.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl bg-emerald-100 px-4 py-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Confidence
          </p>

          <p className="mt-1 text-2xl font-bold text-emerald-800">
            92%
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
            aria-hidden="true"
          />

          <div>
            <h3 className="text-sm font-semibold text-emerald-900">
              Why this recommendation?
            </h3>

            <p className="mt-2 text-sm leading-6 text-emerald-800">
              Your current routine should focus on hydration and consistency.
              Once your skin barrier becomes healthier, future recommendations
              may include additional active ingredients if appropriate.
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
      >
        View full AI report
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );
}