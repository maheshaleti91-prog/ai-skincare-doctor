import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TrustPillar } from "./types";

type TrustCardProps = {
  pillar: TrustPillar;
};

export default function TrustCard({ pillar }: TrustCardProps) {
  const Icon = pillar.icon;

  return (
    <Card className="border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <CardTitle>{pillar.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="leading-7 text-slate-600">
          {pillar.description}
        </p>
      </CardContent>
    </Card>
  );
}