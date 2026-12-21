
"use client";

import { useRef, useState } from "react";
import {
  Camera,
  X,
  UserRound,
  Mail,
  Phone,
  Save,
  Pencil,
} from "lucide-react";
import { toast } from "react-toastify";

export interface CustomerProfile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: string;
  createdAt: string;
}

interface ProfileInformationProps {
  profile: CustomerProfile;
  saving: boolean;
  onSave: (data: {
    name: string;
    phone: string;
    profileImage?: File;
  }) => Promise<void>;
}

export default function ProfileInformation({
  profile,
  saving,
  onSave,
}: ProfileInformationProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone || "");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | undefined>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const imageUrl = profile.profileImage
    ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${profile.profileImage}`
    : "";

  const getInitials = (value: string) =>
    value
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const openModal = () => {
    setName(profile.name);
    setPhone(profile.phone || "");
    setImageFile(undefined);
    setImagePreview(null);
    setIsModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required.");
      return;
    }

    await onSave({
      name: name.trim(),
      phone: phone.trim(),
      profileImage: imageFile,
    });

    setIsModalOpen(false);
  };

  const displayedImage = imagePreview || imageUrl;

  return (
    <>
      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Personal Information</h2>
            <p className="mt-1 text-sm text-base-content/60">
              Manage your personal account details.
            </p>
          </div>

          <button
            type="button"
            onClick={openModal}
            className="btn btn-primary btn-sm"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl bg-base-200/60 p-4">
            <UserRound className="text-primary" size={20} />
            <div className="min-w-0">
              <p className="text-xs text-base-content/60">Full Name</p>
              <p className="truncate font-semibold">{profile.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-base-200/60 p-4">
            <Mail className="text-primary" size={20} />
            <div className="min-w-0">
              <p className="text-xs text-base-content/60">Email Address</p>
              <p className="truncate font-semibold">{profile.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-base-200/60 p-4">
            <Phone className="text-primary" size={20} />
            <div className="min-w-0">
              <p className="text-xs text-base-content/60">Phone Number</p>
              <p className="font-semibold">{profile.phone || "Not provided"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-base-200/60 p-4">
            <UserRound className="text-primary" size={20} />
            <div>
              <p className="text-xs text-base-content/60">Account Role</p>
              <p className="font-semibold">{profile.role}</p>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal modal-open z-50">
          <div className="modal-box max-w-lg p-0">
            <div className="flex items-center justify-between border-b border-base-300 p-5">
              <div>
                <h3 className="text-xl font-bold">Edit Profile</h3>
                <p className="mt-1 text-sm text-base-content/60">
                  Update your personal information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="btn btn-circle btn-ghost btn-sm"
                disabled={saving}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-5 p-5">
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-base-300 bg-primary/10 text-2xl font-bold text-primary">
                      {displayedImage ? (
                        <img
                          src={displayedImage}
                          alt="Profile preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        getInitials(name || "Customer")
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn btn-primary btn-circle btn-sm absolute bottom-0 right-0"
                      aria-label="Upload profile image"
                    >
                      <Camera size={17} />
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  <p className="mt-3 text-xs text-base-content/60">
                    JPG, PNG or WEBP. Maximum 2MB.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input input-bordered w-full"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    className="input input-bordered w-full"
                    disabled
                  />
                  <p className="mt-1 text-xs text-base-content/50">
                    Email address cannot be changed here.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input input-bordered w-full"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-base-300 p-5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-ghost"
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                    <Save size={17} />
                  )}
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          <button
            type="button"
            className="modal-backdrop"
            aria-label="Close modal"
            onClick={() => setIsModalOpen(false)}
            disabled={saving}
          />
        </div>
      )}
    </>
  );
}
