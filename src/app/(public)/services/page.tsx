
"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  Loader2,
  AlertCircle,
  RefreshCw,
  Wrench,
} from "lucide-react";

import API_URL from "@/lib/api";
import type { Service, ServicesResponse } from "@/types/service";
import ServiceCard from "@/components/services/ServiceCard";

const categories = [
  "All",
  "Home Repair",
  "Cleaning",
  "Plumbing",
  "Electrical",
  "Painting",
  "AC Repair",
  "Other",
];

function ServicesContent() {
  const searchParams = useSearchParams();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchInput, setSearchInput] = useState(
    searchParams.get("service") || ""
  );

  const [category, setCategory] = useState(
    categories.includes(searchParams.get("category") || "")
      ? searchParams.get("category") || "All"
      : "All"
  );

  const [sort, setSort] = useState("newest");

  const fetchServices = useCallback(async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/services`, {
        cache: "no-store",
      });

      const result: ServicesResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load services.");
      }

      setServices(result.services || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadServices = async () => {
      try {
        const response = await fetch(`${API_URL}/services`, {
          cache: "no-store",
        });

        const result: ServicesResponse = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load services.");
        }

        if (!cancelled) {
          setServices(result.services || []);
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

    loadServices();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredServices = services
    .filter((service) => {
      const searchTerm = searchInput.toLowerCase().trim();

      const matchesSearch =
        service.name.toLowerCase().includes(searchTerm) ||
        service.description.toLowerCase().includes(searchTerm) ||
        service.category.toLowerCase().includes(searchTerm) ||
        (service.provider?.name || "")
          .toLowerCase()
          .includes(searchTerm);

      const matchesCategory =
        category === "All" || service.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.averageRating - a.averageRating;

      return (
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
      );
    });

  const handleClearFilters = () => {
    setSearchInput("");
    setCategory("All");
    setSort("newest");
  };

  const handleRetry = () => {
    setLoading(true);
    fetchServices();
  };

  return (
    <div className="min-h-screen bg-base-200/30">

      {/* Hero Header */}
      <section className="bg-primary py-16 text-primary-content">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">

            <div className="mb-4 flex justify-center">
              <div className="rounded-2xl bg-white/15 p-4">
                <Wrench size={35} />
              </div>
            </div>

            <h1 className="text-3xl font-extrabold sm:text-5xl">
              Explore Our Services
            </h1>

            <p className="mt-4 text-sm text-primary-content/80 sm:text-base">
              Find trusted professionals for all your home service needs.
            </p>

          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Search and Filters */}
        <div className="mb-8 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">

          <div className="grid gap-4 md:grid-cols-3">

            <label className="input input-bordered flex items-center gap-2">
              <Search size={19} className="text-base-content/50" />

              <input
                type="text"
                placeholder="Search services..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="grow"
              />
            </label>

            <label className="select select-bordered flex w-full items-center gap-2">
              <SlidersHorizontal size={17} />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="grow"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All Categories" : item}
                  </option>
                ))}
              </select>
            </label>

            <select
              className="select select-bordered w-full"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

          </div>
        </div>

        {/* Result Heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Available Services
            </h2>

            <p className="mt-1 text-sm text-base-content/60">
              {filteredServices.length} services found
            </p>
          </div>

          {(searchInput || category !== "All" || sort !== "newest") && (
            <button
              onClick={handleClearFilters}
              className="btn btn-outline btn-sm"
            >
              Clear Filters
            </button>
          )}

        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 items-center justify-center">
            <div className="text-center">

              <Loader2
                size={40}
                className="mx-auto animate-spin text-primary"
              />

              <p className="mt-3 text-sm text-base-content/60">
                Loading services...
              </p>

            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-error/20 bg-base-100 px-5 py-12 text-center">

            <AlertCircle
              size={40}
              className="mx-auto text-error"
            />

            <h3 className="mt-4 text-lg font-bold">
              Unable to Load Services
            </h3>

            <p className="mt-2 text-sm text-base-content/60">
              {error}
            </p>

            <button
              onClick={handleRetry}
              className="btn btn-primary mt-5"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

          </div>
        )}

        {/* Service Cards */}
        {!loading && !error && filteredServices.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredServices.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
              />
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredServices.length === 0 && (
          <div className="rounded-2xl border border-base-300 bg-base-100 px-5 py-16 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Search size={30} />
            </div>

            <h3 className="mt-5 text-xl font-bold">
              No Services Found
            </h3>

            <p className="mt-2 text-sm text-base-content/60">
              Try changing your search or category filter.
            </p>

            <button
              onClick={handleClearFilters}
              className="btn btn-outline btn-primary mt-5"
            >
              Clear Filters
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2
            size={40}
            className="animate-spin text-primary"
          />
        </div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
