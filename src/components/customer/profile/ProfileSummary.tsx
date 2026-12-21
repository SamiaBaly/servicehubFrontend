
"use client";

import { useState } from "react";
import { ShieldCheck, UserRound } from "lucide-react";
import type { CustomerProfile } from "./ProfileInformation";

interface ProfileSummaryProps {
  profile: CustomerProfile;
}

export default function ProfileSummary({
  profile,
}: ProfileSummaryProps) {
  const [imageError, setImageError] = useState(false);

  const imageUrl = profile.profileImage
    ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${profile.profileImage}`
    : "";

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
      <div className="h-28 bg-gradient-to-r from-primary to-secondary sm:h-36" />

      <div className="px-5 pb-6 sm:px-7">
        <div className="-mt-14 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-base-100 bg-primary/10 text-3xl font-bold text-primary shadow-md sm:h-32 sm:w-32">
              {imageUrl && !imageError ? (
                <img
                  src={imageUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                initials || <UserRound size={40} />
              )}
            </div>

            <div className="min-w-0 pb-2">
              <h2 className="truncate text-xl font-bold sm:text-2xl">
                {profile.name}
              </h2>
              <p className="truncate text-sm text-base-content/60">
                {profile.email}
              </p>
            </div>
          </div>

          <span className="badge badge-success badge-outline gap-1 self-start sm:self-auto sm:mb-3">
            <ShieldCheck size={14} />
            Active Account
          </span>
        </div>

        <div className="mt-6 grid gap-3 border-t border-base-300 pt-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-base-content/50">Account Type</p>
            <p className="mt-1 font-semibold">{profile.role}</p>
          </div>

          <div>
            <p className="text-xs text-base-content/50">Member Since</p>
            <p className="mt-1 font-semibold">
              {new Date(profile.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
