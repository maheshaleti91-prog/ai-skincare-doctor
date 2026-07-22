import {
  CalendarDays,
  Flame,
  Goal,
  TrendingUp,
} from "lucide-react";

const weeklyGoalCompleted = 5;
const weeklyGoalTotal = 7;

export default function ProgressCard() {
  const weeklyGoalPercentage = Math.round(
    (weeklyGoalCompleted / weeklyGoalTotal) * 100,
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          <TrendingUp className="h-4 w-4" aria-hidden="true" />
          Progress
        </div>

        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
          Your skin journey
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Small, consistent habits can create meaningful improvements over
          time.
        </p>
      </div>

      <div className="mt-8 rounded-3xl bg-slate-950 p-6 text-white">
        <p className="text-sm font-semibold text-slate-300">
          Skin health score
        </p>

        <div className="mt-3 flex items-end justify-between gap-4">
          <div className="flex items-end gap-2">
            <p className="text-5xl font-bold tracking-tight">
              86
            </p>

            <p className="pb-1 text-sm font-semibold text-slate-400">
              / 100
            </p>
          </div>

          <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">
            +4 this month
          </div>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-white"
            style={{ width: "86%" }}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Flame className="h-5 w-5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Current streak
              </p>

              <p className="mt-1 text-lg font-bold text-slate-950">
                12 days
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Last analysis
              </p>

              <p className="mt-1 text-lg font-bold text-slate-950">
                18 July 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Goal className="h-5 w-5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-950">
                Weekly consistency goal
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                {weeklyGoalCompleted} of {weeklyGoalTotal} days completed
              </p>
            </div>
          </div>

          <p className="text-lg font-bold text-slate-950">
            {weeklyGoalPercentage}%
          </p>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-slate-950"
            style={{ width: `${weeklyGoalPercentage}%` }}
          />
        </div>
      </div>

      <p className="mt-5 text-xs leading-5 text-slate-500">
        Sample progress data is shown for interface development. Real results
        will appear after completed check-ins and skin analyses.
      </p>
    </section>
  );
}