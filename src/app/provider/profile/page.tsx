
"use client";

import { useCallback, useEffect, useState } from "react";
import { UserRound, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import API_URL from "@/lib/api";
import ProviderProfileCard, {
  ProviderProfile,
} from "@/components/provider/profile/ProviderProfileCard";
import ProviderProfileForm, {
  ProviderProfileData,
} from "@/components/provider/profile/ProviderProfileForm";

interface ProfileResponse {
  success: boolean;
  message: string;
  user: ProviderProfile;
}

export default function ProviderProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState<ProviderProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = useCallback(async (isRefresh = false) => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const response = await fetch(`${API_URL}/provider/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data: ProfileResponse = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("servicehub_token");
        sessionStorage.removeItem("servicehub_token");
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");

        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load profile.");
      }

      setProfile(data.user);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";

      setError(message);

      if (isRefresh) {
        toast.error(message);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        await fetchProfile();
      } catch (error) {
        console.error("Load Provider Profile Error:", error);
      }
    };

    loadProfile();
  }, [fetchProfile]);

  const handleProfileUpdate = async (formData: ProviderProfileData) => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setSubmitting(true);

    try {
      const payload = new FormData();

      payload.append("name", formData.name.trim());
      payload.append("phone", formData.phone.trim());

      if (formData.profileImage) {
        payload.append("profileImage", formData.profileImage);
      }

      const response = await fetch(`${API_URL}/provider/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

      const data: ProfileResponse = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("servicehub_token");
        sessionStorage.removeItem("servicehub_token");
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");

        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update profile.");
      }

      setProfile(data.user);

      const storedUser =
        localStorage.getItem("servicehub_user") ||
        sessionStorage.getItem("servicehub_user");

      if (storedUser) {
        const updatedUser = {
          ...JSON.parse(storedUser),
          name: data.user.name,
          email: data.user.email,
          phone: data.user.phone,
          profileImage: data.user.profileImage,
        };

        if (localStorage.getItem("servicehub_user")) {
          localStorage.setItem(
            "servicehub_user",
            JSON.stringify(updatedUser)
          );
        } else {
          sessionStorage.setItem(
            "servicehub_user",
            JSON.stringify(updatedUser)
          );
        }

        window.dispatchEvent(new Event("auth-change"));
      }

      toast.success(data.message || "Profile updated successfully.");
      setModalOpen(false);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";

      toast.error(message);
      throw err;
    } finally {
      setSubmitting(false);
    }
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
          <div className="flex items-center gap-2">
            <UserRound size={26} className="text-primary" />
            <h1 className="text-2xl font-bold sm:text-3xl">
              My Profile
            </h1>
          </div>

          <p className="mt-2 text-sm text-base-content/60">
            Manage your provider account information.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchProfile(true)}
          disabled={refreshing}
          className="btn btn-outline btn-primary"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {error ? (
        <div className="alert alert-error">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => void fetchProfile()}
          >
            Try Again
          </button>
        </div>
      ) : profile ? (
        <ProviderProfileCard
          profile={profile}
          onEdit={() => setModalOpen(true)}
        />
      ) : (
        <div className="alert alert-warning">
          <span>Provider profile not found.</span>
        </div>
      )}

      {profile && (
        <ProviderProfileForm
          key={profile._id}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleProfileUpdate}
          loading={submitting}
          initialData={{
            name: profile.name,
            phone: profile.phone || "",
          }}
          currentImage={profile.profileImage}
        />
      )}
    </div>
  );
}
