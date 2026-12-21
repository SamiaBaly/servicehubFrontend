
"use client";

import { useState } from "react";
import {
  Bell,
  Mail,
  CalendarCheck,
  Users,
  BriefcaseBusiness,
  Save,
} from "lucide-react";
import { toast } from "react-toastify";

interface NotificationPreferences {
  emailNotifications: boolean;
  bookingUpdates: boolean;
  newUserNotifications: boolean;
  serviceApprovalNotifications: boolean;
}

const defaultPreferences: NotificationPreferences = {
  emailNotifications: true,
  bookingUpdates: true,
  newUserNotifications: true,
  serviceApprovalNotifications: true,
};

const notificationOptions = [
  {
    key: "emailNotifications",
    title: "Email Notifications",
    description: "Receive important platform notifications through email.",
    icon: Mail,
  },
  {
    key: "bookingUpdates",
    title: "Booking Updates",
    description: "Get notified when booking status changes.",
    icon: CalendarCheck,
  },
  {
    key: "newUserNotifications",
    title: "New User Notifications",
    description: "Get notified when a new user registers.",
    icon: Users,
  },
  {
    key: "serviceApprovalNotifications",
    title: "Service Approval Notifications",
    description: "Get notified about service approval requests.",
    icon: BriefcaseBusiness,
  },
] as const;

const loadPreferences = (): NotificationPreferences => {
  if (typeof window === "undefined") {
    return defaultPreferences;
  }

  try {
    const savedPreferences = localStorage.getItem(
      "servicehub_admin_notifications"
    );

    if (!savedPreferences) return defaultPreferences;

    const parsed = JSON.parse(savedPreferences);

    return {
      emailNotifications:
        typeof parsed.emailNotifications === "boolean"
          ? parsed.emailNotifications
          : defaultPreferences.emailNotifications,
      bookingUpdates:
        typeof parsed.bookingUpdates === "boolean"
          ? parsed.bookingUpdates
          : defaultPreferences.bookingUpdates,
      newUserNotifications:
        typeof parsed.newUserNotifications === "boolean"
          ? parsed.newUserNotifications
          : defaultPreferences.newUserNotifications,
      serviceApprovalNotifications:
        typeof parsed.serviceApprovalNotifications === "boolean"
          ? parsed.serviceApprovalNotifications
          : defaultPreferences.serviceApprovalNotifications,
    };
  } catch (error) {
    console.error("Load Admin Notification Preferences Error:", error);
    return defaultPreferences;
  }
};

export default function AdminNotificationPreferences() {
  const [preferences, setPreferences] =
    useState<NotificationPreferences>(loadPreferences);

  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (key: keyof NotificationPreferences) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handleSave = () => {
    try {
      setIsSaving(true);

      localStorage.setItem(
        "servicehub_admin_notifications",
        JSON.stringify(preferences)
      );

      toast.success("Notification preferences saved successfully.");
    } catch (error) {
      console.error("Save Admin Notification Preferences Error:", error);
      toast.error("Failed to save notification preferences.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Bell size={23} />
        </div>

        <div>
          <h2 className="text-lg font-bold">Notification Preferences</h2>
          <p className="text-sm text-base-content/60">
            Manage the notifications you want to receive.
          </p>
        </div>
      </div>

      <div className="divide-y divide-base-300">
        {notificationOptions.map((option) => {
          const Icon = option.icon;

          return (
            <div
              key={option.key}
              className="flex flex-col justify-between gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 text-base-content/60">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="font-semibold">{option.title}</h3>
                  <p className="mt-1 text-sm text-base-content/60">
                    {option.description}
                  </p>
                </div>
              </div>

              <input
                type="checkbox"
                className="toggle toggle-primary"
                checked={preferences[option.key]}
                onChange={() => handleToggle(option.key)}
                aria-label={option.title}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-end border-t border-base-300 pt-5">
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="btn btn-primary gap-2"
        >
          <Save size={17} />
          {isSaving ? "Saving..." : "Save Preferences"}
        </button>
      </div>
    </div>
  );
}
