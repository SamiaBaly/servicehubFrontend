
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Loader2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { toast } from "react-toastify";

import API_URL from "@/lib/api";

import DashboardHeader from "@/components/customer/dashboard/DashboardHeader";
import DashboardStats from "@/components/customer/dashboard/DashboardStats";
import RecentBookings from "@/components/customer/dashboard/RecentBookings";

import type { CustomerDashboardResponse } from "@/types/booking";

interface StoredUser {
  name: string;
  email: string;
  role: "CUSTOMER" | "PROVIDER" | "ADMIN";
}

export default function CustomerDashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<StoredUser | null>(null);

  const [dashboardData, setDashboardData] =
    useState<CustomerDashboardResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      const token =
        localStorage.getItem("servicehub_token") ||
        sessionStorage.getItem("servicehub_token");

      const storedUser =
        localStorage.getItem("servicehub_user") ||
        sessionStorage.getItem("servicehub_user");

      if (!token || !storedUser) {
        router.replace("/login");
        return;
      }

      let parsedUser: StoredUser;

      try {
        parsedUser = JSON.parse(storedUser);
      } catch {
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");
        router.replace("/login");
        return;
      }

      if (parsedUser.role !== "CUSTOMER") {
        router.replace("/");
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/customer/dashboard`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("servicehub_token");
          localStorage.removeItem("servicehub_user");
          sessionStorage.removeItem("servicehub_token");
          sessionStorage.removeItem("servicehub_user");

          toast.error("Please login as a customer.");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load dashboard."
          );
        }

        if (isMounted) {
          setUser(parsedUser);
          setDashboardData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [router]);

  const handleRetry = async () => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/customer/dashboard`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to load dashboard."
        );
      }

      setDashboardData(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={42}
            className="mx-auto animate-spin text-primary"
          />

          <p className="mt-4 text-sm text-base-content/60">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <AlertCircle size={45} className="text-error" />

        <h2 className="mt-4 text-xl font-bold">
          Unable to Load Dashboard
        </h2>

        <p className="mt-2 text-sm text-base-content/60">
          {error || "Dashboard data is unavailable."}
        </p>

        <button
          onClick={handleRetry}
          className="btn btn-primary mt-5"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <DashboardHeader name={user?.name || "Customer"} />

        <DashboardStats stats={dashboardData.stats} />

        <RecentBookings bookings={dashboardData.recentBookings} />

      </div>
    </div>
  );
}
