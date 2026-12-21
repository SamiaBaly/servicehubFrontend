
"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { ImagePlus, X } from "lucide-react";

export interface ProviderServiceFormData {
  name: string;
  description: string;
  category: string;
  price: string;
  duration: string;
  image: File | null;
}

interface ProviderServiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProviderServiceFormData) => Promise<void>;
  loading: boolean;
  initialData?: ProviderServiceFormData;
  mode?: "create" | "edit";
  currentImage?: string;
}

const categories = [
  "Home Repair",
  "Cleaning",
  "Plumbing",
  "Electrical",
  "Painting",
  "AC Repair",
  "Other",
];

const initialFormData: ProviderServiceFormData = {
  name: "",
  description: "",
  category: "",
  price: "",
  duration: "",
  image: null,
};

export default function ProviderServiceForm({
  isOpen,
  onClose,
  onSubmit,
  loading,
  initialData,
  mode = "create",
  currentImage,
}: ProviderServiceFormProps) {
  const [formData, setFormData] =
    useState<ProviderServiceFormData>(() =>
      initialData
        ? { ...initialData, image: null }
        : { ...initialFormData }
    );

  const [preview, setPreview] = useState("");

  const resetForm = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFormData({ ...initialFormData });
    setPreview("");
  };

  const handleClose = () => {
    if (loading) return;

    resetForm();
    onClose();
  };

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      event.target.value = "";
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFormData((previous) => ({
      ...previous,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFormData((previous) => ({
      ...previous,
      image: null,
    }));

    setPreview("");
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    await onSubmit(formData);

    resetForm();
  };

  const imageUrl = currentImage
    ? currentImage.startsWith("http")
      ? currentImage
      : `${(
        process.env.NEXT_PUBLIC_API_URL ||
        "http://localhost:5001/api"
      ).replace(/\/api\/?$/, "")}${currentImage}`
    : "";

  if (!isOpen) return null;

  return (
    <div className="modal modal-open z-[100]">
      <div className="modal-box max-w-3xl p-0">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-base-300 bg-base-100 px-6 py-4">
          <div>
            <h2 className="text-xl font-bold">
              {mode === "edit" ? "Edit Service" : "Add New Service"}
            </h2>

            <p className="mt-1 text-sm text-base-content/60">
              {mode === "edit"
                ? "Update your service information."
                : "Enter your service information."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="btn btn-ghost btn-circle btn-sm"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Service Name *
                </legend>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Professional Home Cleaning"
                  className="input input-bordered w-full"
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Category *
                </legend>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                  required
                >
                  <option value="">Select category</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Price (BDT) *
                </legend>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter service price"
                  min="0"
                  step="0.01"
                  className="input input-bordered w-full"
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Duration *
                </legend>

                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g. 2 hours"
                  className="input input-bordered w-full"
                  required
                />
              </fieldset>
            </div>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Description *
              </legend>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your service in detail..."
                className="textarea textarea-bordered min-h-28 w-full"
                required
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Service Image
              </legend>

              {preview ? (
                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-base-300">
                  <img
                    src={preview}
                    alt="Service preview"
                    className="h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="btn btn-circle btn-sm btn-error absolute right-3 top-3"
                    aria-label="Remove image"
                  >
                    <X size={17} />
                  </button>
                </div>
              ) : mode === "edit" && imageUrl ? (
                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-base-300">
                  <img
                    src={imageUrl}
                    alt="Current service image"
                    className="h-full w-full object-cover"
                  />

                  <span className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-3 py-1 text-xs text-white">
                    Current Image
                  </span>
                </div>
              ) : (
                <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-base-300 bg-base-200/50 p-5 text-center hover:border-primary">
                  <ImagePlus size={30} className="text-primary" />

                  <span className="mt-2 font-semibold">
                    Click to upload an image
                  </span>

                  <span className="mt-1 text-xs text-base-content/50">
                    JPG, PNG or WEBP (Maximum 5MB)
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}

              {mode === "edit" && imageUrl && !preview && (
                <label className="btn btn-outline btn-sm mt-3 w-fit cursor-pointer">
                  <ImagePlus size={16} />
                  Change Image

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </fieldset>
          </div>

          <div className="flex justify-end gap-3 border-t border-base-300 bg-base-100 px-6 py-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="btn btn-ghost"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary min-w-36"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  {mode === "edit" ? "Updating..." : "Submitting..."}
                </>
              ) : mode === "edit" ? (
                "Update Service"
              ) : (
                "Submit Service"
              )}
            </button>
          </div>
        </form>
      </div>

      <button
        type="button"
        className="modal-backdrop"
        onClick={handleClose}
        aria-label="Close modal"
        disabled={loading}
      />
    </div>
  );
}
