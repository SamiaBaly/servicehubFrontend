
import Link from "next/link";
import { CalendarDays, ArrowRight, UserRound } from "lucide-react";

interface RecentBooking {
  _id: string;
  customer: {
    name: string;
    email: string;
  } | null;
  service: {
    name: string;
    category: string;
    price: number;
  } | null;
  bookingDate: string;
  timeSlot: string;
  status: string;
  price: number;
}

interface RecentBookingsProps {
  bookings: RecentBooking[];
}

export default function RecentBookings({
  bookings,
}: RecentBookingsProps) {
  const getStatusClass = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "badge-info";
      case "COMPLETED":
        return "badge-success";
      case "CANCELLED":
        return "badge-error";
      case "PENDING":
        return "badge-warning";
      case "IN_PROGRESS":
        return "badge-primary";
      default:
        return "badge-ghost";
    }
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Recent Bookings</h2>
            <p className="mt-1 text-sm text-base-content/60">
              Latest customer booking requests.
            </p>
          </div>

          <Link
            href="/provider/bookings"
            className="btn btn-outline btn-primary btn-sm"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {bookings.length === 0 ? (
          <div className="py-12 text-center">
            <CalendarDays
              size={42}
              className="mx-auto text-base-content/30"
            />
            <h3 className="mt-3 font-semibold">No bookings yet</h3>
            <p className="mt-1 text-sm text-base-content/50">
              Your recent bookings will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="rounded-full bg-primary/10 p-2 text-primary">
                          <UserRound size={17} />
                        </div>
                        <div>
                          <p className="font-semibold">
                            {booking.customer?.name || "Unknown Customer"}
                          </p>
                          <p className="text-xs text-base-content/50">
                            {booking.customer?.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td>
                      <p className="font-medium">
                        {booking.service?.name || "Service unavailable"}
                      </p>
                      <p className="text-xs text-base-content/50">
                        {booking.service?.category || ""}
                      </p>
                    </td>

                    <td>
                      <p className="text-sm">
                        {new Date(booking.bookingDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-base-content/50">
                        {booking.timeSlot}
                      </p>
                    </td>

                    <td className="font-semibold">
                      ৳{booking.price}
                    </td>

                    <td>
                      <span
                        className={`badge ${getStatusClass(booking.status)}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
