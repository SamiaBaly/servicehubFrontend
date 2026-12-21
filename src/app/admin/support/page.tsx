
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  LifeBuoy,
  Inbox,
  Clock,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminSupportTable, {
  AdminSupportRequest,
} from "@/components/admin/support/AdminSupportTable";
import AdminSupportDetailsModal from "@/components/admin/support/AdminSupportDetailsModal";
import AdminSupportFilters, {
  SupportStatusFilter,
} from "@/components/admin/support/AdminSupportFilters";

interface SupportResponse {
  success: boolean;
  message: string;
  totalRequests: number;
  supportRequests: AdminSupportRequest[];
}

const getAuthToken = () => {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("servicehub_token") ||
    sessionStorage.getItem("servicehub_token")
  );
};

export default function AdminSupportPage() {
  const [requests, setRequests] = useState<AdminSupportRequest[]>([]);
  const [selectedRequest, setSelectedRequest] =
    useState<AdminSupportRequest | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<SupportStatusFilter>("ALL");

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchRequests = useCallback(async () => {
    try {
      const token = getAuthToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/support`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data: SupportResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load support requests.");
      }

      setRequests(data.supportRequests || []);
    } catch (error) {
      console.error("Fetch Support Requests Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load support requests."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadRequests = async () => {
      await fetchRequests();
    };

    loadRequests();
  }, [fetchRequests]);

  const filteredRequests = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return requests.filter((request) => {
      const matchesSearch =
        !search ||
        request.name.toLowerCase().includes(search) ||
        request.email.toLowerCase().includes(search) ||
        request.subject.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "ALL" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  const stats = useMemo(
    () => [
      {
        title: "Total Requests",
        value: requests.length,
        icon: Inbox,
        color: "text-primary",
        bg: "bg-primary/10",
      },
      {
        title: "Open Requests",
        value: requests.filter((item) => item.status === "OPEN").length,
        icon: LifeBuoy,
        color: "text-warning",
        bg: "bg-warning/10",
      },
      {
        title: "In Progress",
        value: requests.filter((item) => item.status === "IN_PROGRESS").length,
        icon: Clock,
        color: "text-info",
        bg: "bg-info/10",
      },
      {
        title: "Resolved",
        value: requests.filter((item) => item.status === "RESOLVED").length,
        icon: CheckCircle2,
        color: "text-success",
        bg: "bg-success/10",
      },
    ],
    [requests]
  );

  const handleViewDetails = async (request: AdminSupportRequest) => {
    try {
      const token = getAuthToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(
        `${API_URL}/admin/support/${request._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load request details.");
      }

      setSelectedRequest(data.supportRequest);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Support Details Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load request details."
      );
    }
  };

  const handleUpdateRequest = async (
    id: string,
    updateData: {
      status: AdminSupportRequest["status"];
      adminReply: string;
    }
  ) => {
    try {
      setIsUpdating(true);

      const token = getAuthToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/support/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update support request.");
      }

      setRequests((previous) =>
        previous.map((request) =>
          request._id === id ? data.supportRequest : request
        )
      );

      setSelectedRequest(data.supportRequest);
      setIsModalOpen(false);

      toast.success("Support request updated successfully.");
    } catch (error) {
      console.error("Update Support Request Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update support request."
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("ALL");
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-primary">
            <LifeBuoy size={22} />
            <span className="text-sm font-semibold">Customer Support</span>
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">
            Support Management
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            Review customer issues, manage requests and respond to inquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchRequests}
          disabled={isLoading}
          className="btn btn-outline gap-2"
        >
          <RefreshCw
            size={17}
            className={isLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-base-content/60">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold">{stat.value}</h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AdminSupportFilters
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        onSearchChange={setSearchTerm}
        onStatusChange={setStatusFilter}
        onClear={handleClearFilters}
      />

      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h2 className="text-lg font-bold">All Support Requests</h2>

          <p className="text-sm text-base-content/60">
            Showing {filteredRequests.length} of {requests.length} requests
          </p>
        </div>

        {isLoading ? (
          <div className="flex min-h-64 items-center justify-center rounded-2xl border border-base-300 bg-base-100">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : (
          <AdminSupportTable
            requests={filteredRequests}
            onView={handleViewDetails}
          />
        )}
      </div>

      {!isLoading && requests.length === 0 && (
        <div className="flex items-center gap-2 text-sm text-base-content/60">
          <AlertCircle size={16} />
          No support requests are available.
        </div>
      )}

      <AdminSupportDetailsModal
        request={selectedRequest}
        isOpen={isModalOpen}
        isUpdating={isUpdating}
        onClose={() => setIsModalOpen(false)}
        onUpdate={handleUpdateRequest}
      />
    </div>
  );
}
