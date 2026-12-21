
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Wrench,
  BriefcaseBusiness,
  UserRound,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "react-toastify";
import { registerUser } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "CUSTOMER" as "CUSTOMER" | "PROVIDER",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: formData.role,
      });

      toast.success(response.message || "Registration successful!");
      router.push("/login");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "input input-bordered h-12 w-full bg-base-100";

  return (
    <section className="relative min-h-screen overflow-hidden bg-base-200 px-4 py-6">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">

        {/* Top Heading */}
        <div className="mb-9 text-center">

          <div className="mt-0">
           

            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Create Your Account
            </h1>

            <p className="mt-3 text-sm text-base-content/60 sm:text-base">
              Start discovering trusted services with ServiceHub.
            </p>
          </div>
        </div>

        {/* Registration Card */}
        <div className="overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-xl">

          <div className="grid md:grid-cols-[0.85fr_1.15fr]">

            {/* Left Information Panel */}
            <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary to-secondary p-10 text-primary-content md:flex md:flex-col md:justify-between">

              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
              <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

              <div className="relative z-10">
                <div className="mb-10 inline-flex rounded-2xl bg-white/15 p-4">
                  <ShieldCheck size={35} />
                </div>

                <h2 className="text-3xl font-extrabold leading-tight">
                  Everything You Need,
                  <span className="block mt-2">
                    In One Place.
                  </span>
                </h2>

                <p className="mt-5 leading-8 text-white/80">
                  Connect with skilled professionals, discover
                  reliable services and make your everyday life
                  easier.
                </p>
              </div>

              <div className="relative z-10 space-y-4">

                <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4">
                  <ShieldCheck size={23} />
                  <span className="text-sm font-semibold">
                    Trusted Professionals
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4">
                  <Sparkles size={23} />
                  <span className="text-sm font-semibold">
                    Simple & Easy Booking
                  </span>
                </div>

              </div>
            </div>

            {/* Form Panel */}
            <div className="p-6 sm:p-9 lg:p-11">

              <div className="mb-7">
                <h2 className="text-2xl font-bold">
                  Personal Information
                </h2>

                <p className="mt-2 text-sm text-base-content/60">
                  Fill in your details to create an account.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                autoComplete="off"
                className="space-y-5"
              >

                {/* Name & Phone */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Full Name *
                    </label>

                    <div className="relative">
                      <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />

                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Your full name"
                        className={`${inputClass} pl-10`}
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />

                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="01XXXXXXXXX"
                        className={`${inputClass} pl-10`}
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address *
                  </label>

                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />

                    <input
                      type="email"
                      name="email"
                      autoComplete="off"
                      placeholder="example@email.com"
                      className={`${inputClass} pl-10`}
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Account Type */}
                <div>
                  <label className="mb-3 block text-sm font-semibold">
                    Choose Account Type *
                  </label>

                  <div className="grid grid-cols-2 gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          role: "CUSTOMER",
                        }))
                      }
                      className={`rounded-xl border-2 p-4 text-left transition-all ${formData.role === "CUSTOMER"
                          ? "border-primary bg-primary/10"
                          : "border-base-300 hover:border-primary/40"
                        }`}
                    >
                      <UserRound
                        size={24}
                        className="mb-3 text-primary"
                      />

                      <p className="font-bold">Customer</p>

                      <p className="mt-1 text-xs text-base-content/60">
                        Book services
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          role: "PROVIDER",
                        }))
                      }
                      className={`rounded-xl border-2 p-4 text-left transition-all ${formData.role === "PROVIDER"
                          ? "border-primary bg-primary/10"
                          : "border-base-300 hover:border-primary/40"
                        }`}
                    >
                      <BriefcaseBusiness
                        size={24}
                        className="mb-3 text-primary"
                      />

                      <p className="font-bold">Provider</p>

                      <p className="mt-1 text-xs text-base-content/60">
                        Offer services
                      </p>
                    </button>

                  </div>
                </div>

                {/* Password */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Password *
                    </label>

                    <div className="relative">
                      <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        autoComplete="new-password"
                        placeholder="Minimum 6 characters"
                        className={`${inputClass} pl-10 pr-11`}
                        value={formData.password}
                        onChange={handleChange}
                        minLength={6}
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Confirm Password *
                    </label>

                    <div className="relative">
                      <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />

                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        autoComplete="new-password"
                        placeholder="Confirm password"
                        className={`${inputClass} pl-10 pr-11`}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary h-13 w-full text-base"
                >
                  {loading ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                    <>
                      Create Account
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>

              </form>

              <div className="mt-7 text-center text-sm text-base-content/60">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-primary hover:underline"
                >
                  Sign In
                </Link>
              </div>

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
