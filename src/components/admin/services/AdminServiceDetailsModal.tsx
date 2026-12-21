
"use client";

import Image from "next/image";
import {
  X,
  BriefcaseBusiness,
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  Clock,
  Star,
  Tag,
} from "lucide-react";

import { AdminService } from "./AdminServiceTable";

interface AdminServiceDetailsModalProps {
  service: AdminService;
  onClose: () => void;
}

export default function AdminServiceDetailsModal({
  service,
  onClose,
}: AdminServiceDetailsModalProps) {
  const getImageUrl = (image?: string) => {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5001";

    return `${baseUrl}${image}`;
  };

  const imageUrl = getImageUrl(service.image);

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
            Service Details
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative mb-5 h-52 overflow-hidden rounded-xl bg-base-200">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={service.name}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <BriefcaseBusiness
                size={55}
                className="text-base-content/30"
              />
            </div>
          )}
        </div>

        <div className="mb-5">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="badge badge-primary">
              {service.category}
            </span>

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

          <h4 className="text-2xl font-bold">
            {service.name}
          </h4>

          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-base-content/60">
            <span className="flex items-center gap-1">
              <Tag size={15} />
              ৳{service.price.toLocaleString()}
            </span>

            <span className="flex items-center gap-1">
              <Clock size={15} />
              {service.duration}
            </span>

            <span className="flex items-center gap-1">
              <Star
                size={15}
                className="fill-warning text-warning"
              />
              {service.averageRating.toFixed(1)}
              ({service.totalReviews} reviews)
            </span>
          </div>
        </div>

        <div className="mb-5">
          <h5 className="mb-2 font-semibold">
            Service Description
          </h5>

          <p className="whitespace-pre-line text-sm leading-7 text-base-content/70">
            {service.description}
          </p>
        </div>

        <div className="rounded-xl border border-base-300 p-4">
          <h5 className="mb-4 font-semibold">
            Provider Information
          </h5>

          {service.provider ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <UserRound
                  size={20}
                  className="text-primary"
                />
                <div>
                  <p className="text-xs text-base-content/50">
                    Provider Name
                  </p>
                  <p className="font-medium">
                    {service.provider.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={20}
                  className="text-primary"
                />
                <div>
                  <p className="text-xs text-base-content/50">
                    Email Address
                  </p>
                  <p className="break-all font-medium">
                    {service.provider.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={20}
                  className="text-primary"
                />
                <div>
                  <p className="text-xs text-base-content/50">
                    Phone Number
                  </p>
                  <p className="font-medium">
                    {service.provider.phone || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CalendarDays
                  size={20}
                  className="text-primary"
                />
                <div>
                  <p className="text-xs text-base-content/50">
                    Service Created
                  </p>
                  <p className="font-medium">
                    {new Date(
                      service.createdAt
                    ).toLocaleDateString("en-GB")}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-error">
              Provider information is unavailable.
            </p>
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
