
"use client";

import { useState } from "react";
import { Search, MapPin, Wrench } from "lucide-react";

const serviceOptions = [
  "Home Repair",
  "Cleaning",
  "Plumbing",
  "Electrical",
  "Painting",
  "AC Repair",
];

export default function SearchSection() {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (service) params.set("service", service);
    if (location) params.set("location", location);

    window.location.href = `/services?${params.toString()}`;
  };

  return (
    <section className="relative z-20 mx-auto -mt-12 max-w-6xl px-5">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-xl sm:p-7">

        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Find the Right <span className="text-primary">Service</span>
          </h2>
          <p className="mt-2 text-sm text-base-content/60">
            Search for trusted professionals near you.
          </p>
        </div>

        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1fr_1fr_auto]">

          {/* Service Select */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Wrench size={17} className="text-primary" />
              What service do you need?
            </label>

            <select
              className="select select-bordered w-full"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Location Input */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <MapPin size={17} className="text-primary" />
              Your Location
            </label>

            <input
              type="text"
              placeholder="Enter your city or area"
              className="input input-bordered w-full"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="btn btn-primary w-full md:w-auto"
          >
            <Search size={19} />
            Search Services
          </button>

        </div>
      </div>
    </section>
  );
}
