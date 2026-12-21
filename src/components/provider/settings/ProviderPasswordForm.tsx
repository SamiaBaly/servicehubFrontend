
"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, X } from "lucide-react";

export interface ProviderPasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface ProviderPasswordFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProviderPasswordData) => Promise<void>;
  loading: boolean;
}

const initialFormData: ProviderPasswordData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function ProviderPasswordForm({
  isOpen,
  onClose,
  onSubmit,
  loading,
}: ProviderPasswordFormProps) {
  const [formData, setFormData] =
    useState<ProviderPasswordData>(initialFormData);

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleChange = (field: keyof ProviderPasswordData, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.newPassword.length < 6) {
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      return;
    }

    await onSubmit(formData);
    setFormData(initialFormData);
  };

  const handleClose = () => {
    if (loading) return;

    setFormData(initialFormData);
    onClose();
  };

  const togglePassword = (field: keyof typeof showPasswords) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  if (!isOpen) return null;

  const passwordFields = [
    {
      name: "currentPassword" as const,
      label: "Current Password",
      key: "current" as const,
      placeholder: "Enter current password",
    },
    {
      name: "newPassword" as const,
      label: "New Password",
      key: "new" as const,
      placeholder: "Enter new password",
    },
    {
      name: "confirmPassword" as const,
      label: "Confirm New Password",
      key: "confirm" as const,
      placeholder: "Confirm new password",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-base-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-base-300 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Lock size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold">Change Password</h2>
              <p className="text-sm text-base-content/60">
                Update your account password
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          {passwordFields.map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-semibold">
                {field.label}
              </label>

              <div className="relative">
                <input
                  type={showPasswords[field.key] ? "text" : "password"}
                  value={formData[field.name]}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                  placeholder={field.placeholder}
                  required
                  minLength={field.name === "currentPassword" ? undefined : 6}
                  className="input input-bordered w-full pr-12"
                />

                <button
                  type="button"
                  onClick={() => togglePassword(field.key)}
                  className="btn btn-ghost btn-sm btn-circle absolute right-2 top-1/2 -translate-y-1/2"
                  aria-label={
                    showPasswords[field.key]
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPasswords[field.key] ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          ))}

          {formData.newPassword &&
            formData.newPassword.length < 6 && (
              <p className="text-sm text-error">
                Password must be at least 6 characters long.
              </p>
            )}

          {formData.confirmPassword &&
            formData.newPassword !== formData.confirmPassword && (
              <p className="text-sm text-error">
                Passwords do not match.
              </p>
            )}

          <div className="flex flex-col-reverse gap-3 border-t border-base-300 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="btn btn-outline"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                loading ||
                !formData.currentPassword ||
                formData.newPassword.length < 6 ||
                formData.newPassword !== formData.confirmPassword
              }
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Updating...
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
