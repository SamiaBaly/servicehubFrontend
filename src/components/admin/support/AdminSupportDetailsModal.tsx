
"use client";

import { useState } from "react";
import {
  X,
  UserRound,
  Mail,
  CalendarDays,
  MessageSquare,
  Save,
  LoaderCircle,
} from "lucide-react";
import { AdminSupportRequest } from "./AdminSupportTable";

interface AdminSupportDetailsModalProps {
  request: AdminSupportRequest | null;
  isOpen: boolean;
  isUpdating: boolean;
  onClose: () => void;
  onUpdate: (
    id: string,
    data: {
      status: AdminSupportRequest["status"];
      adminReply: string;
    }
  ) => void;
}

const statusOptions: AdminSupportRequest["status"][] = [
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
];

export default function AdminSupportDetailsModal({
  request,
  isOpen,
  isUpdating,
  onClose,
  onUpdate,
}: AdminSupportDetailsModalProps) {
  if (!isOpen || !request) return null;

  return (
    <SupportRequestForm
      key={request._id}
      request={request}
      isUpdating={isUpdating}
      onClose={onClose}
      onUpdate={onUpdate}
    />
  );
}

function SupportRequestForm({
  request,
  isUpdating,
  onClose,
  onUpdate,
}: {
  request: AdminSupportRequest;
  isUpdating: boolean;
  onClose: () => void;
  onUpdate: (
    id: string,
    data: {
      status: AdminSupportRequest["status"];
      adminReply: string;
    }
  ) => void;
}) {
  const [status, setStatus] =
    useState<AdminSupportRequest["status"]>(request.status);

  const [adminReply, setAdminReply] = useState(
    request.adminReply || ""
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onUpdate(request._id, {
      status,
      adminReply,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-300 bg-base-100 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-base-300 bg-base-100 px-6 py-4">
          <div>
            <h2 className="text-xl font-bold">Support Request Details</h2>
            <p className="mt-1 text-sm text-base-content/60">
              Review and manage this support request.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-circle btn-ghost btn-sm"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-base-200 p-4">
              <p className="mb-2 flex items-center gap-2 text-sm text-base-content/60">
                <UserRound size={16} />
                Customer Name
              </p>
              <p className="font-semibold">{request.name}</p>
            </div>

            <div className="rounded-xl bg-base-200 p-4">
              <p className="mb-2 flex items-center gap-2 text-sm text-base-content/60">
                <Mail size={16} />
                Email Address
              </p>
              <p className="break-all font-semibold">{request.email}</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-base-content/60">
              Subject
            </p>
            <div className="rounded-xl border border-base-300 p-4 font-semibold">
              {request.subject}
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-base-content/60">
              <MessageSquare size={16} />
              Message
            </p>
            <div className="whitespace-pre-wrap rounded-xl border border-base-300 p-4 text-sm leading-7">
              {request.message}
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-2 text-sm text-base-content/60">
              <CalendarDays size={16} />
              Submitted Date
            </p>
            <p className="font-medium">
              {request.createdAt
                ? new Date(request.createdAt).toLocaleString("en-GB")
                : "N/A"}
            </p>
          </div>

          <div className="divider">Manage Request</div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Request Status
            </label>

            <select
              value={status}
              onChange={(event) =>
                setStatus(
                  event.target.value as AdminSupportRequest["status"]
                )
              }
              className="select select-bordered w-full"
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Admin Reply
            </label>

            <textarea
              value={adminReply}
              onChange={(event) => setAdminReply(event.target.value)}
              rows={5}
              placeholder="Write a response to the customer..."
              className="textarea textarea-bordered w-full"
            />
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-base-300 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              disabled={isUpdating}
              className="btn btn-outline"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUpdating}
              className="btn btn-primary gap-2"
            >
              {isUpdating ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {isUpdating ? "Updating..." : "Update Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
