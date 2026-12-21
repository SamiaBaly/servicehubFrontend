
"use client";

import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Users, UserRoundCheck, UserRoundX } from "lucide-react";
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
            error instanceof Error
              ? error.message
              : "Something went wrong."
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

  const inactiveUsers = users.filter(
    (user) => !user.isActive
  ).length;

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
        />
      </div>

      <AdminUserDetailsModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
}
