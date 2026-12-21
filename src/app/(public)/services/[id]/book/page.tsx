
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import BookingForm from "@/components/booking/BookingForm";
import API_URL from "@/lib/api";
import type { Service } from "@/types/service";

function BookingPageContent() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await fetch(`${API_URL}/services/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Service not found.");
        }

        setService(data.service);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to load service."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchService();
    }
  }, [id]);

  if (loading) {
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

        <BookingForm
          serviceId={service._id}
          serviceName={service.name}
        />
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
