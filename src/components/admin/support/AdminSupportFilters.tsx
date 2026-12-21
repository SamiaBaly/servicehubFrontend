
"use client";

import { Search, Filter, RotateCcw } from "lucide-react";

export type SupportStatusFilter =
  | "ALL"
  | "OPEN"
  | "IN_PROGRESS"
  | "RESOLVED"
  | "CLOSED";

interface AdminSupportFiltersProps {
  searchTerm: string;
  statusFilter: SupportStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: SupportStatusFilter) => void;
  onClear: () => void;
}

export default function AdminSupportFilters({
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusChange,
  onClear,
}: AdminSupportFiltersProps) {
  const hasFilters = searchTerm !== "" || statusFilter !== "ALL";

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex-1">
          <label className="mb-2 block text-sm font-semibold">
            Search Support Requests
          </label>

          <label className="input input-bordered flex w-full items-center gap-2">
            <Search size={18} className="text-base-content/50" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by name, email or subject..."
              className="grow"
            />
          </label>
        </div>

        <div className="w-full lg:w-56">
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Filter size={16} />
            Filter by Status
          </label>

          <select
            value={statusFilter}
            onChange={(event) =>
              onStatusChange(event.target.value as SupportStatusFilter)
            }
            className="select select-bordered w-full"
          >
            <option value="ALL">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={!hasFilters}
          className="btn btn-outline gap-2"
        >
          <RotateCcw size={16} />
          Clear Filters
        </button>
      </div>
    </div>
  );
}
