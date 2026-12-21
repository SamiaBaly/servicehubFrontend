
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Heart,
  User,
  Settings,
  HelpCircle,
  LogOut,
  X,
} from "lucide-react";

interface CustomerSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { title: "Overview", href: "/customer/dashboard", icon: LayoutDashboard },
  { title: "My Bookings", href: "/customer/bookings", icon: CalendarDays },
  { title: "Saved Services", href: "/customer/saved", icon: Heart },
  { title: "My Profile", href: "/customer/profile", icon: User },
  { title: "Settings", href: "/customer/settings", icon: Settings },
  { title: "Help & Support", href: "/customer/support", icon: HelpCircle },
];

export default function CustomerSidebar({
  isOpen = false,
  onClose,
}: CustomerSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("servicehub_token");
    localStorage.removeItem("servicehub_user");
    sessionStorage.removeItem("servicehub_token");
    sessionStorage.removeItem("servicehub_user");

    window.dispatchEvent(new Event("servicehub-auth-change"));
    router.push("/login");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 shrink-0 flex-col border-r border-base-300 bg-base-100 transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-base-300 px-5 py-3">
          <div>
            <h2 className="font-bold">Customer Portal</h2>
            <p className="text-xs text-base-content/50">
              Manage your account
            </p>
          </div>

          <button
            onClick={onClose}
            className="btn btn-ghost btn-square btn-sm lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-base-content/40">
            Customer Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                item.href === "/customer/dashboard"
                  ? pathname === item.href
                  : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${isActive
                      ? "bg-primary text-primary-content shadow-md"
                      : "text-base-content/70 hover:bg-base-200 hover:text-primary"
                    }`}
                >
                  <Icon size={19} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Support and Logout */}
        <div className="border-t border-base-300 p-4">
          <div className="mb-4 rounded-xl bg-primary/10 p-4">
            <h3 className="font-bold text-primary">
              Need Assistance?
            </h3>

            <p className="mt-1 text-xs leading-5 text-base-content/60">
              Our support team is here to help you.
            </p>

            <Link
              href="/customer/support"
              onClick={onClose}
              className="mt-3 inline-block text-sm font-bold text-primary hover:underline"
            >
              Contact Support →
            </Link>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-error transition hover:bg-error/10"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
