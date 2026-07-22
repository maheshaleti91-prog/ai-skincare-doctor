import Link from "next/link";

export default function Welcome() {
  return (
    <section className="flex min-h-[calc(100vh-96px)] items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-slate-950 text-2xl text-white">
          ✦
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
          Personal setup
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Welcome to AI Skincare Doctor
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
          We’ll ask a few simple questions about your skin, concerns, and
          preferences so we can prepare a more relevant skincare experience.
        </p>

        <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-left">
          <p className="font-semibold text-slate-950">What to expect</p>

          <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
            <li>• One clear question at a time</li>
            <li>• About two minutes to complete</li>
            <li>• Optional photo analysis later</li>
            <li>• You stay in control of your information</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/onboarding/questions"
            className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto"
          >
            Start my skin profile
          </Link>

          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 sm:w-auto"
          >
            Back to home
          </Link>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          AI Skincare Doctor provides educational guidance and does not replace
          professional medical advice.
        </p>
      </div>
    </section>
  );
}