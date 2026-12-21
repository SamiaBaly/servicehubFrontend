
"use client";

import { Search, RotateCcw } from "lucide-react";

interface AdminServiceFiltersProps {
  search: string;
  category: string;
  status: string;
  availability: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onAvailabilityChange: (value: string) => void;
  onReset: () => void;
}

const categories = [
  "Home Repair",
  "Cleaning",
  "Plumbing",
  "Electrical",
  "Painting",
  "AC Repair",
  "Other",
];

export default function AdminServiceFilters({
  search,
  category,
  status,
  availability,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
  onAvailabilityChange,
  onReset,
}: AdminServiceFiltersProps) {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <label className="input input-bordered flex items-center gap-2 xl:col-span-2">
            <Search
              size={18}
              className="text-base-content/50"
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search service or provider..."
              className="grow"
            />
          </label>

          <select
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value)
            }
            className="select select-bordered w-full"
          >
            <option value="ALL">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
            className="select select-bordered w-full"
          >
            <option value="ALL">All Approval Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <select
            value={availability}
            onChange={(event) =>
              onAvailabilityChange(event.target.value)
            }
            className="select select-bordered w-full"
          >
            <option value="ALL">All Availability</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="btn btn-outline btn-sm"
          >
            <RotateCcw size={15} />
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}
