import type { ReactNode } from "react";

type SectionHeadingProps = {
  badge?: string;
  title: string;
  description: string;
  align?: "left" | "center";
  children?: ReactNode;
};

export default function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  children,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {badge && (
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
          {badge}
        </span>
      )}

      <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        {description}
      </p>

      {children}
    </div>
  );
}