"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  CalendarDays,
  Phone,
  Plus,
  Settings2,
  Truck,
  type LucideIcon,
} from "lucide-react";

type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navigation: NavigationItem[] = [
  { label: "Today", href: "/today", icon: CalendarDays },
  { label: "Calls", href: "/calls", icon: Phone },
  { label: "Accounts", href: "/accounts", icon: Building2 },
  { label: "Deliveries", href: "/deliveries", icon: Truck },
  { label: "Insights", href: "/insights", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings2 },
];

function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-black/[0.045] bg-[#fbfbfa] px-4 py-7 md:flex">
        <Link
          href="/today"
          className="mb-9 flex items-center gap-2 px-3 text-[17px] font-semibold tracking-[-0.02em] text-[#202124]"
          aria-label="Current home"
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-[#2583e4] text-[10px] font-bold text-white">
            C
          </span>
          Current
        </Link>

        <nav aria-label="Primary navigation" className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActiveRoute(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-10 items-center gap-3 rounded-xl px-3 text-[14px] font-medium transition-colors ${
                  active
                    ? "bg-[#e9f3ff] text-[#176ec2]"
                    : "text-[#67696d] hover:bg-black/[0.035] hover:text-[#242528]"
                }`}
              >
                <Icon strokeWidth={1.8} className="size-[18px]" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6">
          <button
            type="button"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2482df] px-4 text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(0,72,145,0.16)] transition-colors hover:bg-[#1976d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]"
          >
            <Plus className="size-[17px]" strokeWidth={2.2} aria-hidden="true" />
            Log activity
          </button>
          <p className="mt-4 px-1 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-[#aaa]">
            Drink H2O
          </p>
        </div>
      </aside>

      <div className="fixed inset-x-0 top-0 z-20 flex h-14 items-center border-b border-black/[0.045] bg-[#fbfbfa]/95 px-5 backdrop-blur-md md:hidden">
        <Link
          href="/today"
          className="flex items-center gap-2 text-[16px] font-semibold tracking-[-0.02em] text-[#202124]"
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-[#2583e4] text-[10px] font-bold text-white">
            C
          </span>
          Current
        </Link>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-3 z-40 grid h-[70px] grid-cols-6 rounded-[22px] border border-black/[0.06] bg-[#fdfdfc]/95 px-1.5 pb-[env(safe-area-inset-bottom)] shadow-[0_12px_36px_rgba(30,40,55,0.10)] backdrop-blur-xl md:hidden"
      >
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActiveRoute(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`my-1.5 flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl text-[9px] font-medium transition-colors ${
                active ? "bg-[#e9f3ff] text-[#176ec2]" : "text-[#77797d]"
              }`}
            >
              <Icon className="size-[19px]" strokeWidth={1.9} aria-hidden="true" />
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
