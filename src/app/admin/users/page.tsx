
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  RefreshCw,
  Users,
  UserRoundCheck,
  UserRoundX,
  X,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminUserTable, {
  AdminUser,
} from "@/components/admin/users/AdminUserTable";
import AdminUserDetailsModal from "@/components/admin/users/AdminUserDetailsModal";
import AdminUserFilters from "@/components/admin/users/AdminUserFilters";

interface UsersResponse {
  success: boolean;
  message: string;
  totalUsers: number;
  users: AdminUser[];
}

export default function AdminUsersPage() {
  const router = useRouter();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [roleUser, setRoleUser] = useState<AdminUser | null>(null);
  const [newRole, setNewRole] = useState<"CUSTOMER" | "PROVIDER">("CUSTOMER");
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [currentAdminId, setCurrentAdminId] = useState("");

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("ALL");
  const [status, setStatus] = useState("ALL");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      try {
        const token =
          localStorage.getItem("servicehub_token") ||
          sessionStorage.getItem("servicehub_token");

        const storedUser =
          localStorage.getItem("servicehub_user") ||
          sessionStorage.getItem("servicehub_user");

        if (!token || !storedUser) {
          router.replace("/login");
          return;
        }

        const user = JSON.parse(storedUser);

        if (user.role !== "ADMIN") {
          toast.error("You are not authorized to access this page.");
          router.replace("/login");
          return;
        }

        if (isMounted) {
          setCurrentAdminId(user._id || user.id || "");
        }

        const response = await fetch(`${API_URL}/admin/users`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data: UsersResponse = await response.json();

        if (response.status === 401 || response.status === 403) {
          toast.error("Admin access denied. Please login again.");
          router.replace("/login");
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load users.");
        }

        if (isMounted) {
          setUsers(data.users);
        }
      } catch (error) {
        console.error("Admin Users Error:", error);

        if (isMounted) {
          toast.error(
            error instanceof Error ? error.message : "Something went wrong."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    fetchUsers();

    return () => {
      isMounted = false;
    };
  }, [router, refreshKey]);

  const getToken = () => {
    return (
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token")
    );
  };

  const handleStatusChange = async (user: AdminUser) => {
    const action = user.isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.name}'s account?`
    );

    if (!confirmed) return;

    try {
      const token = getToken();

      if (!token) {
        toast.error("Please login again.");
        router.replace("/login");
        return;
      }

      setUpdatingUserId(user._id);

      const response = await fetch(
        `${API_URL}/admin/users/${user._id}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            isActive: !user.isActive,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update account status.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id
            ? { ...item, isActive: data.user.isActive }
            : item
        )
      );

      toast.success(data.message);
    } catch (error) {
      console.error("Update User Status Error:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleOpenRoleModal = (user: AdminUser) => {
    setRoleUser(user);
    setNewRole(user.role === "CUSTOMER" ? "PROVIDER" : "CUSTOMER");
  };

  const handleRoleChange = async () => {
    if (!roleUser) return;

    try {
      const token = getToken();

      if (!token) {
        toast.error("Please login again.");
        router.replace("/login");
        return;
      }

      setUpdatingUserId(roleUser._id);

      const response = await fetch(
        `${API_URL}/admin/users/${roleUser._id}/role`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role: newRole,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to change user role.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === roleUser._id
            ? { ...item, role: data.user.role }
            : item
        )
      );

      setRoleUser(null);
      toast.success(data.message);
    } catch (error) {
      console.error("Change User Role Error:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setUpdatingUserId(null);
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const roleMatch = role === "ALL" || user.role === role;

      const statusMatch =
        status === "ALL" ||
        (status === "ACTIVE" && user.isActive) ||
        (status === "INACTIVE" && !user.isActive);

      return searchMatch && roleMatch && statusMatch;
    });
  }, [users, search, role, status]);

  const totalCustomers = users.filter(
    (user) => user.role === "CUSTOMER"
  ).length;

  const totalProviders = users.filter(
    (user) => user.role === "PROVIDER"
  ).length;

  const inactiveUsers = users.filter((user) => !user.isActive).length;

  const handleReset = () => {
    setSearch("");
    setRole("ALL");
    setStatus("ALL");
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshKey((previous) => previous + 1);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            User Management
          </h1>
          <p className="mt-1 text-sm text-base-content/60">
            Manage and monitor all registered ServiceHub users.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="btn btn-primary gap-2"
        >
          <RefreshCw
            size={18}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Users size={25} />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Total Users</p>
              <h2 className="text-2xl font-bold">{users.length}</h2>
            </div>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-info/10 p-3 text-info">
              <Users size={25} />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Customers</p>
              <h2 className="text-2xl font-bold">{totalCustomers}</h2>
            </div>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-secondary/10 p-3 text-secondary">
              <UserRoundCheck size={25} />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Providers</p>
              <h2 className="text-2xl font-bold">{totalProviders}</h2>
            </div>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-error/10 p-3 text-error">
              <UserRoundX size={25} />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Inactive Users</p>
              <h2 className="text-2xl font-bold">{inactiveUsers}</h2>
            </div>
          </div>
        </div>
      </div>

      <AdminUserFilters
        search={search}
        role={role}
        status={status}
        onSearchChange={setSearch}
        onRoleChange={setRole}
        onStatusChange={setStatus}
        onReset={handleReset}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">All Users</h2>
          <span className="text-sm text-base-content/60">
            Showing {filteredUsers.length} of {users.length} users
          </span>
        </div>

        <AdminUserTable
          users={filteredUsers}
          onView={setSelectedUser}
          onStatusChange={handleStatusChange}
          onRoleChange={handleOpenRoleModal}
          updatingUserId={updatingUserId}
          currentAdminId={currentAdminId}
        />
      </div>

      <AdminUserDetailsModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {roleUser && (
        <div className="modal modal-open">
          <div className="modal-box max-w-md">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Change User Role</h3>
                <p className="mt-1 text-sm text-base-content/60">
                  Update the account role for {roleUser.name}.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setRoleUser(null)}
                className="btn btn-sm btn-circle btn-ghost"
                disabled={updatingUserId === roleUser._id}
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-5 rounded-xl bg-base-200 p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck size={22} className="text-primary" />
                <div>
                  <p className="font-semibold">{roleUser.name}</p>
                  <p className="text-sm text-base-content/60">
                    {roleUser.email}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm">
                <span className="badge badge-info">{roleUser.role}</span>
                <span className="text-base-content/50">→</span>
                <span className="badge badge-primary">{newRole}</span>
              </div>
            </div>

            <label className="label">
              <span className="label-text font-semibold">Select New Role</span>
            </label>

            <select
              value={newRole}
              onChange={(event) =>
                setNewRole(event.target.value as "CUSTOMER" | "PROVIDER")
              }
              className="select select-bordered w-full"
            >
              <option value="CUSTOMER">Customer</option>
              <option value="PROVIDER">Provider</option>
            </select>

            <p className="mt-2 text-xs text-base-content/60">
              Admin accounts cannot be changed through this option.
            </p>

            <div className="modal-action">
              <button
                type="button"
                onClick={() => setRoleUser(null)}
                className="btn btn-ghost"
                disabled={updatingUserId === roleUser._id}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleRoleChange}
                className="btn btn-primary"
                disabled={
                  updatingUserId === roleUser._id ||
                  newRole === roleUser.role
                }
              >
                {updatingUserId === roleUser._id ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Updating...
                  </>
                ) : (
                  "Update Role"
                )}
              </button>
            </div>
          </div>

          <div
            className="modal-backdrop"
            onClick={() => {
              if (updatingUserId !== roleUser._id) {
                setRoleUser(null);
              }
            }}
          />
        </div>
      )}
    </div>
  );
}
