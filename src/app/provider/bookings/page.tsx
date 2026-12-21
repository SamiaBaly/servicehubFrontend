
"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, CalendarDays, ClipboardList } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import API_URL from "@/lib/api";
import ProviderBookingsList from "@/components/provider/bookings/ProviderBookingsList";
import {
  ProviderBooking,
} from "@/components/provider/bookings/ProviderBookingCard";

interface BookingsResponse {
  success: boolean;
  message: string;
  totalBookings: number;
  bookings: ProviderBooking[];
}

export default function ProviderBookingsPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState<ProviderBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(
    null
  );

  const fetchBookings = useCallback(async (isRefresh = false) => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const response = await fetch(`${API_URL}/provider/bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data: BookingsResponse = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("servicehub_token");
        sessionStorage.removeItem("servicehub_token");
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");

        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load bookings.");
      }

      setBookings(data.bookings || []);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";

      setError(message);

      if (isRefresh) {
        toast.error(message);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        await fetchBookings();
      } catch (error) {
        console.error("Load Provider Bookings Error:", error);
      }
    };

    loadBookings();
  }, [fetchBookings]);

  const handleStatusUpdate = async (
    bookingId: string,
    status: ProviderBooking["status"]
  ) => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setUpdatingBookingId(bookingId);

    try {
      const response = await fetch(
        `${API_URL}/provider/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("servicehub_token");
        sessionStorage.removeItem("servicehub_token");
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");

        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update booking status.");
      }

      toast.success(data.message || "Booking status updated successfully.");

      await fetchBookings(true);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingBookingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays size={25} className="text-primary" />
            <h1 className="text-2xl font-bold sm:text-3xl">
              My Bookings
            </h1>
          </div>

          <p className="mt-2 text-sm text-base-content/60">
            Manage customer bookings and update their booking status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchBookings(true)}
          disabled={refreshing}
          className="btn btn-outline btn-primary"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-primary">
            <ClipboardList size={28} />
          </div>
          <div className="stat-title">Total Bookings</div>
          <div className="stat-value text-primary">
            {bookings.length}
          </div>
          <div className="stat-desc">All received bookings</div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-title">Pending Bookings</div>
          <div className="stat-value text-warning">
            {bookings.filter((booking) => booking.status === "PENDING").length}
          </div>
          <div className="stat-desc">Waiting for your response</div>
        </div>
      </div>

      {error ? (
        <div className="alert alert-error">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => void fetchBookings()}
          >
            Try Again
          </button>
        </div>
      ) : (
        <ProviderBookingsList
          bookings={bookings}
          onStatusUpdate={handleStatusUpdate}
          updatingBookingId={updatingBookingId}
        />
      )}
    </div>
  );
}
