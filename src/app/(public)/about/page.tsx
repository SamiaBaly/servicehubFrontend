
"use client";

import Link from "next/link";
import {
  Wrench,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Clock,
  Star,
  Search,
  CalendarCheck,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Professionals",
    description:
      "Discover service providers who are reviewed and managed through our platform.",
  },
  {
    icon: Clock,
    title: "Convenient Booking",
    description:
      "Find services and request bookings without unnecessary hassle.",
  },
  {
    icon: Star,
    title: "Customer Reviews",
    description:
      "Read feedback from customers and make informed service decisions.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "We focus on making service discovery and booking simple and convenient.",
  },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find a Service",
    description:
      "Explore available services and choose what you need.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Book a Professional",
    description:
      "Choose your preferred date and time and submit a booking request.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Get Your Service",
    description:
      "Track your booking and share your experience after completion.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-base-100">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-20 text-primary-content sm:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 text-center">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <Wrench size={34} />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary-content/70">
            About ServiceHub
          </span>

          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Making Everyday Services
            <span className="block text-primary-content/75">
              Simple and Accessible
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-primary-content/80 sm:text-lg">
            ServiceHub connects customers with local service
            professionals through a convenient service discovery
            and booking platform.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <Link
              href="/services"
              className="btn border-none bg-white text-primary hover:bg-white/90"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="btn btn-outline border-white/50 text-white hover:border-white hover:bg-white hover:text-primary"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Your Platform for
              <span className="text-primary"> Local Services</span>
            </h2>

            <p className="mt-6 leading-8 text-base-content/65">
              Finding the right professional for everyday tasks
              can be challenging. ServiceHub aims to make that
              process easier by bringing customers and service
              providers together in one platform.
            </p>

            <p className="mt-4 leading-8 text-base-content/65">
              Customers can explore service listings, compare
              information, submit booking requests, track their
              bookings, save favorite services, and share reviews.
              Providers can manage their services and booking
              requests, while administrators oversee platform
              activities.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles size={25} />
              </div>

              <p className="font-semibold">
                Connecting people with the services they need.
              </p>
            </div>
          </div>

          <div className="relative">

            <div className="rounded-3xl bg-primary/5 p-6 sm:p-10">
              <div className="grid grid-cols-2 gap-5">

                <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
                  <Users size={32} className="text-primary" />
                  <h3 className="mt-5 text-lg font-bold">
                    Customers
                  </h3>
                  <p className="mt-2 text-sm text-base-content/60">
                    Discover and book local services.
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
                  <Wrench size={32} className="text-primary" />
                  <h3 className="mt-5 text-lg font-bold">
                    Providers
                  </h3>
                  <p className="mt-2 text-sm text-base-content/60">
                    Offer and manage professional services.
                  </p>
                </div>

                <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
                  <ShieldCheck size={32} className="text-primary" />
                  <h3 className="mt-5 text-lg font-bold">
                    Management
                  </h3>
                  <p className="mt-2 text-sm text-base-content/60">
                    Manage platform activities.
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
                  <HeartHandshake size={32} className="text-primary" />
                  <h3 className="mt-5 text-lg font-bold">
                    Community
                  </h3>
                  <p className="mt-2 text-sm text-base-content/60">
                    Build better service experiences.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-base-200/50 px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Our Purpose
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Mission & Vision
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            <div className="rounded-3xl border border-base-300 bg-base-100 p-8 shadow-sm sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-base-content/60">
                To simplify the process of finding and booking
                local services by providing a convenient platform
                where customers and service providers can connect
                and manage their activities efficiently.
              </p>
            </div>

            <div className="rounded-3xl border border-base-300 bg-base-100 p-8 shadow-sm sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <Eye size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-base-content/60">
                To build an accessible and reliable local service
                ecosystem where discovering professionals,
                requesting services, and managing bookings become
                easier for everyone.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Why ServiceHub
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              What Makes Us Different?
            </h2>

            <p className="mt-4 leading-7 text-base-content/60">
              We focus on useful features that improve the
              experience of customers and service providers.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-base-300 bg-base-100 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-base-content/60">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-base-200/50 px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Simple Process
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How ServiceHub Works
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm"
                >
                  <span className="text-5xl font-black text-primary/15">
                    {step.number}
                  </span>

                  <div className="mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-base-content/60">
                    {step.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-content sm:px-12">

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Find Your Next Service?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-primary-content/80">
            Explore available services and connect with
            professionals through ServiceHub.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/services"
              className="btn border-none bg-white text-primary hover:bg-white/90"
            >
              Browse Services
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="btn btn-outline border-white/50 text-white hover:border-white hover:bg-white hover:text-primary"
            >
              Get in Touch
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}
