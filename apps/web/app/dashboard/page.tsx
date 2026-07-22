import DashboardHero from "@/components/dashboard/Hero/DashboardHero";
import AIInsightsCard from "@/components/dashboard/Insights/AIInsightsCard";
import ProgressCard from "@/components/dashboard/Progress/ProgressCard";
import TodayRoutineCard from "@/components/dashboard/Routine/TodayRoutineCard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardHero />

      <TodayRoutineCard />

      <section className="grid gap-6 xl:grid-cols-2">
        <AIInsightsCard />
        <ProgressCard />
      </section>
    </div>
  );
}