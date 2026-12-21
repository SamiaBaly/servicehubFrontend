
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
} from "lucide-react";

import API_URL from "@/lib/api";
import ServiceDetails from "@/components/services/ServiceDetails";

import type {
  Service,
  ServiceDetailsResponse,
} from "@/types/service";

function ServiceDetailsContent() {
  const params = useParams();
  const id = params.id as string;

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchService = async () => {
      try {
        const response = await fetch(`${API_URL}/services/${id}`, {
          signal: controller.signal,
          cache: "no-store",
        });

        const result: ServiceDetailsResponse = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load service.");
        }

        setService(result.service);
        setError("");
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchService();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={40}
            className="mx-auto animate-spin text-primary"
          />
          <p className="mt-3 text-sm text-base-content/60">
            Loading service details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
          <AlertCircle
            size={42}
            className="mx-auto text-error"
          />

          <h1 className="mt-4 text-xl font-bold">
            Service Not Available
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            {error || "The requested service could not be found."}
          </p>

          <Link href="/services" className="btn btn-primary mt-6">
            <ArrowLeft size={17} />
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return <ServiceDetails service={service} />;
}

export default function ServiceDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2
            size={40}
            className="animate-spin text-primary"
          />
        </div>
      }
    >
      <ServiceDetailsContent />
    </Suspense>
  );
}
