
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Wrench } from "lucide-react";

const serviceOptions = [
  "Home Repair",
  "Cleaning",
  "Plumbing",
  "Electrical",
  "Painting",
  "AC Repair",
  "Other",
];

export default function SearchSection() {
  const router = useRouter();

  const [service, setService] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (service.trim()) {
      params.set("service", service.trim());
    }

    if (category) {
      params.set("category", category);
    }

    router.push(
      params.toString()
        ? `/services?${params.toString()}`
        : "/services"
    );
  };

  return (
    <section className="relative z-20 mx-auto -mt-12 max-w-6xl px-5">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-xl sm:p-7">

        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Find the Right{" "}
            <span className="text-primary">Service</span>
          </h2>

          <p className="mt-2 text-sm text-base-content/60">
            Search and discover trusted local professionals.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1fr_1fr_auto]"
        >
          {/* Service Search */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Search size={17} className="text-primary" />
              What service do you need?
            </label>

            <input
              type="text"
              placeholder="Search for a service..."
              className="input input-bordered w-full"
              value={service}
              onChange={(e) => setService(e.target.value)}
            />
          </div>

          {/* Category Select */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Wrench size={17} className="text-primary" />
              Select Category
            </label>

            <select
              className="select select-bordered w-full"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>

              {serviceOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="btn btn-primary w-full md:w-auto"
          >
            <Search size={19} />
            Search Services
          </button>
        </form>
      </div>
    </section>
  );
}
