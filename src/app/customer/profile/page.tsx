
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import ProfileSummary from "@/components/customer/profile/ProfileSummary";
import ProfileInformation, {
  type CustomerProfile,
} from "@/components/customer/profile/ProfileInformation";

export default function CustomerProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const getToken = () =>
    localStorage.getItem("servicehub_token") ||
    sessionStorage.getItem("servicehub_token");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = getToken();

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/customer/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("servicehub_token");
          sessionStorage.removeItem("servicehub_token");
          localStorage.removeItem("servicehub_user");
          sessionStorage.removeItem("servicehub_user");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile.");
        }

        setProfile(data.user);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleUpdateProfile = async (updatedData: {
    name: string;
    phone: string;
    profileImage?: File;
  }) => {
    const token = getToken();

    if (!token) {
      router.replace("/login");
      throw new Error("Please login again.");
    }

    setSaving(true);

    try {
      const formData = new FormData();

      formData.append("name", updatedData.name);
      formData.append("phone", updatedData.phone);

      if (updatedData.profileImage) {
        formData.append("profileImage", updatedData.profileImage);
      }

      const response = await fetch(`${API_URL}/customer/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile.");
      }

      setProfile(data.user);
      toast.success("Profile updated successfully.");

      const storedUser =
        localStorage.getItem("servicehub_user") ||
        sessionStorage.getItem("servicehub_user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        const updatedUser = { ...parsedUser, ...data.user };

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

        window.dispatchEvent(new Event("servicehub-auth-change"));
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Profile update failed.";

      toast.error(message);
      throw error;
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <p className="font-semibold text-error">
          {error || "Profile not found."}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="btn btn-primary btn-sm mt-5"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <UserRound size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              My Profile
            </h1>
            <p className="mt-1 text-sm text-base-content/60">
              View and manage your account information.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <ProfileSummary profile={profile} />

          <ProfileInformation
            profile={profile}
            saving={saving}
            onSave={handleUpdateProfile}
          />
        </div>
      </div>
    </section>
  );
}
