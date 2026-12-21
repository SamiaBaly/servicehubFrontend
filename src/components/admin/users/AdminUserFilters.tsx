
"use client";

import { Search, FilterX } from "lucide-react";

interface AdminUserFiltersProps {
  search: string;
  role: string;
  status: string;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

export default function AdminUserFilters({
  search,
  role,
  status,
  onSearchChange,
  onRoleChange,
  onStatusChange,
  onReset,
}: AdminUserFiltersProps) {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="input input-bordered flex items-center gap-2">
            <Search size={18} className="text-base-content/50" />
            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="grow"
            />
          </label>

          <select
            className="select select-bordered w-full"
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
          >
            <option value="ALL">All Roles</option>
            <option value="CUSTOMER">Customer</option>
            <option value="PROVIDER">Provider</option>
            <option value="ADMIN">Admin</option>
          </select>

          <select
            className="select select-bordered w-full"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="btn btn-sm btn-ghost gap-2"
          >
            <FilterX size={16} />
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}
