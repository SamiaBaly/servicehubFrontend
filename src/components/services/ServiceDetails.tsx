
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Star,
  UserRound,
  Tag,
  ArrowLeft,
  CalendarDays,
} from "lucide-react";

import type { Service } from "@/types/service";
import API_URL from "@/lib/api";
import ServiceReviews from "./ServiceReviews";

interface ServiceDetailsProps {
  service: Service;
}

export default function ServiceDetails({
  service,
}: ServiceDetailsProps) {
  const imageUrl = service.image
    ? service.image.startsWith("http")
      ? service.image
      : `${API_URL.replace(/\/api\/?$/, "")}${service.image.startsWith("/") ? service.image : `/${service.image}`}`
    : "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/services"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={18} />
        Back to Services
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Service Image */}
        <div className="relative min-h-72 overflow-hidden rounded-2xl bg-base-200 sm:min-h-96">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={service.name}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="flex h-full min-h-72 items-center justify-center">
              <Tag size={65} className="text-base-content/30" />
            </div>
          )}
        </div>

        {/* Service Information */}
        <div>
          <span className="badge badge-primary badge-outline">
            {service.category}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            {service.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-base-content/60">
            <span className="flex items-center gap-1">
              <Star size={17} className="fill-warning text-warning" />
              {service.totalReviews > 0
                ? `${service.averageRating.toFixed(1)} (${service.totalReviews} reviews)`
                : "New Service"}
            </span>

            <span className="flex items-center gap-1">
              <Clock size={17} />
              {service.duration}
            </span>
          </div>

          <div className="my-6 rounded-xl bg-base-200 p-5">
            <p className="text-sm text-base-content/60">
              Service Price
            </p>
            <p className="mt-1 text-3xl font-extrabold text-primary">
              ৳{service.price.toLocaleString("en-BD")}
            </p>
          </div>

          <h2 className="text-xl font-bold">About This Service</h2>

          <p className="mt-3 whitespace-pre-line leading-7 text-base-content/70">
            {service.description}
          </p>

          {/* Provider Information */}
          <div className="mt-7 rounded-xl border border-base-300 p-5">
            <h2 className="font-bold">Service Provider</h2>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <UserRound size={25} />
              </div>

              <div>
                <p className="font-semibold">
                  {service.provider?.name ||
                    "Provider information unavailable"}
                </p>
                <p className="text-sm text-base-content/60">
                  Professional Service Provider
                </p>
              </div>
            </div>
          </div>

          {/* Booking Button */}
          <Link
            href={`/services/${service._id}/book`}
            className="btn btn-primary mt-7 w-full"
          >
            <CalendarDays size={19} />
            Book This Service
          </Link>
        </div>
      </div>
      <ServiceReviews serviceId={service._id} />
    </div>
  );
}
