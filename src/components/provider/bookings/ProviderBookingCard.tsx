
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  Mail,
  Phone,
  Wrench,
  RefreshCw,
} from "lucide-react";

export interface ProviderBooking {
  _id: string;
  customer: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    profileImage?: string;
  };
  service: {
    _id: string;
    name: string;
    category: string;
    price: number;
    duration: string;
    image?: string;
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
  createdAt: string;
}

interface ProviderBookingCardProps {
  booking: ProviderBooking;
  onStatusUpdate: (
    bookingId: string,
    status: ProviderBooking["status"]
  ) => Promise<void>;
  updating: boolean;
}

const statusStyles: Record<string, string> = {
  PENDING: "badge-warning",
  CONFIRMED: "badge-info",
  IN_PROGRESS: "badge-primary",
  COMPLETED: "badge-success",
  CANCELLED: "badge-error",
};

export default function ProviderBookingCard({
  booking,
  onStatusUpdate,
  updating,
}: ProviderBookingCardProps) {
  const [selectedStatus, setSelectedStatus] = useState<
    ProviderBooking["status"]
  >(booking.status);

  const isFinal =
    booking.status === "COMPLETED" ||
    booking.status === "CANCELLED";

  const formattedDate = new Date(booking.bookingDate).toLocaleDateString(
    "en-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const handleUpdate = async () => {
    if (selectedStatus === booking.status) return;

    await onStatusUpdate(booking._id, selectedStatus);
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-base-content/50">
              Booking ID
            </p>
            <p className="mt-1 break-all text-sm font-semibold">
              #{booking._id.slice(-8).toUpperCase()}
            </p>
          </div>

          <span
            className={`badge ${statusStyles[booking.status] || "badge-ghost"
              } badge-outline font-semibold`}
          >
            {booking.status.replace("_", " ")}
          </span>
        </div>

        <div className="divider my-0" />

        <div>
          <h3 className="text-lg font-bold">
            {booking.service?.name || "Service unavailable"}
          </h3>
          <p className="mt-1 text-sm text-base-content/60">
            {booking.service?.category || "General Service"}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2 text-sm">
            <User size={17} className="text-primary" />
            <span>{booking.customer?.name || "Unknown Customer"}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Mail size={17} className="text-primary" />
            <span className="break-all">
              {booking.customer?.email || "No email"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Phone size={17} className="text-primary" />
            <span>{booking.customer?.phone || "No phone number"}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <CalendarDays size={17} className="text-primary" />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Clock size={17} className="text-primary" />
            <span>{booking.timeSlot}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Wrench size={17} className="text-primary" />
            <span>{booking.service?.duration || "N/A"}</span>
          </div>

          <div className="flex items-start gap-2 text-sm sm:col-span-2">
            <MapPin size={17} className="shrink-0 text-primary" />
            <span>{booking.address}</span>
          </div>
        </div>

        {booking.note && (
          <div className="rounded-lg bg-base-200 p-3">
            <p className="text-xs font-semibold text-base-content/60">
              Customer Note
            </p>
            <p className="mt-1 text-sm">{booking.note}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base-300 pt-4">
          <div>
            <p className="text-xs text-base-content/50">Booking Amount</p>
            <p className="text-xl font-bold text-primary">
              ৳{booking.price.toLocaleString("en-BD")}
            </p>
          </div>

          {!isFinal && (
            <div className="flex flex-wrap items-center gap-2">
              <select
                className="select select-bordered select-sm"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(
                    e.target.value as ProviderBooking["status"]
                  )
                }
                disabled={updating}
              >
                {booking.status === "PENDING" && (
                  <option value="PENDING">Pending</option>
                )}
                <option value="CONFIRMED">Confirmed</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>

              <button
                type="button"
                onClick={handleUpdate}
                disabled={
                  updating || selectedStatus === booking.status
                }
                className="btn btn-primary btn-sm"
              >
                {updating ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  <RefreshCw size={14} />
                )}
                Update
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
