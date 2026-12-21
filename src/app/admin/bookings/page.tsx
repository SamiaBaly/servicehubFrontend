
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminBookingTable, {
  AdminBooking,
} from "@/components/admin/bookings/AdminBookingTable";
import AdminBookingDetailsModal from "@/components/admin/bookings/AdminBookingDetailsModal";
import AdminBookingFilters from "@/components/admin/bookings/AdminBookingFilters";

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedBooking, setSelectedBooking] =
    useState<AdminBooking | null>(null);
  const [updatingBooking, setUpdatingBooking] =
    useState<AdminBooking | null>(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [updating, setUpdating] = useState(false);

  const getToken = () => {
    if (typeof window === "undefined") return null;

    return (
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token")
    );
  };

  const fetchBookings = useCallback(async () => {
    try {
      const token = getToken();

      if (!token) {
        toast.error("Please login as an admin.");
        setBookings([]);
        return;
      }

      const response = await fetch(`${API_URL}/admin/bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch bookings.");
      }

      setBookings(data.bookings || []);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadBookings = async () => {
      await fetchBookings();
    };

    loadBookings();
  }, [fetchBookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const serviceName =
        booking.service?.title || booking.service?.name || "";

      const searchableText = [
        booking._id,
        serviceName,
        booking.customer?.name,
        booking.customer?.email,
        booking.provider?.name,
        booking.provider?.email,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        searchTerm.toLowerCase().trim()
      );

      const matchesStatus =
        statusFilter === "ALL" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      pending: bookings.filter((item) => item.status === "PENDING").length,
      confirmed: bookings.filter((item) => item.status === "CONFIRMED").length,
      completed: bookings.filter((item) => item.status === "COMPLETED").length,
      cancelled: bookings.filter((item) => item.status === "CANCELLED").length,
    };
  }, [bookings]);

  const handleUpdateStatus = (booking: AdminBooking) => {
    setSelectedBooking(null);
    setUpdatingBooking(booking);
    setSelectedStatus(booking.status);
  };

  const submitStatusUpdate = async () => {
    if (!updatingBooking || !selectedStatus) return;

    try {
      setUpdating(true);

      const token = getToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(
        `${API_URL}/admin/bookings/${updatingBooking._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: selectedStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update booking status.");
      }

      toast.success(data.message || "Booking status updated successfully.");

      setUpdatingBooking(null);
      setSelectedBooking(null);

      await fetchBookings();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";

      toast.error(message);
    } finally {
      setUpdating(false);
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("ALL");
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Booking Management
          </h1>
          <p className="mt-1 text-sm text-base-content/60">
            Monitor customer bookings and manage their status.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchBookings}
          disabled={loading}
          className="btn btn-outline btn-primary"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-base-content/60">Total Bookings</p>
            <CalendarDays className="text-primary" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold">{stats.total}</h2>
        </div>

        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-base-content/60">Pending</p>
            <Clock className="text-warning" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold">{stats.pending}</h2>
        </div>

        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-base-content/60">Confirmed</p>
            <CheckCircle2 className="text-info" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold">{stats.confirmed}</h2>
        </div>

        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-base-content/60">Completed</p>
            <CheckCircle2 className="text-success" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold">{stats.completed}</h2>
        </div>

        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-base-content/60">Cancelled</p>
            <XCircle className="text-error" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold">{stats.cancelled}</h2>
        </div>
      </div>

      <AdminBookingFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onReset={resetFilters}
      />

      {loading ? (
        <div className="flex min-h-64 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <AdminBookingTable
          bookings={filteredBookings}
          onView={setSelectedBooking}
          onUpdateStatus={handleUpdateStatus}
        />
      )}

      <AdminBookingDetailsModal
        booking={selectedBooking}
        onClose={() => setSelectedBooking(null)}
        onUpdateStatus={handleUpdateStatus}
      />

      {updatingBooking && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={() => !updating && setUpdatingBooking(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="text-xl font-bold">Update Booking Status</h2>

            <p className="mt-2 text-sm text-base-content/60">
              Update the status for{" "}
              <span className="font-semibold text-base-content">
                {updatingBooking.service?.title ||
                  updatingBooking.service?.name ||
                  "this booking"}
              </span>
              .
            </p>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium">
                Booking Status
              </label>

              <select
                className="select select-bordered w-full"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                disabled={updating}
              >
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setUpdatingBooking(null)}
                disabled={updating}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={submitStatusUpdate}
                disabled={updating || selectedStatus === updatingBooking.status}
              >
                {updating ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Updating...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookingsPage;
