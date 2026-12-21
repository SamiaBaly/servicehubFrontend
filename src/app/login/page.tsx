
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Wrench,
  LogIn,
  Sparkles,
} from "lucide-react";
import { toast } from "react-toastify";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      // Store authentication data
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("servicehub_token", response.token);
      storage.setItem(
        "servicehub_user",
        JSON.stringify(response.user)
      );

      toast.success(response.message || "Login successful!");

      // Role-based redirect
      switch (response.user.role) {
        case "CUSTOMER":
          router.push("/customer/dashboard");
          break;

        case "PROVIDER":
          router.push("/provider/dashboard");
          break;

        case "ADMIN":
          router.push("/admin/dashboard");
          break;

        default:
          router.push("/");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "input input-bordered h-12 w-full bg-base-100";

  return (
    <section className="relative flex min-h-[calc(100vh-60px)] items-center justify-center overflow-hidden bg-base-200 px-4 py-12">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative w-full max-w-5xl">

        <div className="grid overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-xl md:grid-cols-2">

          {/* Left Panel */}
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary to-secondary p-10 text-primary-content md:flex md:flex-col md:justify-between">

            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

            <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

            <div className="relative z-10">

              <div className="mb-10 inline-flex rounded-2xl bg-white/15 p-4">
                <ShieldCheck size={35} />
              </div>

              <h1 className="text-4xl font-extrabold leading-tight">
                Welcome Back!
              </h1>

              <p className="mt-5 leading-8 text-white/80">
                Your trusted local service professionals are
                just a few clicks away. Sign in to manage
                your bookings and discover reliable services.
              </p>

            </div>

            <div className="relative z-10 rounded-2xl border border-white/20 bg-white/10 p-5">
              <div className="flex items-center gap-3">
                <Sparkles size={24} />

                <p className="font-semibold">
                  Making Everyday Life Easier
                </p>
              </div>

              <p className="mt-3 text-sm leading-7 text-white/80">
                Connect, book and manage your services
                conveniently with ServiceHub.
              </p>
            </div>

          </div>

          {/* Right Login Form */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">

            <div className="mb-8">

              {/* <div className="mb-5 inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
                <LogIn size={28} />
              </div> */}

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Wrench size={14} />
                ServiceHub Account
              </div>

              <h2 className="text-3xl font-extrabold">
                Sign In
              </h2>

              <p className="mt-3 text-sm text-base-content/60">
                Enter your credentials to access your account.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address *
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
                  />

                  <input
                    type="email"
                    name="email"
                    autoComplete="username"
                    placeholder="Enter your email"
                    className={`${inputClass} pl-10`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Password *
                </label>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className={`${inputClass} pl-10 pr-12`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot Password */}
              <div className="flex flex-wrap items-center justify-between gap-3">

                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary checkbox-sm"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember Me
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Forgot Password?
                </Link>

              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary h-13 w-full text-base"
              >
                {loading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={19} />
                  </>
                )}
              </button>

            </form>

            {/* Register Link */}
            <div className="mt-8 border-t border-base-300 pt-6 text-center">

              <p className="text-sm text-base-content/60">
                Dont have an account?
              </p>

              <Link
                href="/register"
                className="btn btn-outline btn-primary mt-4 w-full"
              >
                Create New Account
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>
        </div>

        <p className="mt-6 text-center text-xs text-base-content/50">
          © 2026 ServiceHub. All rights reserved.
        </p>

      </div>
    </section>
  );
}
