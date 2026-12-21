
"use client";

import Image from "next/image";
import {
  X,
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  BriefcaseBusiness,
  Star,
} from "lucide-react";

import { AdminProvider } from "./AdminProviderTable";

interface AdminProviderDetailsModalProps {
  provider: AdminProvider;
  onClose: () => void;
}

export default function AdminProviderDetailsModal({
  provider,
  onClose,
}: AdminProviderDetailsModalProps) {
  const getProfileImage = (image?: string) => {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5001";

    return `${baseUrl}${image}`;
  };

  const imageUrl = getProfileImage(provider.profileImage);

  return (
    <div
      className="modal modal-open"
      role="dialog"
      onClick={onClose}
    >
      <div
        className="modal-box max-w-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-xl font-bold">
            Provider Details
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 border-b border-base-300 pb-6 sm:flex-row sm:items-center">
          <div className="avatar">
            <div className="relative h-20 w-20 overflow-hidden rounded-full bg-base-300">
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
                  <UserRound size={35} />
                </div>
              )}
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="text-lg font-bold">
              {provider.name}
            </h4>

            <p className="text-sm text-base-content/60">
              {provider.email}
            </p>

            <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="badge badge-secondary">
                PROVIDER
              </span>

              <span
                className={`badge ${provider.isActive
                    ? "badge-success"
                    : "badge-error"
                  }`}
              >
                {provider.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>

        <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-base-200 p-4">
            <div className="mb-2 flex items-center gap-2 text-base-content/60">
              <Mail size={17} />
              <span className="text-sm">Email Address</span>
            </div>
            <p className="break-all font-medium">
              {provider.email}
            </p>
          </div>

          <div className="rounded-lg bg-base-200 p-4">
            <div className="mb-2 flex items-center gap-2 text-base-content/60">
              <Phone size={17} />
              <span className="text-sm">Phone Number</span>
            </div>
            <p className="font-medium">
              {provider.phone || "Not provided"}
            </p>
          </div>

          <div className="rounded-lg bg-base-200 p-4">
            <div className="mb-2 flex items-center gap-2 text-base-content/60">
              <CalendarDays size={17} />
              <span className="text-sm">Joined Date</span>
            </div>
            <p className="font-medium">
              {new Date(provider.createdAt).toLocaleDateString(
                "en-GB"
              )}
            </p>
          </div>

          <div className="rounded-lg bg-base-200 p-4">
            <div className="mb-2 flex items-center gap-2 text-base-content/60">
              <BriefcaseBusiness size={17} />
              <span className="text-sm">Total Services</span>
            </div>
            <p className="font-medium">
              {provider.totalServices}
            </p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-base-300 p-3 text-center">
            <p className="text-xl font-bold">
              {provider.totalServices}
            </p>
            <p className="text-xs text-base-content/60">
              Total
            </p>
          </div>

          <div className="rounded-lg border border-base-300 p-3 text-center">
            <p className="text-xl font-bold text-success">
              {provider.activeServices}
            </p>
            <p className="text-xs text-base-content/60">
              Active
            </p>
          </div>

          <div className="rounded-lg border border-base-300 p-3 text-center">
            <p className="text-xl font-bold text-warning">
              {provider.pendingServices}
            </p>
            <p className="text-xs text-base-content/60">
              Pending
            </p>
          </div>

          <div className="rounded-lg border border-base-300 p-3 text-center">
            <p className="text-xl font-bold text-info">
              {provider.approvedServices}
            </p>
            <p className="text-xs text-base-content/60">
              Approved
            </p>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-lg font-semibold">
            Provider Services
          </h4>

          {provider.services.length > 0 ? (
            <div className="space-y-3">
              {provider.services.map((service) => (
                <div
                  key={service._id}
                  className="rounded-lg border border-base-300 p-4"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h5 className="font-semibold">
                        {service.name}
                      </h5>

                      <p className="mt-1 text-sm text-base-content/60">
                        {service.category} · ৳
                        {service.price.toLocaleString()}
                      </p>

                      <div className="mt-2 flex items-center gap-1 text-sm">
                        <Star
                          size={14}
                          className="fill-warning text-warning"
                        />
                        {service.averageRating.toFixed(1)}
                        <span className="text-base-content/50">
                          ({service.totalReviews} reviews)
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`badge ${service.status === "APPROVED"
                            ? "badge-success"
                            : service.status === "REJECTED"
                              ? "badge-error"
                              : "badge-warning"
                          }`}
                      >
                        {service.status}
                      </span>

                      <span
                        className={`badge ${service.isActive
                            ? "badge-success"
                            : "badge-ghost"
                          }`}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-base-200 py-8 text-center text-base-content/60">
              This provider has not added any services yet.
            </div>
          )}
        </div>

        <div className="modal-action">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
