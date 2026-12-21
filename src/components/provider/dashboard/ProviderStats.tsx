
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  CalendarDays,
  ClipboardList,
  CalendarCheck,
  CheckCheck,
  CalendarX,
} from "lucide-react";

interface ProviderStatsData {
  totalServices: number;
  pendingServices: number;
  approvedServices: number;
  rejectedServices: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
}

interface ProviderStatsProps {
  stats: ProviderStatsData;
}

export default function ProviderStats({ stats }: ProviderStatsProps) {
  const statCards = [
    {
      title: "Total Services",
      value: stats.totalServices,
      icon: BriefcaseBusiness,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Pending Services",
      value: stats.pendingServices,
      icon: Clock,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      title: "Approved Services",
      value: stats.approvedServices,
      icon: CheckCircle,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      title: "Rejected Services",
      value: stats.rejectedServices,
      icon: XCircle,
      color: "text-error",
      bg: "bg-error/10",
    },
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: ClipboardList,
      color: "text-info",
      bg: "bg-info/10",
    },
    {
      title: "Pending Bookings",
      value: stats.pendingBookings,
      icon: CalendarDays,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      title: "Confirmed Bookings",
      value: stats.confirmedBookings,
      icon: CalendarCheck,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Completed Bookings",
      value: stats.completedBookings,
      icon: CheckCheck,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      title: "Cancelled Bookings",
      value: stats.cancelledBookings,
      icon: CalendarX,
      color: "text-error",
      bg: "bg-error/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {statCards.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="card-body flex-row items-center justify-between p-5">
              <div>
                <p className="text-sm font-medium text-base-content/60">
                  {stat.title}
                </p>
                <h3 className="mt-2 text-3xl font-bold">
                  {stat.value}
                </h3>
              </div>

              <div className={`rounded-2xl p-4 ${stat.bg}`}>
                <Icon size={25} className={stat.color} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
