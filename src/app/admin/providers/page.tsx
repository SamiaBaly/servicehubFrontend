
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  BriefcaseBusiness,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminProviderTable, {
  AdminProvider,
} from "@/components/admin/providers/AdminProviderTable";
import AdminProviderDetailsModal from "@/components/admin/providers/AdminProviderDetailsModal";
import AdminProviderFilters from "@/components/admin/providers/AdminProviderFilters";

interface ProvidersResponse {
  success: boolean;
  message: string;
  totalProviders: number;
  providers: AdminProvider[];
}

export default function AdminProvidersPage() {
  const [providers, setProviders] = useState<AdminProvider[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [selectedProvider, setSelectedProvider] =
    useState<AdminProvider | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingProviderId, setUpdatingProviderId] = useState<
    string | null
  >(null);

  const getToken = useCallback(() => {
    if (typeof window === "undefined") return "";

    return (
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token") ||
      ""
    );
  }, []);

  const fetchProviders = useCallback(async () => {
    try {
      const token = getToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/providers`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data: ProvidersResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to load providers."
        );
      }

      setProviders(data.providers || []);
    } catch (error) {
      console.error("Fetch Providers Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load providers."
      );
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    let isMounted = true;

    const loadProviders = async () => {
      try {
        const token = getToken();

        if (!token) {
          toast.error("Please login as an admin.");
          return;
        }

        const response = await fetch(`${API_URL}/admin/providers`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data: ProvidersResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load providers."
          );
        }

        if (isMounted) {
          setProviders(data.providers || []);
        }
      } catch (error) {
        console.error("Fetch Providers Error:", error);

        if (isMounted) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to load providers."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProviders();

    return () => {
      isMounted = false;
    };
  }, [getToken]);

  const handleStatusChange = async (provider: AdminProvider) => {
    const action = provider.isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${provider.name}'s account?`
    );

    if (!confirmed) return;

    try {
      setUpdatingProviderId(provider._id);

      const token = getToken();

      const response = await fetch(
        `${API_URL}/admin/users/${provider._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isActive: !provider.isActive,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to update provider status."
        );
      }

      setProviders((previous) =>
        previous.map((item) =>
          item._id === provider._id
            ? { ...item, isActive: !provider.isActive }
            : item
        )
      );

      setSelectedProvider((previous) =>
        previous?._id === provider._id
          ? { ...previous, isActive: !provider.isActive }
          : previous
      );

      toast.success(data.message);
    } catch (error) {
      console.error("Update Provider Status Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update provider status."
      );
    } finally {
      setUpdatingProviderId(null);
    }
  };

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const searchMatch =
        provider.name.toLowerCase().includes(search.toLowerCase()) ||
        provider.email.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        status === "ALL" ||
        (status === "ACTIVE" && provider.isActive) ||
        (status === "INACTIVE" && !provider.isActive);

      return searchMatch && statusMatch;
    });
  }, [providers, search, status]);

  const totalProviders = providers.length;
  const activeProviders = providers.filter(
    (provider) => provider.isActive
  ).length;
  const inactiveProviders = totalProviders - activeProviders;
  const totalServices = providers.reduce(
    (total, provider) => total + provider.totalServices,
    0
  );

  const handleResetFilters = () => {
    setSearch("");
    setStatus("ALL");
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Providers Management
          </h1>
          <p className="mt-1 text-sm text-base-content/60">
            Manage service providers and review their services.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchProviders}
          disabled={loading}
          className="btn btn-outline btn-sm"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-primary">
            <Users size={28} />
          </div>
          <div className="stat-title">Total Providers</div>
          <div className="stat-value text-primary">
            {totalProviders}
          </div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-success">
            <UserCheck size={28} />
          </div>
          <div className="stat-title">Active Providers</div>
          <div className="stat-value text-success">
            {activeProviders}
          </div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-error">
            <UserX size={28} />
          </div>
          <div className="stat-title">Inactive Providers</div>
          <div className="stat-value text-error">
            {inactiveProviders}
          </div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-info">
            <BriefcaseBusiness size={28} />
          </div>
          <div className="stat-title">Total Services</div>
          <div className="stat-value text-info">
            {totalServices}
          </div>
        </div>
      </div>

      <AdminProviderFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onReset={handleResetFilters}
      />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          All Providers
        </h2>

        <span className="text-sm text-base-content/60">
          Showing {filteredProviders.length} of {totalProviders}
        </span>
      </div>

      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <AdminProviderTable
          providers={filteredProviders}
          onView={setSelectedProvider}
          onStatusChange={handleStatusChange}
          updatingProviderId={updatingProviderId}
        />
      )}

      {selectedProvider && (
        <AdminProviderDetailsModal
          provider={selectedProvider}
          onClose={() => setSelectedProvider(null)}
        />
      )}
    </div>
  );
}
