
"use client";

import { useState } from "react";
import {
  X,
  LockKeyhole,
  Eye,
  EyeOff,
  Save,
  LoaderCircle,
} from "lucide-react";

interface AdminPasswordFormProps {
  isOpen: boolean;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => void;
}

export default function AdminPasswordForm({
  isOpen,
  isSaving,
  onClose,
  onSubmit,
}: AdminPasswordFormProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (newPassword.length < 6) {
      return;
    }

    if (newPassword !== confirmPassword) {
      return;
    }

    onSubmit({
      currentPassword,
      newPassword,
      confirmPassword,
    });
  };

  const passwordFields = [
    {
      label: "Current Password",
      value: currentPassword,
      setter: setCurrentPassword,
      visible: showCurrent,
      toggle: () => setShowCurrent((previous) => !previous),
    },
    {
      label: "New Password",
      value: newPassword,
      setter: setNewPassword,
      visible: showNew,
      toggle: () => setShowNew((previous) => !previous),
    },
    {
      label: "Confirm New Password",
      value: confirmPassword,
      setter: setConfirmPassword,
      visible: showConfirm,
      toggle: () => setShowConfirm((previous) => !previous),
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-base-300 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <LockKeyhole size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold">Change Password</h2>
              <p className="text-sm text-base-content/60">
                Update your admin account password.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="btn btn-circle btn-ghost btn-sm"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {passwordFields.map((field) => (
            <div key={field.label}>
              <label className="mb-2 block text-sm font-semibold">
                {field.label}
              </label>

              <div className="relative">
                <input
                  type={field.visible ? "text" : "password"}
                  value={field.value}
                  onChange={(event) => field.setter(event.target.value)}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  required
                  minLength={field.label === "Current Password" ? 1 : 6}
                  disabled={isSaving}
                  className="input input-bordered w-full pr-12"
                />

                <button
                  type="button"
                  onClick={field.toggle}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
                  aria-label={`Toggle ${field.label} visibility`}
                >
                  {field.visible ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          ))}

          <p className="text-xs text-base-content/60">
            Your new password must contain at least 6 characters.
          </p>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-base-300 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="btn btn-outline"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                isSaving ||
                !currentPassword ||
                newPassword.length < 6 ||
                newPassword !== confirmPassword
              }
              className="btn btn-primary gap-2"
            >
              {isSaving ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {isSaving ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
