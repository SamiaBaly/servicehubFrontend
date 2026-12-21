
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

import {
  Wrench,
  Menu,
  X,
  Sun,
  Moon,
  User,
  LayoutDashboard,
  CalendarDays,
  LogOut,
  ChevronDown,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

interface NavbarUser {
  name: string;
  email: string;
  role: "CUSTOMER" | "PROVIDER" | "ADMIN";
  profileImage?: string;
}

const subscribeAuth = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("servicehub-auth-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("servicehub-auth-change", callback);
  };
};

const getAuthSnapshot = () => {
  return (
    localStorage.getItem("servicehub_user") ||
    sessionStorage.getItem("servicehub_user")
  );
};

const subscribeTheme = (callback: () => void) => {
  window.addEventListener("servicehub-theme-change", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("servicehub-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
};

const getThemeSnapshot = (): "light" | "dark" => {
  const savedTheme = localStorage.getItem("servicehub-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [failedImageUrl, setFailedImageUrl] = useState("");

  const authSnapshot = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    () => null
  );

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  let user: NavbarUser | null = null;

  if (authSnapshot) {
    try {
      user = JSON.parse(authSnapshot) as NavbarUser;
    } catch {
      user = null;
    }
  }

  const isLoggedIn = Boolean(user);

  const dashboardHref =
    user?.role === "CUSTOMER"
      ? "/customer/dashboard"
      : user?.role === "PROVIDER"
        ? "/provider/dashboard"
        : user?.role === "ADMIN"
          ? "/admin/dashboard"
          : "/";

  const profileHref =
    user?.role === "CUSTOMER"
      ? "/customer/profile"
      : user?.role === "PROVIDER"
        ? "/provider/profile"
        : "/admin/profile";

  const avatarUrl = user?.profileImage
    ? `${(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api").replace(/\/api\/?$/, "")}${user.profileImage}`
    : "";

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

    setProfileOpen(false);
    setIsOpen(false);

    router.push("/login");
  };

  const getLinkClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(`${href}/`);

    return `btn ${isActive ? "btn-primary" : "btn-ghost"}`;
  };

  const avatarLetter = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-base-300 bg-base-100 shadow-sm">
      <div className="navbar mx-auto max-w-7xl px-4 md:px-10">
        <div className="flex-1">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <div className="rounded-xl bg-primary p-2 text-primary-content">
              <Wrench size={23} />
            </div>

            <span className="text-2xl font-bold">
              Service<span className="text-primary">Hub</span>
            </span>
          </Link>
        </div>

        <div className="hidden flex-none items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={getLinkClass(link.href)}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.name}
            </Link>
          ))}

          {!isLoggedIn ? (
            <>
              <Link href="/login" className={getLinkClass("/login")}>
                Login
              </Link>

              <Link href="/register" className="btn btn-primary">
                Get Started
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-2 py-1.5 transition hover:bg-base-200"
                aria-label="Open profile menu"
              >
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-base-300 bg-primary text-lg font-bold text-primary-content">
                  {showAvatarImage ? (
                    <img
                      src={avatarUrl}
                      alt={user?.name || "User"}
                      className="h-full w-full object-cover"
                      onError={() => setFailedImageUrl(avatarUrl)}
                    />
                  ) : (
                    avatarLetter
                  )}
                </div>

                <div className="hidden text-left lg:block">
                  <p className="max-w-32 truncate text-sm font-bold">
                    {user?.name}
                  </p>
                  <p className="text-xs text-base-content/60">
                    {user?.role}
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`transition-transform ${profileOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-base-300 bg-base-100 p-2 shadow-xl">
                  <div className="border-b border-base-300 px-3 py-3">
                    <p className="font-bold">{user?.name}</p>
                    <p className="truncate text-xs text-base-content/60">
                      {user?.email}
                    </p>
                  </div>

                  <Link
                    href={dashboardHref}
                    onClick={() => setProfileOpen(false)}
                    className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-base-200"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  <Link
                    href={profileHref}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-base-200"
                  >
                    <User size={18} />
                    My Profile
                  </Link>

                  {user?.role === "CUSTOMER" && (
                    <Link
                      href="/customer/bookings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-base-200"
                    >
                      <CalendarDays size={18} />
                      My Bookings
                    </Link>
                  )}

                  <div className="my-2 border-t border-base-300" />

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-error hover:bg-error/10"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-square ml-2"
          aria-label="Toggle theme"
          title="Toggle dark/light mode"
        >
          {theme === "light" ? <Moon size={21} /> : <Sun size={21} />}
        </button>

        <div className="md:hidden">
          <button
            className="btn btn-ghost btn-square"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute left-0 top-full max-h-[80vh] w-full overflow-y-auto border-b border-base-300 bg-base-100 p-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${getLinkClass(link.href)} justify-start`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {!isLoggedIn ? (
                <>
                  <Link
                    href="/login"
                    className={`${getLinkClass("/login")} justify-start`}
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    className="btn btn-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <>
                  <div className="my-2 flex items-center gap-3 rounded-xl bg-base-200 p-3">
                    <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-base-300 bg-primary text-lg font-bold text-primary-content">
                      {showAvatarImage ? (
                        <img
                          src={avatarUrl}
                          alt={user?.name || "User"}
                          className="h-full w-full object-cover"
                          onError={() => setFailedImageUrl(avatarUrl)}
                        />
                      ) : (
                        avatarLetter
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-bold">{user?.name}</p>
                      <p className="text-xs text-base-content/60">
                        {user?.role}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={dashboardHref}
                    className="btn btn-ghost justify-start"
                    onClick={() => setIsOpen(false)}
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  <Link
                    href={profileHref}
                    className="btn btn-ghost justify-start"
                    onClick={() => setIsOpen(false)}
                  >
                    <User size={18} />
                    My Profile
                  </Link>

                  {user?.role === "CUSTOMER" && (
                    <Link
                      href="/customer/bookings"
                      className="btn btn-ghost justify-start"
                      onClick={() => setIsOpen(false)}
                    >
                      <CalendarDays size={18} />
                      My Bookings
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="btn btn-ghost justify-start text-error"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
