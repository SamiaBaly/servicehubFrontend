
"use client";

import { useSyncExternalStore } from "react";
import { Menu, Sun, Moon, LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

interface AdminNavbarProps {
  onMenuClick: () => void;
}

interface AdminUser {
  name?: string;
  email?: string;
  profileImage?: string;
}

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("servicehub-auth-change", callback);
  window.addEventListener("servicehub-theme-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("servicehub-auth-change", callback);
    window.removeEventListener("servicehub-theme-change", callback);
  };
};

const getUserSnapshot = () =>
  localStorage.getItem("servicehub_user") ||
  sessionStorage.getItem("servicehub_user");

const getThemeSnapshot = () =>
  localStorage.getItem("servicehub-theme") ||
  document.documentElement.getAttribute("data-theme") ||
  "light";

const getServerSnapshot = () => null;
const getServerThemeSnapshot = () => "light";

export default function AdminNavbar({
  onMenuClick,
}: AdminNavbarProps) {
  const router = useRouter();

  const userData = useSyncExternalStore(
    subscribe,
    getUserSnapshot,
    getServerSnapshot
  );

  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  let user: AdminUser | null = null;

  try {
    user = userData ? JSON.parse(userData) : null;
  } catch {
    user = null;
  }

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    localStorage.setItem("servicehub-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);

    window.dispatchEvent(new Event("servicehub-theme-change"));
  };

  const handleLogout = () => {
    localStorage.removeItem("servicehub_token");
    sessionStorage.removeItem("servicehub_token");
    localStorage.removeItem("servicehub_user");
    sessionStorage.removeItem("servicehub_user");

    window.dispatchEvent(new Event("servicehub-auth-change"));

    toast.success("Logged out successfully.");
    router.push("/login");
  };

  const avatarUrl = user?.profileImage
    ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${user.profileImage}`
    : "";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-base-300 bg-base-100 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="btn btn-ghost btn-square lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-base-content sm:text-xl">
            Admin Dashboard
          </h1>

          <p className="hidden text-xs text-base-content/60 sm:block">
            Manage your ServiceHub platform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>

        <div className="hidden items-center gap-3 sm:flex">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Admin"
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-content">
              <ShieldCheck size={20} />
            </div>
          )}

          <div className="hidden md:block">
            <p className="text-sm font-semibold text-base-content">
              {user?.name || "Administrator"}
            </p>

            <p className="text-xs text-base-content/60">
              {user?.email || "Admin Account"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="btn btn-ghost btn-square text-error"
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
