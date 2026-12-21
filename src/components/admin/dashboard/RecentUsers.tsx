
"use client";

import Link from "next/link";
import { ArrowRight, Users, UserRound } from "lucide-react";

interface RecentUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: "CUSTOMER" | "PROVIDER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}

interface RecentUsersProps {
  users: RecentUser[];
}

const roleStyles: Record<string, string> = {
  ADMIN: "badge-primary",
  PROVIDER: "badge-secondary",
  CUSTOMER: "badge-info",
};

export default function RecentUsers({ users }: RecentUsersProps) {
  const formatDate = (date: string) => {
    if (!date || Number.isNaN(new Date(date).getTime())) {
      return "N/A";
    }

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getImageUrl = (image?: string) => {
    if (!image) return "";

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5001";

    return `${baseUrl}${image}`;
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 p-5">
        <div>
          <h2 className="text-lg font-bold text-base-content">
            Recent Users
          </h2>

          <p className="mt-1 text-sm text-base-content/60">
            Recently registered platform users
          </p>
        </div>

        <Link
          href="/admin/users"
          className="btn btn-primary btn-sm"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {users.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-base-200">
            <Users size={30} className="text-base-content/40" />
          </div>

          <h3 className="font-semibold text-base-content">
            No Users Found
          </h3>

          <p className="mt-1 text-sm text-base-content/60">
            Registered users will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="text-base-content/60">
                <th>User</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => {
                const imageUrl = getImageUrl(user.profileImage);

                return (
                  <tr key={user._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="h-10 w-10 rounded-full">
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={user.name}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center rounded-full bg-base-200">
                                <UserRound
                                  size={20}
                                  className="text-base-content/50"
                                />
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <p className="font-semibold text-base-content">
                            {user.name}
                          </p>

                          <p className="text-xs text-base-content/60">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="text-sm text-base-content">
                      {user.phone || "N/A"}
                    </td>

                    <td>
                      <span
                        className={`badge ${roleStyles[user.role] || "badge-ghost"
                          }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge ${user.isActive
                            ? "badge-success"
                            : "badge-error"
                          }`}
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="text-sm text-base-content/70">
                      {formatDate(user.createdAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
