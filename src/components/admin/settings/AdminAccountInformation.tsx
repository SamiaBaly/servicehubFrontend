
"use client";

import { ShieldCheck, Mail, Phone, CalendarDays, UserRound } from "lucide-react";

export interface AdminAccount {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: string;
  isActive: boolean;
  createdAt?: string;
}

interface AdminAccountInformationProps {
  admin: AdminAccount | null;
}

export default function AdminAccountInformation({
  admin,
}: AdminAccountInformationProps) {
  if (!admin) return null;

  const accountDetails = [
    {
      label: "Full Name",
      value: admin.name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: admin.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: admin.phone || "Not provided",
      icon: Phone,
    },
    {
      label: "Account Created",
      value: admin.createdAt
        ? new Date(admin.createdAt).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
        : "N/A",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h2 className="text-lg font-bold">Account Information</h2>
          <p className="text-sm text-base-content/60">
            Your administrator account details.
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-4 rounded-xl bg-base-200 p-4 sm:flex-row sm:items-center">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-primary">
          {admin.profileImage ? (
            <img
              src={admin.profileImage.startsWith("http")
                ? admin.profileImage
                : `${process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "") || "http://localhost:5001"}${admin.profileImage.startsWith("/") ? admin.profileImage : `/${admin.profileImage}`}`}
              alt={admin.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound size={30} />
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold">{admin.name}</h3>
          <p className="text-sm text-base-content/60">{admin.email}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="badge badge-primary">{admin.role}</span>
            <span
              className={`badge ${admin.isActive ? "badge-success" : "badge-error"}`}
            >
              {admin.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {accountDetails.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-base-300 p-4"
            >
              <p className="mb-2 flex items-center gap-2 text-sm text-base-content/60">
                <Icon size={16} />
                {item.label}
              </p>

              <p className="break-all font-semibold">{item.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
