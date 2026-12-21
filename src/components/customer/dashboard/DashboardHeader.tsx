
import Link from "next/link";
import { CalendarDays, Search, ArrowRight } from "lucide-react";

interface DashboardHeaderProps {
  name: string;
}

export default function DashboardHeader({
  name,
}: DashboardHeaderProps) {
  return (
    <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-6 text-primary-content shadow-lg sm:p-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm">
            <CalendarDays size={16} />
            Customer Dashboard
          </div>

          <h1 className="text-2xl font-extrabold sm:text-3xl">
            Welcome back, {name}!
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-primary-content/80 sm:text-base">
            Manage your bookings, explore services and keep track
            of your service activities from one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/services"
            className="btn border-none bg-white text-primary hover:bg-white/90"
          >
            <Search size={18} />
            Explore Services
          </Link>

          <Link
            href="/customer/bookings"
            className="btn btn-outline border-white/60 text-white hover:border-white hover:bg-white hover:text-primary"
          >
            My Bookings
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
