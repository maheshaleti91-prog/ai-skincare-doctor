import Link from "next/link";

import Container from "@/components/layout/Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-slate-900">
              AI Skincare Doctor
            </h3>

            <p className="mt-4 max-w-md leading-7 text-slate-600">
              Helping people understand their skin with trustworthy,
              AI-powered skincare guidance that is transparent, educational,
              and privacy-first.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-slate-900">
              Product
            </h4>

            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="#features"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  Features
                </Link>
              </li>

              <li>
                <Link
                  href="#pricing"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  href="#faq"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-slate-900">
              Company
            </h4>

            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  Terms of Service
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-slate-600 transition-colors hover:text-emerald-600"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          © 2026 AI Skincare Doctor. Built with trust, transparency, and AI.
        </div>
      </Container>
    </footer>
  );
}