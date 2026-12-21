
"use client";

import { useCallback, useEffect, useState } from "react";
import { Settings, LockKeyhole, ShieldCheck, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import AdminAccountInformation, {
  AdminAccount,
} from "@/components/admin/settings/AdminAccountInformation";
import AdminNotificationPreferences from "@/components/admin/settings/AdminNotificationPreferences";
import AdminPasswordForm from "@/components/admin/settings/AdminPasswordForm";

interface AdminSettingsResponse {
  success: boolean;
  message: string;
  admin: AdminAccount;
}

interface PasswordUpdateData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const getAuthToken = () => {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("servicehub_token") ||
    sessionStorage.getItem("servicehub_token")
  );
};

export default function AdminSettingsPage() {
  const [admin, setAdmin] = useState<AdminAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const fetchAdminSettings = useCallback(async () => {
    try {
      const token = getAuthToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/settings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data: AdminSettingsResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load admin settings.");
      }

      setAdmin(data.admin);
    } catch (error) {
      console.error("Fetch Admin Settings Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load admin settings."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadSettings = async () => {
      await fetchAdminSettings();
    };

    loadSettings();
  }, [fetchAdminSettings]);

  const handlePasswordUpdate = async (passwordData: PasswordUpdateData) => {
    try {
      setIsSavingPassword(true);

      const token = getAuthToken();

      if (!token) {
        toast.error("Please login as an admin.");
        return;
      }

      const response = await fetch(
        `${API_URL}/admin/settings/change-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(passwordData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to change password.");
      }

      toast.success("Admin password changed successfully.");
      setIsPasswordModalOpen(false);
    } catch (error) {
      console.error("Admin Password Update Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to change admin password."
      );
    } finally {
      setIsSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="mb-2 flex items-center gap-2 text-primary">
          <Settings size={22} />
          <span className="text-sm font-semibold">Account Configuration</span>
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">Admin Settings</h1>

        <p className="mt-2 text-sm text-base-content/60">
          Manage your administrator account, notifications and security.
        </p>
      </div>

      {isLoading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-base-300 bg-base-100">
          <LoaderCircle size={32} className="animate-spin text-primary" />
        </div>
      ) : (
        <AdminAccountInformation admin={admin} />
      )}

      <AdminNotificationPreferences />

      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShieldCheck size={23} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Security & Privacy</h2>
            <p className="text-sm text-base-content/60">
              Protect your administrator account.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-base-300 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="mt-1 text-base-content/60">
              <LockKeyhole size={21} />
            </div>

            <div>
              <h3 className="font-semibold">Password & Security</h3>
              <p className="mt-1 text-sm text-base-content/60">
                Update your password regularly to keep your account secure.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPasswordModalOpen(true)}
            className="btn btn-outline btn-primary"
          >
            Change Password
          </button>
        </div>
      </div>

      <AdminPasswordForm
        isOpen={isPasswordModalOpen}
        isSaving={isSavingPassword}
        onClose={() => setIsPasswordModalOpen(false)}
        onSubmit={handlePasswordUpdate}
      />
    </div>
  );
}
