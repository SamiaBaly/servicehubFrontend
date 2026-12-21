
"use client";

import { ClipboardList } from "lucide-react";
import ProviderBookingCard, {
  ProviderBooking,
} from "./ProviderBookingCard";

interface ProviderBookingsListProps {
  bookings: ProviderBooking[];
  onStatusUpdate: (
    bookingId: string,
    status: ProviderBooking["status"]
  ) => Promise<void>;
  updatingBookingId: string | null;
}

export default function ProviderBookingsList({
  bookings,
  onStatusUpdate,
  updatingBookingId,
}: ProviderBookingsListProps) {
  if (bookings.length === 0) {
    return (
      <div className="card border border-base-300 bg-base-100">
        <div className="card-body items-center justify-center py-16 text-center">
          <div className="mb-3 flex size-16 items-center justify-center rounded-full bg-base-200">
            <ClipboardList size={30} className="text-base-content/50" />
          </div>

          <h3 className="text-lg font-bold">No Bookings Found</h3>

          <p className="max-w-sm text-sm text-base-content/60">
            You haven&apos;t received any service bookings yet. New customer
            bookings will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {bookings.map((booking) => (
        <ProviderBookingCard
          key={booking._id}
          booking={booking}
          onStatusUpdate={onStatusUpdate}
          updating={updatingBookingId === booking._id}
        />
      ))}
    </div>
  );
}
