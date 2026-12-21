
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Loader2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import type { MyBookingsResponse } from "@/types/booking";
import MyBookingsList from "@/components/customer/dashboard/MyBookingsList";

export default function MyBookingsPage() {
  const router = useRouter();

  const [data, setData] = useState<MyBookingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = useCallback(async () => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/bookings/my-bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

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
        throw new Error(result.message || "Failed to load bookings.");
      }

      setData(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let isMounted = true;

    const loadBookings = async () => {
      await fetchBookings();
    };

    loadBookings();

    return () => {
      isMounted = false;
    };
  }, [fetchBookings]);

  const handleRetry = async () => {
    setLoading(true);
    setError("");
    await fetchBookings();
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
            Loading your bookings...
          </p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <AlertCircle size={45} className="text-error" />

        <h2 className="mt-4 text-xl font-bold">
          Unable to Load Bookings
        </h2>

        <p className="mt-2 text-sm text-base-content/60">
          {error || "Booking data is unavailable."}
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <CalendarDays size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              My Bookings
            </h1>

            <p className="mt-1 text-sm text-base-content/60">
              Manage and track all your service bookings.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-base-300 bg-base-100 px-5 py-3">
          <p className="text-xs text-base-content/50">
            Total Bookings
          </p>

          <p className="text-2xl font-extrabold text-primary">
            {data.totalBookings}
          </p>
        </div>
      </div>

      <MyBookingsList bookings={data.bookings} />
    </div>
  );
}
