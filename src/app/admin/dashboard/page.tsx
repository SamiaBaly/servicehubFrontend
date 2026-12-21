
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminStats from "@/components/admin/dashboard/AdminStats";
import RecentBookings from "@/components/admin/dashboard/RecentBookings";
import RecentUsers from "@/components/admin/dashboard/RecentUsers";

interface AdminStatsData {
  totalUsers: number;
  totalCustomers: number;
  totalProviders: number;
  activeUsers: number;
  inactiveUsers: number;
  totalServices: number;
  pendingServices: number;
  approvedServices: number;
  rejectedServices: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  inProgressBookings: number;
  completedBookings: number;
  cancelledBookings: number;
}

interface AdminBooking {
  _id: string;
  customer: {
    _id: string;
    name: string;
    email: string;
  } | null;
  provider: {
    _id: string;
    name: string;
    email: string;
  } | null;
  service: {
    _id: string;
    name: string;
    category: string;
    price: number;
  } | null;
  bookingDate: string;
  timeSlot: string;
  price: number;
  status: string;
  createdAt: string;
}

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: "CUSTOMER" | "PROVIDER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}

interface AdminDashboardData {
  success: boolean;
  message: string;
  stats: AdminStatsData;
  recentBookings: AdminBooking[];
  recentUsers: AdminUser[];
}

export default function AdminDashboardPage() {
  const router = useRouter();

  const [dashboardData, setDashboardData] =
    useState<AdminDashboardData | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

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

        let user: AdminUser;

        try {
          user = JSON.parse(storedUser) as AdminUser;
        } catch {
          localStorage.removeItem("servicehub_user");
          sessionStorage.removeItem("servicehub_user");
          router.replace("/login");
          return;
        }

        if (user.role !== "ADMIN") {
          toast.error("You are not authorized to access this page.");
          router.replace("/login");
          return;
        }

        const response = await fetch(
          `${API_URL}/admin/dashboard`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          toast.error("Admin access denied. Please login again.");
          router.replace("/login");
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load admin dashboard."
          );
        }

        setDashboardData(data as AdminDashboardData);
      } catch (error) {
        console.error("Admin Dashboard Error:", error);

        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong.";

        toast.error(message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);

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

        const user = JSON.parse(storedUser);

        if (user.role !== "ADMIN") {
          toast.error("You are not authorized to access this page.");
          router.replace("/login");
          return;
        }

        const response = await fetch(`${API_URL}/admin/dashboard`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          toast.error("Admin access denied. Please login again.");
          router.replace("/login");
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load dashboard.");
        }

        setDashboardData(data);
      } catch (error) {
        console.error("Admin Dashboard Error:", error);

        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong.";

        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body items-center py-12 text-center">
          <ShieldCheck size={42} className="text-base-content/40" />

          <h2 className="text-xl font-bold">
            Unable to Load Dashboard
          </h2>

          <p className="text-sm text-base-content/60">
            Please check your connection and try again.
          </p>

          <button
            onClick={() => void fetchDashboard(true)}
            className="btn btn-primary mt-3"
            disabled={refreshing}
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-base-content sm:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-base-content/60">
            Welcome to ServiceHub administration panel.
          </p>
        </div>

        <button
          onClick={() => void fetchDashboard(true)}
          disabled={refreshing}
          className="btn btn-outline btn-primary"
        >
          <RefreshCw
            size={17}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <AdminStats stats={dashboardData.stats} />

      <RecentBookings bookings={dashboardData.recentBookings} />

      <RecentUsers users={dashboardData.recentUsers} />
    </div>
  );
}
