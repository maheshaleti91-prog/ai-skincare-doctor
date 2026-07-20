import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

export default function Navbar() {
  return (
    <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
      <a
        href="/"
        className="text-xl font-bold text-slate-950"
        aria-label="AI Skincare Doctor home"
      >
        AI Skincare Doctor
      </a>

      <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
        <a
          href="#features"
          className="transition-colors hover:text-slate-950"
        >
          Features
        </a>

        <a
          href="#how-it-works"
          className="transition-colors hover:text-slate-950"
        >
          How It Works
        </a>

        <a
          href="#pricing"
          className="transition-colors hover:text-slate-950"
        >
          Pricing
        </a>
      </div>

      <div className="flex items-center gap-3">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button
              type="button"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex"
            >
              Sign In
            </button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button
              type="button"
              className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Get Started
            </button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </nav>
  );
}