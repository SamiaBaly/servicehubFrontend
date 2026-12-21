
"use client";

import { useState } from "react";
import {
  Settings,
  Bell,
  ShieldCheck,
  UserRound,
  LockKeyhole,
  Mail,
  MessageSquare,
  Save,
} from "lucide-react";
import { toast } from "react-toastify";

interface NotificationSettings {
  emailNotifications: boolean;
  bookingUpdates: boolean;
  promotionalUpdates: boolean;
}

const defaultSettings: NotificationSettings = {
  emailNotifications: true,
  bookingUpdates: true,
  promotionalUpdates: false,
};

const getInitialSettings = (): NotificationSettings => {
  if (typeof window === "undefined") {
    return defaultSettings;
  }

  const savedSettings = localStorage.getItem(
    "servicehub_notification_settings"
  );

  if (!savedSettings) {
    return defaultSettings;
  }

  try {
    return {
      ...defaultSettings,
      ...JSON.parse(savedSettings),
    };
  } catch {
    localStorage.removeItem("servicehub_notification_settings");
    return defaultSettings;
  }
};

export default function CustomerSettingsPage() {
  const [settings, setSettings] =
    useState<NotificationSettings>(getInitialSettings);

  const handleToggle = (key: keyof NotificationSettings) => {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handleSave = () => {
    localStorage.setItem(
      "servicehub_notification_settings",
      JSON.stringify(settings)
    );

    toast.success("Notification preferences saved successfully.");
  };

  return (
    <section className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <Settings size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Account Settings
            </h1>
            <p className="mt-1 text-sm text-base-content/60">
              Manage your account preferences and security.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <Bell size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">
                  Notification Preferences
                </h2>
                <p className="text-sm text-base-content/60">
                  Choose which notifications you want to receive.
                </p>
              </div>
            </div>

            <div className="divide-y divide-base-300">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-start gap-3">
                  <Mail size={20} className="mt-1 text-base-content/60" />
                  <div>
                    <p className="font-semibold">Email Notifications</p>
                    <p className="text-sm text-base-content/60">
                      Receive important updates through email.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  className="toggle toggle-primary"
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle("emailNotifications")}
                  aria-label="Email notifications"
                />
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-start gap-3">
                  <Bell size={20} className="mt-1 text-base-content/60" />
                  <div>
                    <p className="font-semibold">Booking Updates</p>
                    <p className="text-sm text-base-content/60">
                      Get updates about booking confirmation and status.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  className="toggle toggle-primary"
                  checked={settings.bookingUpdates}
                  onChange={() => handleToggle("bookingUpdates")}
                  aria-label="Booking updates"
                />
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-start gap-3">
                  <MessageSquare size={20} className="mt-1 text-base-content/60" />
                  <div>
                    <p className="font-semibold">Promotional Updates</p>
                    <p className="text-sm text-base-content/60">
                      Receive offers, discounts and service announcements.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  className="toggle toggle-primary"
                  checked={settings.promotionalUpdates}
                  onChange={() => handleToggle("promotionalUpdates")}
                  aria-label="Promotional updates"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button onClick={handleSave} className="btn btn-primary">
                <Save size={17} />
                Save Preferences
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-success/10 p-3 text-success">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Security & Privacy</h2>
                <p className="text-sm text-base-content/60">
                  Manage your account security.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-base-300 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <LockKeyhole size={21} className="mt-1 text-base-content/60" />
                <div>
                  <p className="font-semibold">Password & Security</p>
                  <p className="text-sm text-base-content/60">
                    Keep your account secure with a strong password.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  toast.info("Password change will be available soon.")
                }
              >
                Change Password
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-info/10 p-3 text-info">
                <UserRound size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Account Information</h2>
                <p className="text-sm text-base-content/60">
                  Your account access and status.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-base-300 p-4">
              <div>
                <p className="font-semibold">Account Status</p>
                <p className="mt-1 text-sm text-base-content/60">
                  Your ServiceHub customer account is active.
                </p>
              </div>
              <span className="badge badge-success badge-outline">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
