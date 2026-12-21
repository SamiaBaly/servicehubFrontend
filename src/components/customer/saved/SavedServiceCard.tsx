
"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Star, Trash2, Eye, ImageOff } from "lucide-react";
import type { Service } from "@/types/service";
import API_URL from "@/lib/api";

interface SavedServiceCardProps {
  service: Service;
  savedAt: string;
  onRemove: (serviceId: string) => void;
  removing: boolean;
}

export default function SavedServiceCard({
  service,
  savedAt,
  onRemove,
  removing,
}: SavedServiceCardProps) {
  const imageUrl = service.image
    ? service.image.startsWith("http")
      ? service.image
      : `${API_URL.replace(/\/api\/?$/, "")}${service.image.startsWith("/") ? service.image : `/${service.image}`}`
    : "";

  return (
    <article className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition hover:shadow-md">
      <div className="relative h-52 w-full bg-base-200">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={service.name}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-base-content/40">
            <ImageOff size={35} />
            <span className="text-sm">No Image Available</span>
          </div>
        )}

        <span className="badge badge-primary absolute left-3 top-3">
          {service.category}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-bold">{service.name}</h3>
            <p className="mt-1 text-sm text-base-content/60">
              By {service.provider?.name || "Service Provider"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 text-warning">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-semibold text-base-content">
              {service.averageRating.toFixed(1)}
            </span>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-base-content/60">
          {service.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-base-300 pt-4">
          <div>
            <p className="text-xl font-bold text-primary">
              ৳{service.price.toLocaleString("en-BD")}
            </p>

            <p className="mt-1 flex items-center gap-1 text-xs text-base-content/60">
              <Clock size={13} />
              {service.duration}
            </p>
          </div>

          <span className="text-xs text-base-content/50">
            Saved {new Date(savedAt).toLocaleDateString()}
          </span>
        </div>

        <div className="mt-5 flex gap-2">
          <Link
            href={`/services/${service._id}`}
            className="btn btn-primary btn-sm flex-1"
          >
            <Eye size={16} />
            View Details
          </Link>

          <button
            type="button"
            onClick={() => onRemove(service._id)}
            disabled={removing}
            className="btn btn-outline btn-error btn-sm"
            aria-label="Remove saved service"
          >
            {removing ? (
              <span className="loading loading-spinner loading-xs" />
            ) : (
              <Trash2 size={16} />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
