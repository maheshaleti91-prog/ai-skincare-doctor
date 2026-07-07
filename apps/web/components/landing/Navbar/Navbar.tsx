export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      <h1 className="text-xl font-bold">AI Skincare Doctor</h1>

      <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#pricing">Pricing</a>
      </div>

      <button className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white">
        Get Started
      </button>
    </nav>
  );
}