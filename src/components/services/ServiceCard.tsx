
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  Star,
  ArrowRight,
  UserRound,
  Heart,
  LoaderCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import type { Service } from "@/types/service";
import API_URL from "@/lib/api";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const imageUrl = service.image
    ? service.image.startsWith("http")
      ? service.image
      : `${API_URL.replace(/\/api\/?$/, "")}${service.image.startsWith("/") ? service.image : `/${service.image}`}`
    : "";

  const handleSaveService = async () => {
    if (isSaving || isSaved) return;

    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    const storedUser =
      localStorage.getItem("servicehub_user") ||
      sessionStorage.getItem("servicehub_user");

    if (!token || !storedUser) {
      toast.info("Please login as a customer to save services.");
      return;
    }

    try {
      const user = JSON.parse(storedUser);

      if (user.role !== "CUSTOMER") {
        toast.warning("Only customers can save services.");
        return;
      }

      setIsSaving(true);

      const response = await fetch(`${API_URL}/saved-services`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          serviceId: service._id,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to save service.");
      }

      setIsSaved(true);
      toast.success("Service saved successfully.");
    } catch (error) {
      console.error("Save Service Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to save service."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden bg-base-200">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={service.name}
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <UserRound size={48} className="text-base-content/20" />
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-content">
          {service.category}
        </span>

        <button
          type="button"
          onClick={handleSaveService}
          disabled={isSaving || isSaved}
          aria-label={isSaved ? "Service saved" : "Save service"}
          title={isSaved ? "Saved" : "Save service"}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition ${isSaved
              ? "bg-primary text-primary-content"
              : "bg-base-100 text-base-content hover:bg-primary hover:text-primary-content"
            } disabled:cursor-not-allowed`}
        >
          {isSaving ? (
            <LoaderCircle size={19} className="animate-spin" />
          ) : (
            <Heart
              size={19}
              fill={isSaved ? "currentColor" : "none"}
            />
          )}
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-bold">
            {service.name}
          </h3>

          <div className="flex shrink-0 items-center gap-1 text-sm text-warning">
            <Star size={15} fill="currentColor" />
            <span className="font-semibold text-base-content">
              {service.averageRating > 0
                ? service.averageRating.toFixed(1)
                : "New"}
            </span>
          </div>
        </div>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-base-content/60">
          {service.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-base-300 pt-4">
          <div>
            <p className="text-xs text-base-content/50">
              Starting from
            </p>
            <p className="text-xl font-extrabold text-primary">
              ৳{service.price.toLocaleString("en-BD")}
            </p>
          </div>

          <div className="flex items-center gap-1 text-xs text-base-content/60">
            <Clock size={14} />
            {service.duration}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-base-content/60">
            By {service.provider?.name || "Service Provider"}
          </p>

          <Link
            href={`/services/${service._id}`}
            className="btn btn-primary btn-sm"
          >
            View Details
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
