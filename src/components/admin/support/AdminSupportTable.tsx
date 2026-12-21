
"use client";

import { Eye, Mail, UserRound } from "lucide-react";

export interface AdminSupportRequest {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  adminReply?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AdminSupportTableProps {
  requests: AdminSupportRequest[];
  onView: (request: AdminSupportRequest) => void;
}

const statusStyles: Record<AdminSupportRequest["status"], string> = {
  OPEN: "badge-warning",
  IN_PROGRESS: "badge-info",
  RESOLVED: "badge-success",
  CLOSED: "badge-ghost",
};

export default function AdminSupportTable({
  requests,
  onView,
}: AdminSupportTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="bg-base-200 text-base-content">
              <th>Customer</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Submitted Date</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-base-content/60">
                  No support requests found.
                </td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request._id} className="hover:bg-base-200/50">
                  <td>
                    <div className="flex min-w-48 items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <UserRound size={19} />
                      </div>
                      <div>
                        <p className="font-semibold">{request.name}</p>
                        <p className="flex items-center gap-1 text-xs text-base-content/60">
                          <Mail size={12} />
                          {request.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <p className="max-w-64 truncate font-medium">
                      {request.subject}
                    </p>
                  </td>

                  <td>
                    <span
                      className={`badge ${statusStyles[request.status]}`}
                    >
                      {request.status.replace("_", " ")}
                    </span>
                  </td>

                  <td className="whitespace-nowrap text-sm text-base-content/70">
                    {request.createdAt
                      ? new Date(request.createdAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )
                      : "N/A"}
                  </td>

                  <td>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onView(request)}
                        className="btn btn-sm btn-outline btn-primary gap-2"
                      >
                        <Eye size={15} />
                        View Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
