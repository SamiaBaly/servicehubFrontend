
"use client";

import Image from "next/image";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  Edit,
} from "lucide-react";

export interface ProviderProfile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

interface ProviderProfileCardProps {
  profile: ProviderProfile;
  onEdit: () => void;
}

export default function ProviderProfileCard({
  profile,
  onEdit,
}: ProviderProfileCardProps) {
  const API_BASE_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
  ).replace(/\/api\/?$/, "");

  const imageUrl = profile.profileImage
    ? profile.profileImage.startsWith("http")
      ? profile.profileImage
      : `${API_BASE_URL}${profile.profileImage}`
    : "";

  const formattedDate = new Date(profile.createdAt).toLocaleDateString(
    "en-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="card overflow-hidden border border-base-300 bg-base-100 shadow-sm">
      <div className="h-36 bg-gradient-to-r from-primary/80 to-secondary/70" />

      <div className="card-body gap-6 p-5 sm:p-8">
        <div className="-mt-20 flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-end">
            <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-base-100 bg-base-200 shadow-md">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={profile.name}
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-cover"
                />
              ) : (
                <User size={44} className="text-base-content/40" />
              )}
            </div>

            <div className="pb-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold">{profile.name}</h2>
              <p className="mt-1 text-sm text-base-content/60">
                Service Provider
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="btn btn-primary btn-sm sm:mb-1"
          >
            <Edit size={16} />
            Edit Profile
          </button>
        </div>

        <div className="divider my-0" />

        <div>
          <h3 className="mb-4 text-lg font-bold">Personal Information</h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <User size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">Full Name</p>
                <p className="mt-1 break-words font-semibold">
                  {profile.name}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">Email Address</p>
                <p className="mt-1 break-all font-semibold">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Phone size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">Phone Number</p>
                <p className="mt-1 font-semibold">
                  {profile.phone || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <ShieldCheck size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">Account Role</p>
                <p className="mt-1 font-semibold">{profile.role}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <CalendarDays size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">Member Since</p>
                <p className="mt-1 font-semibold">{formattedDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <ShieldCheck size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-base-content/50">Account Status</p>
                <span
                  className={`badge mt-1 ${profile.isActive ? "badge-success" : "badge-error"
                    } badge-outline`}
                >
                  {profile.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
