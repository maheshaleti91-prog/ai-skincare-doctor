import FeatureCard from "./FeatureCard";
import { features } from "./data";

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="text-center">
        <span className="rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
          AI-Powered Features
        </span>

        <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Everything You Need For Healthier Skin
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          AI Skincare Doctor combines artificial intelligence with
          personalized skincare recommendations to help you build
          healthier skin habits.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
          />
        ))}
      </div>
    </section>
  );
}