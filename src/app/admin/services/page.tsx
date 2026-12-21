
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminServiceTable, {
  AdminService,
} from "@/components/admin/services/AdminServiceTable";
import AdminServiceDetailsModal from "@/components/admin/services/AdminServiceDetailsModal";
import AdminServiceFilters from "@/components/admin/services/AdminServiceFilters";

interface ServicesResponse {
  success: boolean;
  message: string;
  totalServices: number;
  services: AdminService[];
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<AdminService[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [availability, setAvailability] = useState("ALL");
  const [selectedService, setSelectedService] =
    useState<AdminService | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingServiceId, setUpdatingServiceId] = useState<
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

  const fetchServices = useCallback(async () => {
    try {
      const token = getToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/services`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data: ServicesResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to load services."
        );
      }

      setServices(data.services || []);
    } catch (error) {
      console.error("Fetch Admin Services Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load services."
      );
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    let isMounted = true;

    const loadServices = async () => {
      try {
        const token = getToken();

        if (!token) {
          toast.error("Please login as an admin.");
          return;
        }

        const response = await fetch(`${API_URL}/admin/services`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data: ServicesResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load services."
          );
        }

        if (isMounted) {
          setServices(data.services || []);
        }
      } catch (error) {
        console.error("Fetch Admin Services Error:", error);

        if (isMounted) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to load services."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadServices();

    return () => {
      isMounted = false;
    };
  }, [getToken]);

  const handleApprovalChange = async (
    service: AdminService,
    newStatus: "APPROVED" | "REJECTED"
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus.toLowerCase()} "${service.name}"?`
    );

    if (!confirmed) return;

    try {
      setUpdatingServiceId(service._id);

      const token = getToken();

      const response = await fetch(
        `${API_URL}/admin/services/${service._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to update service status."
        );
      }

      setServices((previous) =>
        previous.map((item) =>
          item._id === service._id
            ? { ...item, status: newStatus }
            : item
        )
      );

      setSelectedService((previous) =>
        previous?._id === service._id
          ? { ...previous, status: newStatus }
          : previous
      );

      toast.success(data.message);
    } catch (error) {
      console.error("Update Service Approval Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update service status."
      );
    } finally {
      setUpdatingServiceId(null);
    }
  };

  const handleActiveStatusChange = async (
    service: AdminService
  ) => {
    const newStatus = !service.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus ? "activate" : "deactivate"
      } "${service.name}"?`
    );

    if (!confirmed) return;

    try {
      setUpdatingServiceId(service._id);

      const token = getToken();

      const response = await fetch(
        `${API_URL}/admin/services/${service._id}/active-status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isActive: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to update availability."
        );
      }

      setServices((previous) =>
        previous.map((item) =>
          item._id === service._id
            ? { ...item, isActive: newStatus }
            : item
        )
      );

      setSelectedService((previous) =>
        previous?._id === service._id
          ? { ...previous, isActive: newStatus }
          : previous
      );

      toast.success(data.message);
    } catch (error) {
      console.error("Update Service Availability Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update availability."
      );
    } finally {
      setUpdatingServiceId(null);
    }
  };

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const searchValue = search.toLowerCase();

      const searchMatch =
        service.name.toLowerCase().includes(searchValue) ||
        service.provider?.name.toLowerCase().includes(searchValue) ||
        service.provider?.email.toLowerCase().includes(searchValue);

      const categoryMatch =
        category === "ALL" || service.category === category;

      const statusMatch =
        status === "ALL" || service.status === status;

      const availabilityMatch =
        availability === "ALL" ||
        (availability === "ACTIVE" && service.isActive) ||
        (availability === "INACTIVE" && !service.isActive);

      return (
        searchMatch &&
        categoryMatch &&
        statusMatch &&
        availabilityMatch
      );
    });
  }, [services, search, category, status, availability]);

  const totalServices = services.length;
  const pendingServices = services.filter(
    (service) => service.status === "PENDING"
  ).length;
  const approvedServices = services.filter(
    (service) => service.status === "APPROVED"
  ).length;
  const rejectedServices = services.filter(
    (service) => service.status === "REJECTED"
  ).length;

  const handleResetFilters = () => {
    setSearch("");
    setCategory("ALL");
    setStatus("ALL");
    setAvailability("ALL");
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Services Management
          </h1>
          <p className="mt-1 text-sm text-base-content/60">
            Review, approve and manage provider services.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchServices}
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
            <BriefcaseBusiness size={28} />
          </div>
          <div className="stat-title">Total Services</div>
          <div className="stat-value text-primary">
            {totalServices}
          </div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-warning">
            <Clock size={28} />
          </div>
          <div className="stat-title">Pending Services</div>
          <div className="stat-value text-warning">
            {pendingServices}
          </div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-success">
            <CheckCircle size={28} />
          </div>
          <div className="stat-title">Approved Services</div>
          <div className="stat-value text-success">
            {approvedServices}
          </div>
        </div>

        <div className="stat rounded-xl border border-base-300 bg-base-100 shadow-sm">
          <div className="stat-figure text-error">
            <XCircle size={28} />
          </div>
          <div className="stat-title">Rejected Services</div>
          <div className="stat-value text-error">
            {rejectedServices}
          </div>
        </div>
      </div>

      <AdminServiceFilters
        search={search}
        category={category}
        status={status}
        availability={availability}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onStatusChange={setStatus}
        onAvailabilityChange={setAvailability}
        onReset={handleResetFilters}
      />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          All Services
        </h2>

        <span className="text-sm text-base-content/60">
          Showing {filteredServices.length} of {totalServices}
        </span>
      </div>

      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <AdminServiceTable
          services={filteredServices}
          onView={setSelectedService}
          onStatusChange={handleApprovalChange}
          onActiveStatusChange={handleActiveStatusChange}
          updatingServiceId={updatingServiceId}
        />
      )}

      {selectedService && (
        <AdminServiceDetailsModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}
