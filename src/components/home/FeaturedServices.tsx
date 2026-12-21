
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";

import API_URL from "@/lib/api";
import type { Service, ServicesResponse } from "@/types/service";
import ServiceCard from "@/components/services/ServiceCard";

export default function FeaturedServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchFeaturedServices = async () => {
      try {
        const response = await fetch(`${API_URL}/services`, {
          cache: "no-store",
        });

        const result: ServicesResponse = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load featured services."
          );
        }

        if (!cancelled) {
          const featured = [...result.services]
            .sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            )
            .slice(0, 6);

          setServices(featured);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedServices();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-base-200/30 px-5 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
              <Sparkles size={17} />
              Featured Services
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Popular Services for You
            </h2>

            <p className="mt-4 max-w-2xl text-base-content/60">
              Discover quality services from trusted professionals
              and book the help you need.
            </p>
          </div>

          <Link
            href="/services"
            className="btn btn-outline btn-primary"
          >
            Explore All Services
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-60 items-center justify-center">
            <Loader2
              size={38}
              className="animate-spin text-primary"
            />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-error/20 bg-base-100 p-10 text-center">
            <p className="font-semibold text-error">
              {error}
            </p>
            <Link
              href="/services"
              className="btn btn-primary btn-sm mt-4"
            >
              Browse Services
            </Link>
          </div>
        )}

        {/* Service Cards */}
        {!loading && !error && services.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && services.length === 0 && (
          <div className="rounded-2xl border border-base-300 bg-base-100 px-5 py-12 text-center">
            <Sparkles
              size={35}
              className="mx-auto text-primary"
            />

            <h3 className="mt-4 text-lg font-bold">
              No Featured Services Yet
            </h3>

            <p className="mt-2 text-sm text-base-content/60">
              New services will appear here once they become available.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
