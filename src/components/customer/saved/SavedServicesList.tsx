
"use client";

import { useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import SavedServiceCard from "./SavedServiceCard";
import type { Service } from "@/types/service";

export interface SavedServiceItem {
  _id: string;
  savedAt: string;
  service: Service;
}

interface SavedServicesListProps {
  savedServices: SavedServiceItem[];
  loading: boolean;
  onRemove: (serviceId: string) => Promise<void>;
}

export default function SavedServicesList({
  savedServices,
  loading,
  onRemove,
}: SavedServicesListProps) {
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleRemove = async (serviceId: string) => {
    try {
      setRemovingId(serviceId);
      await onRemove(serviceId);
      toast.success("Service removed from saved list.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to remove service."
      );
    } finally {
      setRemovingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={35} />
      </div>
    );
  }

  if (savedServices.length === 0) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-2xl border border-dashed border-base-300 bg-base-100 px-5 text-center">
        <div className="mb-4 rounded-full bg-primary/10 p-5 text-primary">
          <Heart size={35} />
        </div>

        <h3 className="text-xl font-bold">No Saved Services Yet</h3>

        <p className="mt-2 max-w-md text-sm text-base-content/60">
          Save your favorite services to find them easily whenever you need
          them.
        </p>

        <a href="/services" className="btn btn-primary mt-5">
          Explore Services
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {savedServices.map((item) => (
        <SavedServiceCard
          key={item._id}
          service={item.service}
          savedAt={item.savedAt}
          onRemove={handleRemove}
          removing={removingId === item.service._id}
        />
      ))}
    </div>
  );
}
