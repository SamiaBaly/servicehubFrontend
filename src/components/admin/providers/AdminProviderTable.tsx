
"use client";

import Image from "next/image";
import {
  Eye,
  UserRound,
  UserCheck,
  UserX,
  LoaderCircle,
} from "lucide-react";

export interface AdminProvider {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: "PROVIDER";
  isActive: boolean;
  createdAt: string;
  totalServices: number;
  activeServices: number;
  pendingServices: number;
  approvedServices: number;
  services: {
    _id: string;
    name: string;
    category: string;
    price: number;
    averageRating: number;
    totalReviews: number;
    status: "PENDING" | "APPROVED" | "REJECTED";
    isActive: boolean;
  }[];
}

interface AdminProviderTableProps {
  providers: AdminProvider[];
  onView: (provider: AdminProvider) => void;
  onStatusChange: (provider: AdminProvider) => void;
  updatingProviderId: string | null;
}

export default function AdminProviderTable({
  providers,
  onView,
  onStatusChange,
  updatingProviderId,
}: AdminProviderTableProps) {
  const getProfileImage = (image?: string) => {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5001";

    return `${baseUrl}${image}`;
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body p-0">
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Provider</th>
                <th>Phone</th>
                <th>Total Services</th>
                <th>Active Services</th>
                <th>Account Status</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {providers.map((provider) => {
                const isUpdating =
                  updatingProviderId === provider._id;

                const imageUrl = getProfileImage(
                  provider.profileImage
                );

                return (
                  <tr key={provider._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="relative h-11 w-11 overflow-hidden rounded-full bg-base-300">
                            {imageUrl ? (
                              <Image
                                src={imageUrl}
                                alt={provider.name}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <UserRound
                                  size={22}
                                  className="text-base-content/50"
                                />
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <p className="font-semibold">
                            {provider.name}
                          </p>
                          <p className="text-xs text-base-content/60">
                            {provider.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td>{provider.phone || "N/A"}</td>

                    <td>
                      <span className="badge badge-info">
                        {provider.totalServices}
                      </span>
                    </td>

                    <td>
                      <span className="badge badge-success">
                        {provider.activeServices}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge ${provider.isActive
                            ? "badge-success"
                            : "badge-error"
                          }`}
                      >
                        {provider.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        provider.createdAt
                      ).toLocaleDateString("en-GB")}
                    </td>

                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onView(provider)}
                          title="View Provider Details"
                          className="btn btn-ghost btn-sm btn-square"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onStatusChange(provider)}
                          disabled={isUpdating}
                          title={
                            provider.isActive
                              ? "Deactivate Provider"
                              : "Activate Provider"
                          }
                          className="btn btn-ghost btn-sm btn-square"
                        >
                          {isUpdating ? (
                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                            />
                          ) : provider.isActive ? (
                            <UserX size={17} />
                          ) : (
                            <UserCheck size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {providers.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-base-content/60"
                  >
                    No providers found.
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
