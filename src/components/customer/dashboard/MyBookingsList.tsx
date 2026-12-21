
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  MapPin,
  UserRound,
  Wrench,
  Star,
  CheckCircle2,
} from "lucide-react";
import { toast } from "react-toastify";
import type { Booking } from "@/types/booking";
import API_URL from "@/lib/api";
import BookingStatusBadge from "./BookingStatusBadge";
import ReviewFormModal from "@/components/customer/reviews/ReviewFormModal";

interface MyBookingsListProps {
  bookings: Booking[];
}

interface Review {
  booking?: string | { _id: string };
}

export default function MyBookingsList({
  bookings,
}: MyBookingsListProps) {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [reviewedBookingIds, setReviewedBookingIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchMyReviews = async () => {
      const token =
        localStorage.getItem("servicehub_token") ||
        sessionStorage.getItem("servicehub_token");

      if (!token) return;

      try {
        const response = await fetch(`${API_URL}/reviews/my-reviews`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load reviews.");
        }

        const bookingIds = (result.reviews as Review[])
          .map((review) =>
            typeof review.booking === "string"
              ? review.booking
              : review.booking?._id
          )
          .filter((id): id is string => Boolean(id));

        setReviewedBookingIds(bookingIds);
      } catch (error) {
        console.error("Fetch Reviews Error:", error);
        toast.error("Unable to load your review history.");
      }
    };

    fetchMyReviews();
  }, []);

  const handleReviewSuccess = (bookingId: string) => {
    setReviewedBookingIds((previous) =>
      previous.includes(bookingId) ? previous : [...previous, bookingId]
    );
  };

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
    <>
      <div className="space-y-4">
        {bookings.map((booking) => {
          const isReviewed = reviewedBookingIds.includes(booking._id);

          return (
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
                      {new Date(booking.bookingDate).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={19} className="mt-0.5 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/50">Time Slot</p>
                    <p className="text-sm font-semibold">{booking.timeSlot}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <UserRound size={19} className="mt-0.5 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/50">
                      Service Provider
                    </p>
                    <p className="text-sm font-semibold">
                      {booking.provider?.name || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:col-span-2 lg:col-span-2">
                  <MapPin size={19} className="mt-0.5 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/50">
                      Service Address
                    </p>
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

              {booking.status === "COMPLETED" && (
                <div className="mt-5 flex justify-end border-t border-base-300 pt-4">
                  {isReviewed ? (
                    <span className="inline-flex items-center gap-2 rounded-lg bg-success/10 px-4 py-2 text-sm font-semibold text-success">
                      <CheckCircle2 size={18} />
                      Review Submitted
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedBooking(booking)}
                      className="btn btn-primary btn-sm"
                    >
                      <Star size={17} />
                      Write Review
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {selectedBooking && (
        <ReviewFormModal
          bookingId={selectedBooking._id}
          serviceName={selectedBooking.service?.name || "Service"}
          onClose={() => setSelectedBooking(null)}
          onSuccess={() => handleReviewSuccess(selectedBooking._id)}
        />
      )}
    </>
  );
}
