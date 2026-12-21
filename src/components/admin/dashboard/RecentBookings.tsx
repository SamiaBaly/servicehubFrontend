
"use client";

import Link from "next/link";
import { CalendarDays, ArrowRight, ClipboardList } from "lucide-react";

interface BookingUser {
  _id: string;
  name: string;
  email: string;
}

interface BookingService {
  _id: string;
  name: string;
  category: string;
  price: number;
}

interface RecentBooking {
  _id: string;
  customer: BookingUser | null;
  provider: BookingUser | null;
  service: BookingService | null;
  bookingDate: string;
  timeSlot: string;
  price: number;
  status: string;
  createdAt: string;
}

interface RecentBookingsProps {
  bookings: RecentBooking[];
}

const statusStyles: Record<string, string> = {
  PENDING: "badge-warning",
  CONFIRMED: "badge-info",
  IN_PROGRESS: "badge-secondary",
  COMPLETED: "badge-success",
  CANCELLED: "badge-error",
};

export default function RecentBookings({
  bookings,
}: RecentBookingsProps) {
  const formatDate = (date: string) => {
    if (!date || Number.isNaN(new Date(date).getTime())) {
      return "N/A";
    }

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 p-5">
        <div>
          <h2 className="text-lg font-bold text-base-content">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-base-content/60">
            Latest booking activities on ServiceHub
          </p>
        </div>

        <Link
          href="/admin/bookings"
          className="btn btn-primary btn-sm"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-base-200">
            <ClipboardList
              size={30}
              className="text-base-content/40"
            />
          </div>

          <h3 className="font-semibold text-base-content">
            No Bookings Yet
          </h3>

          <p className="mt-1 text-sm text-base-content/60">
            Booking activities will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="text-base-content/60">
                <th>Customer</th>
                <th>Service</th>
                <th>Provider</th>
                <th>Booking Date</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    <div className="font-semibold text-base-content">
                      {booking.customer?.name || "Unknown"}
                    </div>
                    <div className="text-xs text-base-content/60">
                      {booking.customer?.email || "N/A"}
                    </div>
                  </td>

                  <td>
                    <div className="font-medium text-base-content">
                      {booking.service?.name || "Service unavailable"}
                    </div>
                    <div className="text-xs text-base-content/60">
                      {booking.service?.category || "N/A"}
                    </div>
                  </td>

                  <td className="text-sm text-base-content">
                    {booking.provider?.name || "Unknown"}
                  </td>

                  <td>
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarDays
                        size={15}
                        className="text-base-content/50"
                      />
                      {formatDate(booking.bookingDate)}
                    </div>
                    <div className="mt-1 text-xs text-base-content/60">
                      {booking.timeSlot || "N/A"}
                    </div>
                  </td>

                  <td className="font-semibold text-base-content">
                    ৳{booking.price?.toLocaleString("en-BD") ?? 0}
                  </td>

                  <td>
                    <span
                      className={`badge ${statusStyles[booking.status] || "badge-ghost"
                        }`}
                    >
                      {booking.status?.replace("_", " ") || "UNKNOWN"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
