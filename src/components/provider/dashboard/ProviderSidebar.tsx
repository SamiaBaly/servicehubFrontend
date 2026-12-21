
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  UserRound,
  Settings,
  Headset,
  X,
} from "lucide-react";

interface ProviderSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const sidebarLinks = [
  {
    name: "Overview",
    href: "/provider/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Services",
    href: "/provider/services",
    icon: BriefcaseBusiness,
  },
  {
    name: "Bookings",
    href: "/provider/bookings",
    icon: CalendarDays,
  },
  {
    name: "My Profile",
    href: "/provider/profile",
    icon: UserRound,
  },
  {
    name: "Settings",
    href: "/provider/settings",
    icon: Settings,
  },
  {
    name: "Help & Support",
    href: "/provider/support",
    icon: Headset,
  },
];

export default function ProviderSidebar({
  isOpen,
  onClose,
}: ProviderSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-base-300 bg-base-100 transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-base-300 px-5">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2"
          >
            <div className="rounded-xl bg-primary p-2 text-primary-content">
              <BriefcaseBusiness size={21} />
            </div>

            <span className="text-xl font-extrabold">
              Provider<span className="text-primary">Hub</span>
            </span>
          </Link>

          <button
            onClick={onClose}
            className="btn btn-ghost btn-square lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="border-b border-base-300 px-5 py-5">
          <div className="rounded-xl bg-primary/10 p-4">
            <p className="font-bold text-primary">Provider Panel</p>
            <p className="mt-1 text-xs text-base-content/60">
              Manage your services and bookings.
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-base-content/40">
            Menu
          </p>

          {sidebarLinks.map((link) => {
            const Icon = link.icon;

            const isActive =
              pathname === link.href ||
              (link.href !== "/provider/dashboard" &&
                pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive
                    ? "bg-primary text-primary-content shadow-sm"
                    : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                  }`}
              >
                <Icon size={19} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-base-300 p-4">
          <p className="text-center text-xs text-base-content/50">
            ServiceHub Provider Panel
          </p>
        </div>
      </aside>
    </>
  );
}
