
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import SavedServicesList, {
  type SavedServiceItem,
} from "@/components/customer/saved/SavedServicesList";

export default function SavedServicesPage() {
  const router = useRouter();

  const [savedServices, setSavedServices] = useState<SavedServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getToken = () =>
    localStorage.getItem("servicehub_token") ||
    sessionStorage.getItem("servicehub_token");

  useEffect(() => {
    const fetchSavedServices = async () => {
      const token = getToken();

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/saved-services`, {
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
          throw new Error(data.message || "Failed to load saved services.");
        }

        setSavedServices(data.savedServices || []);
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

    fetchSavedServices();
  }, [router]);

  const handleRemove = async (serviceId: string) => {
    const token = getToken();

    if (!token) {
      router.replace("/login");
      throw new Error("Please login again.");
    }

    const response = await fetch(
      `${API_URL}/saved-services/${serviceId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to remove service.");
    }

    setSavedServices((previous) =>
      previous.filter((item) => item.service._id !== serviceId)
    );
  };

  const handleRetry = () => {
    setError("");
    setLoading(true);

    const token = getToken();

    if (!token) {
      router.replace("/login");
      return;
    }

    fetch(`${API_URL}/saved-services`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load saved services.");
        }

        setSavedServices(data.savedServices || []);
      })
      .catch((error) => {
        setError(
          error instanceof Error ? error.message : "Something went wrong."
        );
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <Heart size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-bold sm:text-3xl">
                  Saved Services
                </h1>
                <p className="mt-1 text-sm text-base-content/60">
                  Your favorite services in one place.
                </p>
              </div>
            </div>
          </div>

          {!loading && !error && (
            <div className="badge badge-primary badge-lg">
              {savedServices.length} Saved
            </div>
          )}
        </div>

        {error ? (
          <div className="rounded-2xl border border-error/30 bg-base-100 p-8 text-center">
            <p className="font-semibold text-error">{error}</p>

            <button
              onClick={handleRetry}
              className="btn btn-primary btn-sm mt-4"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        ) : (
          <SavedServicesList
            savedServices={savedServices}
            loading={loading}
            onRemove={handleRemove}
          />
        )}
      </div>
    </div>
  );
}
