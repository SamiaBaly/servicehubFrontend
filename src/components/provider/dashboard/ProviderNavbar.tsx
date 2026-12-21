
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Wrench,
  Menu,
  Sun,
  Moon,
  User,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  BriefcaseBusiness,
} from "lucide-react";

interface ProviderUser {
  name: string;
  email: string;
  role: string;
  profileImage?: string;
}

interface ProviderNavbarProps {
  onMenuClick: () => void;
}

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("servicehub-auth-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("servicehub-auth-change", callback);
  };
}

function getUserSnapshot() {
  return (
    localStorage.getItem("servicehub_user") ||
    sessionStorage.getItem("servicehub_user")
  );
}

function getServerUserSnapshot() {
  return null;
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("servicehub-theme-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("servicehub-theme-change", callback);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  const savedTheme = localStorage.getItem("servicehub-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export default function ProviderNavbar({
  onMenuClick,
}: ProviderNavbarProps) {
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [failedImageUrl, setFailedImageUrl] = useState("");

  const storedUser = useSyncExternalStore(
    subscribeAuth,
    getUserSnapshot,
    getServerUserSnapshot
  );

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  let user: ProviderUser | null = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const avatarUrl = user?.profileImage
    ? `${(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api").replace(/\/api\/?$/, "")}${user.profileImage}`
    : "";

  const showAvatarImage =
    Boolean(avatarUrl) && failedImageUrl !== avatarUrl;

  const initial = user?.name?.trim()?.charAt(0).toUpperCase() || "P";

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    localStorage.setItem("servicehub-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);

    window.dispatchEvent(new Event("servicehub-theme-change"));
  };

  const handleLogout = () => {
    localStorage.removeItem("servicehub_token");
    localStorage.removeItem("servicehub_user");

    sessionStorage.removeItem("servicehub_token");
    sessionStorage.removeItem("servicehub_user");

    window.dispatchEvent(new Event("servicehub-auth-change"));

    setProfileOpen(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="btn btn-ghost btn-square lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={23} />
          </button>

          <Link href="/provider/dashboard" className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-2 text-primary-content">
              <Wrench size={22} />
            </div>

            <span className="text-xl font-extrabold">
              Service<span className="text-primary">Hub</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-2 py-1.5 transition hover:bg-base-200"
              aria-label="Open provider profile menu"
            >
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-base-300 bg-primary text-primary-content">
                {showAvatarImage ? (
                  <img
                    src={avatarUrl}
                    alt={user?.name || "Provider"}
                    className="h-full w-full object-cover"
                    onError={() => setFailedImageUrl(avatarUrl)}
                  />
                ) : (
                  <span className="font-bold">{initial}</span>
                )}
              </div>

              <div className="hidden text-left sm:block">
                <p className="max-w-28 truncate text-sm font-bold">
                  {user?.name || "Provider"}
                </p>
                <p className="text-xs text-base-content/60">PROVIDER</p>
              </div>

              <ChevronDown
                size={15}
                className={`transition-transform ${profileOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded-xl border border-base-300 bg-base-100 p-2 shadow-xl">
                <div className="border-b border-base-300 px-3 py-3">
                  <p className="font-bold">{user?.name || "Provider"}</p>
                  <p className="truncate text-xs text-base-content/60">
                    {user?.email}
                  </p>
                </div>

                <Link
                  href="/provider/dashboard"
                  onClick={() => setProfileOpen(false)}
                  className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-base-200"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                <Link
                  href="/provider/profile"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-base-200"
                >
                  <User size={17} />
                  My Profile
                </Link>

                <div className="my-2 border-t border-base-300" />

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-error hover:bg-error/10"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>

          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle"
            aria-label="Toggle theme"
            title="Toggle dark/light mode"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
