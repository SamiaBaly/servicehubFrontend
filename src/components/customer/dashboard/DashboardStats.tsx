
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  ClipboardList,
} from "lucide-react";

import type { CustomerDashboardData } from "@/types/booking";

interface DashboardStatsProps {
  stats: CustomerDashboardData;
}

export default function DashboardStats({
  stats,
}: DashboardStatsProps) {
  const statCards = [
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: ClipboardList,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Pending",
      value: stats.pendingBookings,
      icon: Clock,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      title: "Confirmed",
      value: stats.confirmedBookings,
      icon: CalendarDays,
      color: "text-info",
      bg: "bg-info/10",
    },
    {
      title: "Completed",
      value: stats.completedBookings,
      icon: CheckCircle2,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      title: "Cancelled",
      value: stats.cancelledBookings,
      icon: XCircle,
      color: "text-error",
      bg: "bg-error/10",
    },
  ];

  return (
    <section className="mb-8">
      <div className="mb-5">
        <h2 className="text-xl font-bold sm:text-2xl">
          Booking Overview
        </h2>
        <p className="mt-1 text-sm text-base-content/60">
          Track your service booking activities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="card border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="card-body gap-4 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-base-content/60">
                      {stat.title}
                    </p>
                    <h3 className="mt-2 text-3xl font-extrabold">
                      {stat.value}
                    </h3>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon size={25} className={stat.color} />
                  </div>
                </div>

                <div className="h-1 w-full overflow-hidden rounded-full bg-base-200">
                  <div
                    className={`h-full rounded-full ${stat.bg}`}
                    style={{
                      width:
                        stats.totalBookings > 0
                          ? `${(stat.value / stats.totalBookings) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
