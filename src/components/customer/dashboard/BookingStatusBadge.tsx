
import type { BookingStatus } from "@/types/booking";

interface BookingStatusBadgeProps {
  status: BookingStatus;
}

const statusStyles: Record<BookingStatus, string> = {
  PENDING: "badge-warning",
  CONFIRMED: "badge-info",
  IN_PROGRESS: "badge-primary",
  COMPLETED: "badge-success",
  CANCELLED: "badge-error",
};

export default function BookingStatusBadge({
  status,
}: BookingStatusBadgeProps) {
  return (
    <span className={`badge ${statusStyles[status]} badge-outline font-semibold`}>
      {status.replace("_", " ")}
    </span>
  );
}
