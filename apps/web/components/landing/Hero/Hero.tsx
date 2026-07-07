export default function Hero() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
      <p className="mb-4 rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
        AI-powered skin analysis
      </p>

      <h2 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
        Understand your skin.
        <br />
        Build your perfect routine.
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        AI Skincare Doctor helps users analyze their skin concerns, receive
        personalized skincare recommendations, and track progress over time.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button className="rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white">
          Start Skin Check
        </button>

        <button className="rounded-full border border-slate-300 px-8 py-4 font-semibold">
          Learn More
        </button>
      </div>
    </section>
  );
}