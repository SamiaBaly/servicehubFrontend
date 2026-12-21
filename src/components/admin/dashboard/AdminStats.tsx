
"use client";

import {
  Users,
  UserRound,
  BriefcaseBusiness,
  UserCheck,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  CalendarCheck,
  CalendarClock,
  PlayCircle,
  CheckCheck,
  Ban,
  UserX,
} from "lucide-react";

interface AdminStatsProps {
  stats: {
    totalUsers: number;
    totalCustomers: number;
    totalProviders: number;
    activeUsers: number;
    inactiveUsers: number;
    totalServices: number;
    pendingServices: number;
    approvedServices: number;
    rejectedServices: number;
    totalBookings: number;
    pendingBookings: number;
    confirmedBookings: number;
    inProgressBookings: number;
    completedBookings: number;
    cancelledBookings: number;
  };
}

export default function AdminStats({ stats }: AdminStatsProps) {
  const statGroups = [
    {
      title: "User Statistics",
      items: [
        {
          label: "Total Users",
          value: stats.totalUsers,
          icon: Users,
          color: "text-primary",
          bg: "bg-primary/10",
        },
        {
          label: "Customers",
          value: stats.totalCustomers,
          icon: UserRound,
          color: "text-info",
          bg: "bg-info/10",
        },
        {
          label: "Providers",
          value: stats.totalProviders,
          icon: BriefcaseBusiness,
          color: "text-secondary",
          bg: "bg-secondary/10",
        },
        {
          label: "Active Users",
          value: stats.activeUsers,
          icon: UserCheck,
          color: "text-success",
          bg: "bg-success/10",
        },
        {
          label: "Inactive Users",
          value: stats.inactiveUsers,
          icon: UserX,
          color: "text-error",
          bg: "bg-error/10",
        },
      ],
    },
    {
      title: "Service Statistics",
      items: [
        {
          label: "Total Services",
          value: stats.totalServices,
          icon: ClipboardList,
          color: "text-primary",
          bg: "bg-primary/10",
        },
        {
          label: "Pending Services",
          value: stats.pendingServices,
          icon: Clock,
          color: "text-warning",
          bg: "bg-warning/10",
        },
        {
          label: "Approved Services",
          value: stats.approvedServices,
          icon: CheckCircle,
          color: "text-success",
          bg: "bg-success/10",
        },
        {
          label: "Rejected Services",
          value: stats.rejectedServices,
          icon: XCircle,
          color: "text-error",
          bg: "bg-error/10",
        },
      ],
    },
    {
      title: "Booking Statistics",
      items: [
        {
          label: "Total Bookings",
          value: stats.totalBookings,
          icon: CalendarCheck,
          color: "text-primary",
          bg: "bg-primary/10",
        },
        {
          label: "Pending Bookings",
          value: stats.pendingBookings,
          icon: CalendarClock,
          color: "text-warning",
          bg: "bg-warning/10",
        },
        {
          label: "Confirmed Bookings",
          value: stats.confirmedBookings,
          icon: CheckCircle,
          color: "text-info",
          bg: "bg-info/10",
        },
        {
          label: "In Progress",
          value: stats.inProgressBookings,
          icon: PlayCircle,
          color: "text-secondary",
          bg: "bg-secondary/10",
        },
        {
          label: "Completed Bookings",
          value: stats.completedBookings,
          icon: CheckCheck,
          color: "text-success",
          bg: "bg-success/10",
        },
        {
          label: "Cancelled Bookings",
          value: stats.cancelledBookings,
          icon: Ban,
          color: "text-error",
          bg: "bg-error/10",
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {statGroups.map((group) => (
        <section key={group.title}>
          <h2 className="mb-4 text-lg font-bold text-base-content">
            {group.title}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="card-body flex flex-row items-center justify-between gap-3 p-5">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-base-content/60">
                        {item.label}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold text-base-content">
                        {item.value.toLocaleString()}
                      </h3>
                    </div>

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.bg}`}
                    >
                      <Icon size={24} className={item.color} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
