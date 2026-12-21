
"use client";

import Image from "next/image";
import { X, UserRound, Mail, Phone, ShieldCheck, Calendar, UserCheck } from "lucide-react";
import { AdminUser } from "./AdminUserTable";

interface AdminUserDetailsModalProps {
  user: AdminUser | null;
  onClose: () => void;
}

export default function AdminUserDetailsModal({
  user,
  onClose,
}: AdminUserDetailsModalProps) {
  if (!user) return null;

  const imageUrl = user.profileImage
    ? user.profileImage.startsWith("http")
      ? user.profileImage
      : `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5001"}${user.profileImage}`
    : "";

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-lg">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold">User Details</h3>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-circle btn-ghost"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="avatar mb-3">
            <div className="relative h-24 w-24 overflow-hidden rounded-full bg-base-200">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={user.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <UserRound size={38} />
                </div>
              )}
            </div>
          </div>

          <h4 className="text-lg font-bold">{user.name}</h4>
          <p className="text-sm text-base-content/60">{user.email}</p>

          <div className="mt-3 flex gap-2">
            <span className="badge badge-primary">{user.role}</span>

            <span
              className={`badge ${user.isActive ? "badge-success" : "badge-error"
                }`}
            >
              {user.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-lg bg-base-200 p-3">
            <Phone size={20} className="text-primary" />
            <div>
              <p className="text-xs text-base-content/60">Phone Number</p>
              <p className="font-medium">{user.phone || "Not provided"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-base-200 p-3">
            <Mail size={20} className="text-primary" />
            <div>
              <p className="text-xs text-base-content/60">Email Address</p>
              <p className="font-medium break-all">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-base-200 p-3">
            <ShieldCheck size={20} className="text-primary" />
            <div>
              <p className="text-xs text-base-content/60">Account Role</p>
              <p className="font-medium">{user.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-base-200 p-3">
            <UserCheck size={20} className="text-primary" />
            <div>
              <p className="text-xs text-base-content/60">Account Status</p>
              <p className="font-medium">
                {user.isActive ? "Active" : "Inactive"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-base-200 p-3">
            <Calendar size={20} className="text-primary" />
            <div>
              <p className="text-xs text-base-content/60">Joined Date</p>
              <p className="font-medium">
                {new Date(user.createdAt).toLocaleDateString("en-GB")}
              </p>
            </div>
          </div>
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

      <div
        className="modal-backdrop"
        onClick={onClose}
      >
        <button type="button">Close</button>
      </div>
    </dialog>
  );
}
