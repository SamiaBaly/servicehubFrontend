
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  RefreshCw,
  Plus,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";
import ProviderServicesList from "@/components/provider/services/ProviderServicesList";
import ProviderServiceForm, {
  ProviderServiceFormData,
} from "@/components/provider/services/ProviderServiceForm";
import { ProviderService } from "@/components/provider/services/ProviderServiceCard";

interface ServicesResponse {
  success: boolean;
  message: string;
  totalServices: number;
  services: ProviderService[];
}

export default function ProviderServicesPage() {
  const router = useRouter();

  const [services, setServices] = useState<ProviderService[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [selectedService, setSelectedService] =
    useState<ProviderService | null>(null);

  const [serviceToDelete, setServiceToDelete] =
    useState<ProviderService | null>(null);

  const fetchServices = useCallback(async () => {
    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/provider/services`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      const data: ServicesResponse = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("servicehub_token");
        sessionStorage.removeItem("servicehub_token");
        localStorage.removeItem("servicehub_user");
        sessionStorage.removeItem("servicehub_user");

        toast.error("Please login with a provider account.");
        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load services.");
      }

      setServices(data.services || []);
    } catch (error) {
      console.error("Provider Services Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load services."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const loadServices = async () => {
      await fetchServices();
    };

    loadServices();
  }, [fetchServices]);

  const getToken = () => {
    return (
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token")
    );
  };

  const handleCreateService = async (
    formData: ProviderServiceFormData
  ) => {
    const token = getToken();

    if (!token) {
      router.replace("/login");
      throw new Error("Please login again.");
    }

    try {
      setSubmitting(true);

      const payload = new FormData();

      payload.append("name", formData.name);
      payload.append("description", formData.description);
      payload.append("category", formData.category);
      payload.append("price", formData.price);
      payload.append("duration", formData.duration);

      if (formData.image) {
        payload.append("image", formData.image);
      }

      const response = await fetch(`${API_URL}/provider/services`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        toast.error("Your session has expired. Please login again.");
        router.replace("/login");
        throw new Error("Your session has expired.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to create service.");
      }

      toast.success(data.message || "Service submitted successfully.");

      setModalOpen(false);
      setSelectedService(null);

      await fetchServices();
    } catch (error) {
      console.error("Create Provider Service Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to create service."
      );

      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateService = async (
    formData: ProviderServiceFormData
  ) => {
    if (!selectedService) return;

    const token = getToken();

    if (!token) {
      router.replace("/login");
      throw new Error("Please login again.");
    }

    try {
      setSubmitting(true);

      const payload = new FormData();

      payload.append("name", formData.name);
      payload.append("description", formData.description);
      payload.append("category", formData.category);
      payload.append("price", formData.price);
      payload.append("duration", formData.duration);

      if (formData.image) {
        payload.append("image", formData.image);
      }

      const response = await fetch(
        `${API_URL}/provider/services/${selectedService._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: payload,
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        toast.error("Your session has expired. Please login again.");
        router.replace("/login");
        throw new Error("Your session has expired.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update service.");
      }

      toast.success(data.message || "Service updated successfully.");

      setModalOpen(false);
      setSelectedService(null);

      await fetchServices();
    } catch (error) {
      console.error("Update Provider Service Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update service."
      );

      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteService = async () => {
    if (!serviceToDelete) return;

    const token = getToken();

    if (!token) {
      router.replace("/login");
      toast.error("Please login again.");
      return;
    }

    try {
      setDeleting(true);

      const response = await fetch(
        `${API_URL}/provider/services/${serviceToDelete._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        toast.error("Your session has expired. Please login again.");
        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to delete service.");
      }

      toast.success(data.message || "Service deleted successfully.");

      setServiceToDelete(null);

      await fetchServices();
    } catch (error) {
      console.error("Delete Provider Service Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete service."
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleEditService = (service: ProviderService) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    if (submitting) return;

    setModalOpen(false);
    setSelectedService(null);
  };

  const handleFormSubmit = async (
    formData: ProviderServiceFormData
  ) => {
    if (selectedService) {
      await handleUpdateService(formData);
    } else {
      await handleCreateService(formData);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            My Services
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            Manage and monitor all your service listings.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={fetchServices}
            disabled={loading}
            className="btn btn-outline btn-primary"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedService(null);
              setModalOpen(true);
            }}
            className="btn btn-primary"
          >
            <Plus size={18} />
            Add Service
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-base-300 bg-base-100 p-5">
        <div>
          <p className="text-sm text-base-content/60">
            Total Services
          </p>

          <h2 className="mt-1 text-3xl font-bold">
            {services.length}
          </h2>
        </div>

        <div className="rounded-xl bg-primary/10 p-4 text-primary">
          <Plus size={25} />
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-64 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <ProviderServicesList
          services={services}
          onEdit={handleEditService}
          onDelete={setServiceToDelete}
        />
      )}

      <ProviderServiceForm
        key={selectedService?._id || "new-service"}
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        loading={submitting}
        initialData={
          selectedService
            ? {
              name: selectedService.name,
              description: selectedService.description,
              category: selectedService.category,
              price: String(selectedService.price),
              duration: selectedService.duration,
              image: null,
            }
            : undefined
        }
        currentImage={selectedService?.image}
        mode={selectedService ? "edit" : "create"}
      />

      {serviceToDelete && (
        <div className="modal modal-open z-[110]">
          <div className="modal-box max-w-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-error/10 p-3 text-error">
                  <AlertTriangle size={24} />
                </div>

                <h3 className="text-lg font-bold">
                  Delete Service?
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setServiceToDelete(null)}
                disabled={deleting}
                className="btn btn-ghost btn-circle btn-sm"
                aria-label="Close confirmation"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-5 text-sm text-base-content/70">
              Are you sure you want to delete{" "}
              <strong className="text-base-content">
                {serviceToDelete.name}
              </strong>
              ?
            </p>

            <p className="mt-2 text-sm text-base-content/60">
              This service will become inactive and will no longer
              appear in public listings. Existing booking history
              will remain محفوظ.
            </p>

            <div className="modal-action">
              <button
                type="button"
                onClick={() => setServiceToDelete(null)}
                disabled={deleting}
                className="btn btn-ghost"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteService}
                disabled={deleting}
                className="btn btn-error"
              >
                {deleting ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Confirm Delete
                  </>
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            className="modal-backdrop"
            onClick={() => {
              if (!deleting) setServiceToDelete(null);
            }}
            aria-label="Close confirmation"
          />
        </div>
      )}
    </div>
  );
}
