type OptionCardProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
};

export default function OptionCard({
  label,
  selected,
  onClick,
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group flex min-h-14 w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 sm:px-5 ${
        selected
          ? "border-slate-950 bg-slate-100 shadow-sm"
          : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 hover:shadow-sm"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
          selected
            ? "border-slate-950 bg-slate-950"
            : "border-slate-300 bg-white group-hover:border-slate-700"
        }`}
      >
        {selected && (
          <span className="h-2 w-2 rounded-full bg-white" />
        )}
      </span>

      <span
        className={`text-base font-medium ${
          selected ? "text-slate-950" : "text-slate-800"
        }`}
      >
        {label}
      </span>
    </button>
  );
}