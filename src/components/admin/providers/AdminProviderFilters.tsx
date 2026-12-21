
"use client";

import { Search, RotateCcw } from "lucide-react";

interface AdminProviderFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

export default function AdminProviderFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onReset,
}: AdminProviderFiltersProps) {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_220px_auto]">
          <label className="input input-bordered flex items-center gap-2">
            <Search size={18} className="text-base-content/50" />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search provider by name or email..."
              className="grow"
            />
          </label>

          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
            className="select select-bordered w-full"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <button
            type="button"
            onClick={onReset}
            className="btn btn-outline"
          >
            <RotateCcw size={16} />
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}
