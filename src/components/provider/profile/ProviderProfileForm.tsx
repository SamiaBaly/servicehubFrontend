
"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Camera, X, User, Phone } from "lucide-react";

export interface ProviderProfileData {
  name: string;
  phone: string;
  profileImage: File | null;
}

interface ProviderProfileFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProviderProfileData) => Promise<void>;
  loading: boolean;
  initialData: {
    name: string;
    phone?: string;
  };
  currentImage?: string;
}

export default function ProviderProfileForm({
  isOpen,
  onClose,
  onSubmit,
  loading,
  initialData,
  currentImage,
}: ProviderProfileFormProps) {
  const [formData, setFormData] = useState<ProviderProfileData>(() => ({
    name: initialData.name || "",
    phone: initialData.phone || "",
    profileImage: null,
  }));

  const [preview, setPreview] = useState("");

  if (!isOpen) return null;

  const API_BASE_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"
  ).replace(/\/api\/?$/, "");

  const imageUrl = preview
    ? preview
    : currentImage
      ? currentImage.startsWith("http")
        ? currentImage
        : `${API_BASE_URL}${currentImage}`
      : "";

  const handleChange = (field: "name" | "phone", value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleImageChange = (file: File | undefined) => {
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a JPG, JPEG, PNG or WEBP image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Profile image must be smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result as string);
    };

    reader.readAsDataURL(file);

    setFormData((previous) => ({
      ...previous,
      profileImage: file,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      return;
    }

    await onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-base-300 px-5 py-4">
          <div>
            <h2 className="text-xl font-bold">Edit Profile</h2>
            <p className="mt-1 text-sm text-base-content/60">
              Update your personal information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="btn btn-circle btn-ghost btn-sm"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-5">
            <div className="flex flex-col items-center gap-3">
              <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-base-200">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt="Profile preview"
                    fill
                    unoptimized
                    sizes="96px"
                    className="object-cover"
                  />
                ) : (
                  <User size={38} className="text-base-content/40" />
                )}
              </div>

              <label className="btn btn-outline btn-primary btn-sm cursor-pointer">
                <Camera size={16} />
                Change Photo
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  className="hidden"
                  disabled={loading}
                  onChange={(event) =>
                    handleImageChange(event.target.files?.[0])
                  }
                />
              </label>

              <p className="text-xs text-base-content/50">
                JPG, PNG or WEBP. Maximum 2MB.
              </p>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Full Name</span>
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
                />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="input input-bordered w-full pl-10"
                  value={formData.name}
                  onChange={(event) =>
                    handleChange("name", event.target.value)
                  }
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Phone Number</span>
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
                />
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="input input-bordered w-full pl-10"
                  value={formData.phone}
                  onChange={(event) =>
                    handleChange("phone", event.target.value)
                  }
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-base-300 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="btn btn-ghost"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || !formData.name.trim()}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-xs" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
