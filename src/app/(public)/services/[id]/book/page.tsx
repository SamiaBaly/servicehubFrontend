
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, AlertCircle, CalendarDays } from "lucide-react";
import BookingForm from "@/components/booking/BookingForm";
import API_URL from "@/lib/api";
import type { Service } from "@/types/service";

interface ExistingBooking {
  _id: string;
  service: string | { _id: string };
  status: string;
}

function BookingPageContent() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkingBooking, setCheckingBooking] = useState(true);
  const [activeBooking, setActiveBooking] = useState<ExistingBooking | null>(
    null
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const serviceResponse = await fetch(`${API_URL}/services/${id}`);
        const serviceData = await serviceResponse.json();

        if (!serviceResponse.ok) {
          throw new Error(serviceData.message || "Service not found.");
        }

        setService(serviceData.service);

        const token =
          localStorage.getItem("servicehub_token") ||
          sessionStorage.getItem("servicehub_token");

        if (!token) {
          return;
        }

        try {
          const bookingResponse = await fetch(
            `${API_URL}/bookings/my-bookings`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (bookingResponse.ok) {
            const bookingData = await bookingResponse.json();

            const existingActiveBooking = (
              bookingData.bookings || []
            ).find((booking: ExistingBooking) => {
              const bookingServiceId =
                typeof booking.service === "string"
                  ? booking.service
                  : booking.service?._id;

              return (
                bookingServiceId === id &&
                ["PENDING", "CONFIRMED", "IN_PROGRESS"].includes(
                  booking.status
                )
              );
            });

            setActiveBooking(existingActiveBooking || null);
          }
        } catch (bookingError) {
          console.error("Check Existing Booking Error:", bookingError);
        }
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to load service."
        );
      } finally {
        setLoading(false);
        setCheckingBooking(false);
      }
    };

    if (id) {
      fetchPageData();
    }
  }, [id]);

  if (loading || checkingBooking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={35} />
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold">Service Not Found</h2>
        <p className="mt-2 text-base-content/60">
          {error || "The requested service could not be found."}
        </p>
        <Link href="/services" className="btn btn-primary mt-5">
          Browse Services
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-base-200/40 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => router.back()}
          className="btn btn-ghost btn-sm mb-6"
        >
          <ArrowLeft size={17} />
          Back to Service
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold">Complete Your Booking</h1>
          <p className="mt-2 text-base-content/60">
            Provide your preferred date and service location.
          </p>
        </div>

        {activeBooking ? (
          <div className="rounded-2xl border border-warning/30 bg-warning/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-1 shrink-0 text-warning"
                size={25}
              />

              <div>
                <h2 className="text-xl font-bold">
                  Active Booking Already Exists
                </h2>

                <p className="mt-2 text-base-content/70">
                  You already have an active booking for this service. You
                  cannot book the same service again until your existing
                  booking is completed or cancelled.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="badge badge-warning">
                    {activeBooking.status.replace("_", " ")}
                  </span>

                  <span className="text-sm text-base-content/60">
                    Booking ID: {activeBooking._id}
                  </span>
                </div>

                <Link
                  href="/customer/bookings"
                  className="btn btn-primary mt-5"
                >
                  <CalendarDays size={17} />
                  View My Bookings
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <BookingForm
            serviceId={service._id}
            serviceName={service.name}
          />
        )}
      </div>
    </section>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="animate-spin text-primary" size={35} />
        </div>
      }
    >
      <BookingPageContent />
    </Suspense>
  );
}
