
"use client";

import {
  CalendarDays,
  Clock,
  MapPin,
  Mail,
  Phone,
  UserRound,
  Wrench,
  X,
} from "lucide-react";

import { AdminBooking } from "./AdminBookingTable";

interface AdminBookingDetailsModalProps {
  booking: AdminBooking | null;
  onClose: () => void;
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
    month: "long",
    day: "numeric",
  });
};

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) => (
  <div>
    <p className="text-xs font-medium uppercase tracking-wide text-base-content/50">
      {label}
    </p>
    <p className="mt-1 break-words text-sm font-semibold">
      {value || "N/A"}
    </p>
  </div>
);

const AdminBookingDetailsModal = ({
  booking,
  onClose,
  onUpdateStatus,
}: AdminBookingDetailsModalProps) => {
  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-base-100 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-base-300 bg-base-100 px-5 py-4">
          <div>
            <h2 className="text-xl font-bold">Booking Details</h2>
            <p className="mt-1 text-xs text-base-content/50">
              Booking ID: {booking._id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-circle btn-ghost"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 p-5">
          <section className="rounded-xl border border-base-300 p-4">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-bold">Booking Information</h3>

              <span
                className={`badge border-0 font-semibold ${statusStyles[booking.status] ||
                  "bg-base-300 text-base-content"
                  }`}
              >
                {booking.status?.replace("_", " ") || "UNKNOWN"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Wrench className="mt-1 text-primary" size={18} />
                <InfoItem
                  label="Service"
                  value={
                    booking.service?.title ||
                    booking.service?.name ||
                    "Unknown Service"
                  }
                />
              </div>

              <div className="flex items-start gap-3">
                <CalendarDays className="mt-1 text-primary" size={18} />
                <InfoItem
                  label="Booking Date"
                  value={formatDate(booking.bookingDate)}
                />
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 text-primary" size={18} />
                <InfoItem label="Time Slot" value={booking.timeSlot} />
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 text-primary" size={18} />
                <InfoItem
                  label="Service Address"
                  value={booking.address}
                />
              </div>

              <InfoItem
                label="Booking Amount"
                value={`৳${Number(booking.price || 0).toLocaleString("en-BD")}`}
              />

              <InfoItem
                label="Created At"
                value={
                  booking.createdAt
                    ? formatDate(booking.createdAt)
                    : "N/A"
                }
              />
            </div>

            {booking.note && (
              <div className="mt-4 border-t border-base-300 pt-4">
                <InfoItem
                  label="Customer Note"
                  value={booking.note}
                />
              </div>
            )}
          </section>

          <section className="rounded-xl border border-base-300 p-4">
            <div className="mb-4 flex items-center gap-2">
              <UserRound className="text-primary" size={19} />
              <h3 className="font-bold">Customer Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoItem
                label="Name"
                value={booking.customer?.name}
              />

              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-1 text-base-content/50" />
                <InfoItem
                  label="Email"
                  value={booking.customer?.email}
                />
              </div>

              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1 text-base-content/50" />
                <InfoItem
                  label="Phone"
                  value={booking.customer?.phone}
                />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-base-300 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Wrench className="text-primary" size={19} />
              <h3 className="font-bold">Provider Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoItem
                label="Name"
                value={booking.provider?.name}
              />

              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-1 text-base-content/50" />
                <InfoItem
                  label="Email"
                  value={booking.provider?.email}
                />
              </div>

              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1 text-base-content/50" />
                <InfoItem
                  label="Phone"
                  value={booking.provider?.phone}
                />
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-base-300 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-outline"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => onUpdateStatus(booking)}
            className="btn btn-primary"
          >
            Update Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminBookingDetailsModal;
