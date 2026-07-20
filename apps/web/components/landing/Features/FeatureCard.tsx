import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Feature } from "./types";

type FeatureCardProps = {
  feature: Feature;
};

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
   <Card className="group h-full rounded-2xl border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <CardTitle className="text-xl leading-snug">{feature.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="leading-7 text-slate-600">{feature.description}</p>
      </CardContent>
    </Card>
  );
}