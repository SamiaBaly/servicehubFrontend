
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { RefreshCw } from "lucide-react";

import API_URL from "@/lib/api";
import ProviderStats from "@/components/provider/dashboard/ProviderStats";
import RecentBookings from "@/components/provider/dashboard/RecentBookings";

interface ProviderStatsData {
  totalServices: number;
  pendingServices: number;
  approvedServices: number;
  rejectedServices: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
}

interface RecentBooking {
  _id: string;
  customer: {
    name: string;
    email: string;
  } | null;
  service: {
    name: string;
    category: string;
    price: number;
  } | null;
  bookingDate: string;
  timeSlot: string;
  status: string;
  price: number;
}

interface DashboardResponse {
  success: boolean;
  message: string;
  stats: ProviderStatsData;
  recentBookings: RecentBooking[];
}

const defaultStats: ProviderStatsData = {
  totalServices: 0,
  pendingServices: 0,
  approvedServices: 0,
  rejectedServices: 0,
  totalBookings: 0,
  pendingBookings: 0,
  confirmedBookings: 0,
  completedBookings: 0,
  cancelledBookings: 0,
};

export default function ProviderDashboardPage() {
  const router = useRouter();

  const [stats, setStats] = useState<ProviderStatsData>(defaultStats);
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = useCallback(async () => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/provider/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data: DashboardResponse = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("servicehub_token");
        sessionStorage.removeItem("servicehub_token");
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");

        toast.error("Please login with a provider account.");
        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load dashboard.");
      }

      setStats(data.stats);
      setRecentBookings(data.recentBookings || []);
    } catch (error) {
      console.error("Provider Dashboard Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      await fetchDashboard();
    };

    if (isMounted) {
      loadDashboard();
    }

    return () => {
      isMounted = false;
    };
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Provider Dashboard
          </h1>
          <p className="mt-2 text-sm text-base-content/60">
            Manage your services and keep track of your bookings.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchDashboard}
          className="btn btn-outline btn-primary"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <ProviderStats stats={stats} />

      <RecentBookings bookings={recentBookings} />
    </div>
  );
}
