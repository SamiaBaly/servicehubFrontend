
"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  Wrench,
  Sun,
  Moon,
  ChevronDown,
  User,
  LayoutDashboard,
  LogOut,
  Menu,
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

// Convert the stored profile image path into a valid image URL.
const getProfileImageUrl = (image?: string) => {
  if (!image) return "";

  const trimmedImage = image.trim();

  if (!trimmedImage) return "";

  if (
    trimmedImage.startsWith("http://") ||
    trimmedImage.startsWith("https://")
  ) {
    return trimmedImage;
  }

  const baseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
  ).replace(/\/api\/?$/, "");

  const imagePath = trimmedImage.startsWith("/")
    ? trimmedImage
    : `/${trimmedImage}`;

  return `${baseUrl}${imagePath}`;
};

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

  const avatarUrl = getProfileImageUrl(user?.profileImage);

  const showAvatarImage =
    Boolean(avatarUrl) && failedImageUrl !== avatarUrl;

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

    router.push("/login");
  };

  const initial =
    user?.name?.trim()?.charAt(0).toUpperCase() || "P";

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <button
            onClick={onMenuClick}
            className="btn btn-ghost btn-square lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={23} />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-2 text-primary-content">
              <Wrench size={22} />
            </div>

            <span className="text-xl font-extrabold">
              Service<span className="text-primary">Hub</span>
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-semibold hover:text-primary">
            Home
          </Link>

          <Link
            href="/services"
            className="text-sm font-semibold hover:text-primary"
          >
            Services
          </Link>

          <Link
            href="/about"
            className="text-sm font-semibold hover:text-primary"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="dropdown dropdown-end">
            <label
              tabIndex={0}
              className="btn btn-ghost flex h-auto gap-2 px-2"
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

                <p className="text-xs text-base-content/60">
                  PROVIDER
                </p>
              </div>

              <ChevronDown size={15} />
            </label>

            <ul
              tabIndex={0}
              className="dropdown-content menu z-50 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
            >
              <li>
                <Link href="/provider/dashboard">
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>
              </li>

              <li>
                <Link href="/provider/profile">
                  <User size={17} />
                  My Profile
                </Link>
              </li>

              <li>
                <Link href="/provider/services">
                  <BriefcaseBusiness size={17} />
                  My Services
                </Link>
              </li>

              <li>
                <button onClick={handleLogout} className="text-error">
                  <LogOut size={17} />
                  Logout
                </button>
              </li>
            </ul>
          </div>

          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle"
            aria-label="Toggle theme"
            title="Toggle dark/light mode"
          >
            {theme === "light" ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
