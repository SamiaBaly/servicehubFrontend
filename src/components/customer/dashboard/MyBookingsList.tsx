
"use client";

import Link from "next/link";
import { CalendarDays, Clock, MapPin, UserRound, Wrench } from "lucide-react";
import type { Booking } from "@/types/booking";
import BookingStatusBadge from "./BookingStatusBadge";

interface MyBookingsListProps {
  bookings: Booking[];
}

export default function MyBookingsList({
  bookings,
}: MyBookingsListProps) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 px-6 py-16 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CalendarDays size={30} />
        </div>

        <h3 className="mt-5 text-xl font-bold">No Bookings Yet</h3>

        <p className="mx-auto mt-2 max-w-md text-sm text-base-content/60">
          You have not booked any services yet. Explore our services and book
          a professional to get started.
        </p>

        <Link href="/services" className="btn btn-primary mt-6">
          <Wrench size={18} />
          Explore Services
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div
          key={booking._id}
          className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm transition hover:shadow-md"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="text-lg font-bold">
                {booking.service?.name || "Service Unavailable"}
              </h3>

              <p className="mt-1 text-sm text-base-content/60">
                {booking.service?.category || "Service"}
              </p>
            </div>

            <BookingStatusBadge status={booking.status} />
          </div>

          <div className="mt-5 grid gap-4 border-t border-base-300 pt-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <CalendarDays size={19} className="mt-0.5 text-primary" />
              <div>
                <p className="text-xs text-base-content/50">Booking Date</p>
                <p className="text-sm font-semibold">
                  {new Date(booking.bookingDate).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={19} className="mt-0.5 text-primary" />
              <div>
                <p className="text-xs text-base-content/50">Time Slot</p>
                <p className="text-sm font-semibold">
                  {booking.timeSlot}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <UserRound size={19} className="mt-0.5 text-primary" />
              <div>
                <p className="text-xs text-base-content/50">Service Provider</p>
                <p className="text-sm font-semibold">
                  {booking.provider?.name || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:col-span-2 lg:col-span-2">
              <MapPin size={19} className="mt-0.5 text-primary" />
              <div>
                <p className="text-xs text-base-content/50">Service Address</p>
                <p className="text-sm font-semibold">{booking.address}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-base-content/50">Total Price</p>
              <p className="text-lg font-extrabold text-primary">
                ৳{booking.price.toLocaleString("en-BD")}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
