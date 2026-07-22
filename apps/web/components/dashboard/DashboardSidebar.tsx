"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartNoAxesCombined,
  CircleUserRound,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Routine",
    href: "/dashboard/routine",
    icon: Sparkles,
  },
  {
    label: "Progress",
    href: "/dashboard/progress",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Products",
    href: "/dashboard/products",
    icon: ShoppingBag,
  },
  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: CircleUserRound,
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="flex h-20 items-center border-b border-slate-200 px-6">
        <Link
          href="/dashboard"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-950">
              AI Skincare Doctor
            </p>

            <p className="text-xs text-slate-500">
              Personal skin guidance
            </p>
          </div>
        </Link>
      </div>

      <nav
        className="flex-1 px-4 py-6"
        aria-label="Dashboard navigation"
      >
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/dashboard"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-slate-950 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  <Icon
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />

                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">
            Your skincare journey
          </p>

          <p className="mt-1 text-sm leading-6 text-slate-500">
            Your routine, insights, and progress will stay organized here.
          </p>
        </div>
      </div>
    </aside>
  );
}