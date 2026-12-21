
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";

import type { Booking } from "@/types/booking";
import BookingStatusBadge from "./BookingStatusBadge";

interface RecentBookingsProps {
  bookings: Booking[];
}

export default function RecentBookings({
  bookings,
}: RecentBookingsProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="mb-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-base-content/60">
            Your latest service booking activities.
          </p>
        </div>

        <Link
          href="/customer/bookings"
          className="btn btn-outline btn-primary btn-sm"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
        {bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-5">
              <CalendarDays size={35} className="text-primary" />
            </div>

            <h3 className="text-lg font-bold">
              No Bookings Yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-base-content/60">
              You have n0t booked any services yet. Explore our services
              and book your first appointment.
            </p>

            <Link href="/services" className="btn btn-primary mt-5">
              Explore Services
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="table">
                <thead className="bg-base-200 text-base-content">
                  <tr>
                    <th>Service</th>
                    <th>Provider</th>
                    <th>Date & Time</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking._id} className="hover">
                      <td>
                        <div className="font-semibold">
                          {booking.service?.name || "Service Unavailable"}
                        </div>
                        <div className="text-xs text-base-content/60">
                          {booking.service?.category || "—"}
                        </div>
                      </td>

                      <td>
                        {booking.provider?.name || "Provider Unavailable"}
                      </td>

                      <td>
                        <div className="flex items-center gap-2 text-sm">
                          <CalendarDays size={15} />
                          {formatDate(booking.bookingDate)}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-base-content/60">
                          <Clock size={14} />
                          {booking.timeSlot}
                        </div>
                      </td>

                      <td className="font-semibold">
                        ৳{booking.price.toLocaleString("en-BD")}
                      </td>

                      <td>
                        <BookingStatusBadge status={booking.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="space-y-3 p-4 md:hidden">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="rounded-xl border border-base-300 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold">
                        {booking.service?.name || "Service Unavailable"}
                      </h3>
                      <p className="mt-1 text-xs text-base-content/60">
                        {booking.provider?.name || "Provider Unavailable"}
                      </p>
                    </div>

                    <BookingStatusBadge status={booking.status} />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-base-content/60">
                      {formatDate(booking.bookingDate)}
                    </span>
                    <span className="font-bold">
                      ৳{booking.price.toLocaleString("en-BD")}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-base-content/60">
                    {booking.timeSlot}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
