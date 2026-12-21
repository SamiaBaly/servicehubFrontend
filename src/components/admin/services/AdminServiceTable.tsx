
"use client";

import {
  Eye,
  CheckCircle,
  XCircle,
  Power,
  PowerOff,
  Star,
  LoaderCircle,
} from "lucide-react";

export interface AdminService {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: string;
  image?: string;
  averageRating: number;
  totalReviews: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  isActive: boolean;
  createdAt: string;
  provider: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    profileImage?: string;
  } | null;
}

interface AdminServiceTableProps {
  services: AdminService[];
  onView: (service: AdminService) => void;
  onStatusChange: (
    service: AdminService,
    status: "APPROVED" | "REJECTED"
  ) => void;
  onActiveStatusChange: (service: AdminService) => void;
  updatingServiceId: string | null;
}

export default function AdminServiceTable({
  services,
  onView,
  onStatusChange,
  onActiveStatusChange,
  updatingServiceId,
}: AdminServiceTableProps) {
  const getStatusBadge = (status: AdminService["status"]) => {
    const styles = {
      PENDING: "badge-warning",
      APPROVED: "badge-success",
      REJECTED: "badge-error",
    };

    return (
      <span className={`badge ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body p-0">
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Service</th>
                <th>Provider</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Approval</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {services.map((service) => {
                const isUpdating =
                  updatingServiceId === service._id;

                return (
                  <tr key={service._id}>
                    <td>
                      <div>
                        <p className="font-semibold">
                          {service.name}
                        </p>
                        <p className="text-xs text-base-content/60">
                          {service.category}
                        </p>
                      </div>
                    </td>

                    <td>
                      <div>
                        <p className="font-medium">
                          {service.provider?.name || "Unknown Provider"}
                        </p>
                        <p className="text-xs text-base-content/60">
                          {service.provider?.email || "N/A"}
                        </p>
                      </div>
                    </td>

                    <td className="font-medium">
                      ৳{service.price.toLocaleString()}
                    </td>

                    <td>
                      <div className="flex items-center gap-1">
                        <Star
                          size={15}
                          className="fill-warning text-warning"
                        />
                        {service.averageRating.toFixed(1)}
                        <span className="text-xs text-base-content/50">
                          ({service.totalReviews})
                        </span>
                      </div>
                    </td>

                    <td>{getStatusBadge(service.status)}</td>

                    <td>
                      <span
                        className={`badge ${service.isActive
                            ? "badge-success"
                            : "badge-error"
                          }`}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onView(service)}
                          title="View Service Details"
                          className="btn btn-ghost btn-sm btn-square"
                        >
                          <Eye size={17} />
                        </button>

                        {service.status === "PENDING" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                onStatusChange(service, "APPROVED")
                              }
                              disabled={isUpdating}
                              title="Approve Service"
                              className="btn btn-ghost btn-sm btn-square text-success"
                            >
                              {isUpdating ? (
                                <LoaderCircle
                                  size={17}
                                  className="animate-spin"
                                />
                              ) : (
                                <CheckCircle size={17} />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onStatusChange(service, "REJECTED")
                              }
                              disabled={isUpdating}
                              title="Reject Service"
                              className="btn btn-ghost btn-sm btn-square text-error"
                            >
                              <XCircle size={17} />
                            </button>
                          </>
                        )}

                        {service.status === "APPROVED" && (
                          <button
                            type="button"
                            onClick={() =>
                              onActiveStatusChange(service)
                            }
                            disabled={isUpdating}
                            title={
                              service.isActive
                                ? "Deactivate Service"
                                : "Activate Service"
                            }
                            className="btn btn-ghost btn-sm btn-square"
                          >
                            {isUpdating ? (
                              <LoaderCircle
                                size={17}
                                className="animate-spin"
                              />
                            ) : service.isActive ? (
                              <PowerOff size={17} />
                            ) : (
                              <Power size={17} />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {services.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-base-content/60"
                  >
                    No services found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
