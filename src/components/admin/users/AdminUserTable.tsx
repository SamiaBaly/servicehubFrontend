
"use client";

import Image from "next/image";
import {
  Eye,
  UserRound,
  UserCheck,
  UserX,
  RefreshCw,
} from "lucide-react";

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: "CUSTOMER" | "PROVIDER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}

interface AdminUserTableProps {
  users: AdminUser[];
  onView: (user: AdminUser) => void;
  onStatusChange: (user: AdminUser) => void;
  onRoleChange: (user: AdminUser) => void;
  updatingUserId: string | null;
  currentAdminId: string;
}

export default function AdminUserTable({
  users,
  onView,
  onStatusChange,
  onRoleChange,
  updatingUserId,
  currentAdminId,
}: AdminUserTableProps) {
  const getRoleBadge = (role: AdminUser["role"]) => {
    const styles = {
      ADMIN: "badge-primary",
      PROVIDER: "badge-secondary",
      CUSTOMER: "badge-info",
    };

    return (
      <span className={`badge ${styles[role]}`}>
        {role}
      </span>
    );
  };

  const getProfileImage = (image?: string) => {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5001";

    return `${baseUrl}${image}`;
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body p-0">
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>User</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => {
                const isUpdating = updatingUserId === user._id;
                const isCurrentAdmin = user._id === currentAdminId;
                const canManage = user.role !== "ADMIN" && !isCurrentAdmin;

                return (
                  <tr key={user._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="relative h-11 w-11 overflow-hidden rounded-full bg-base-200">
                            {user.profileImage ? (
                              <Image
                                src={getProfileImage(user.profileImage)}
                                alt={user.name}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <UserRound size={20} />
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-xs text-base-content/60">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td>{user.phone || "N/A"}</td>

                    <td>{getRoleBadge(user.role)}</td>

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

                    <td>
                      {new Date(user.createdAt).toLocaleDateString("en-GB")}
                    </td>

                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onView(user)}
                          className="btn btn-sm btn-ghost btn-square"
                          title="View User"
                        >
                          <Eye size={18} />
                        </button>

                        {canManage && (
                          <>
                            <button
                              type="button"
                              onClick={() => onRoleChange(user)}
                              disabled={isUpdating}
                              className="btn btn-sm btn-ghost btn-square text-primary"
                              title="Change User Role"
                            >
                              <RefreshCw size={18} />
                            </button>

                            <button
                              type="button"
                              onClick={() => onStatusChange(user)}
                              disabled={isUpdating}
                              className={`btn btn-sm btn-ghost btn-square ${user.isActive
                                  ? "text-error"
                                  : "text-success"
                                }`}
                              title={
                                user.isActive
                                  ? "Deactivate User"
                                  : "Activate User"
                              }
                            >
                              {isUpdating ? (
                                <span className="loading loading-spinner loading-xs" />
                              ) : user.isActive ? (
                                <UserX size={18} />
                              ) : (
                                <UserCheck size={18} />
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {users.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="py-12 text-center text-base-content/60">
                      No users found.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
