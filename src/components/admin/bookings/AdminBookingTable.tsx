
"use client";

import {
  CalendarDays,
  Clock,
  Eye,
  RefreshCw,
  UserRound,
  Wrench,
} from "lucide-react";

export interface AdminBooking {
  _id: string;
  customer?: {
    _id?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
  provider?: {
    _id?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
  service?: {
    _id?: string;
    title?: string;
    name?: string;
    category?: string;
    price?: number;
  };
  bookingDate: string;
  timeSlot: string;
  address: string;
  note?: string;
  price: number;
  status:
  | "PENDING"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";
  createdAt?: string;
}

interface AdminBookingTableProps {
  bookings: AdminBooking[];
  onView: (booking: AdminBooking) => void;
  onUpdateStatus: (booking: AdminBooking) => void;
}

const statusStyles: Record<string, string> = {
  PENDING: "bg-warning/15 text-warning",
  CONFIRMED: "bg-info/15 text-info",
  IN_PROGRESS: "bg-primary/15 text-primary",
  COMPLETED: "bg-success/15 text-success",
  CANCELLED: "bg-error/15 text-error",
};

const formatDate = (date: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const AdminBookingTable = ({
  bookings,
  onView,
  onUpdateStatus,
}: AdminBookingTableProps) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
      <div className="flex items-center justify-between border-b border-base-300 px-5 py-4">
        <div>
          <h2 className="text-lg font-bold">All Bookings</h2>
          <p className="mt-1 text-sm text-base-content/60">
            Manage and monitor customer bookings.
          </p>
        </div>

        <span className="badge badge-primary badge-outline">
          {bookings.length} Bookings
        </span>
      </div>

      {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <CalendarDays className="mb-3 h-12 w-12 text-base-content/30" />
          <h3 className="text-lg font-semibold">No bookings found</h3>
          <p className="mt-1 text-sm text-base-content/60">
            No bookings match your current filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="bg-base-200/60 text-base-content/70">
                <th>Booking / Service</th>
                <th>Customer</th>
                <th>Provider</th>
                <th>Date & Time</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-base-200/40">
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Wrench size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="max-w-44 truncate font-semibold">
                          {booking.service?.title ||
                            booking.service?.name ||
                            "Unknown Service"}
                        </p>
                        <p className="text-xs text-base-content/50">
                          ID: {booking._id.slice(-8).toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="flex items-center gap-2">
                      <UserRound
                        size={16}
                        className="shrink-0 text-base-content/50"
                      />
                      <div>
                        <p className="font-medium">
                          {booking.customer?.name || "N/A"}
                        </p>
                        <p className="max-w-36 truncate text-xs text-base-content/50">
                          {booking.customer?.email || ""}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <p className="font-medium">
                      {booking.provider?.name || "N/A"}
                    </p>
                    <p className="max-w-36 truncate text-xs text-base-content/50">
                      {booking.provider?.email || ""}
                    </p>
                  </td>

                  <td>
                    <p className="flex items-center gap-1.5 whitespace-nowrap text-sm">
                      <CalendarDays size={14} className="text-base-content/50" />
                      {formatDate(booking.bookingDate)}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-base-content/50">
                      <Clock size={13} />
                      {booking.timeSlot || "N/A"}
                    </p>
                  </td>

                  <td className="font-semibold whitespace-nowrap">
                    ৳{Number(booking.price || 0).toLocaleString("en-BD")}
                  </td>

                  <td>
                    <span
                      className={`badge border-0 font-semibold ${statusStyles[booking.status] ||
                        "bg-base-300 text-base-content"
                        }`}
                    >
                      {booking.status?.replace("_", " ") || "UNKNOWN"}
                    </span>
                  </td>

                  <td>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onView(booking)}
                        className="btn btn-sm btn-ghost btn-square text-info"
                        title="View booking details"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onUpdateStatus(booking)}
                        className="btn btn-sm btn-ghost btn-square text-primary"
                        title="Update booking status"
                      >
                        <RefreshCw size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookingTable;
