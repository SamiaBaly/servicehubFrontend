
import Link from "next/link";
import {
  FileText,
  UserCheck,
  CalendarCheck,
  CreditCard,
  RefreshCcw,
  Star,
  BriefcaseBusiness,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

const termsSections = [
  {
    icon: UserCheck,
    title: "1. Account Registration",
    content:
      "Users must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for activities performed through your account. You must notify us if you suspect unauthorized access.",
  },
  {
    icon: ShieldCheck,
    title: "2. User Responsibilities",
    content:
      "All users must use ServiceHub lawfully and respectfully. Users must not provide misleading information, misuse platform features, attempt unauthorized access, or engage in fraudulent or harmful activities.",
  },
  {
    icon: CalendarCheck,
    title: "3. Service Bookings",
    content:
      "Customers can submit booking requests by selecting an available service and providing the required booking details. A submitted request does not necessarily mean the provider has confirmed the booking. Customers should check their dashboard for booking status updates.",
  },
  {
    icon: CreditCard,
    title: "4. Service Pricing and Payments",
    content:
      "Service prices are displayed in the relevant service listings. Customers should confirm the agreed price and payment arrangements with the provider before the service is performed. Any payment terms must be communicated clearly between the involved parties.",
  },
  {
    icon: RefreshCcw,
    title: "5. Booking Cancellation",
    content:
      "Booking cancellation is subject to the current booking status and available platform functionality. Users should review booking details and communicate with the other party when a booking needs to be cancelled or changed.",
  },
  {
    icon: Star,
    title: "6. Reviews and Ratings",
    content:
      "Customers may submit reviews for eligible completed bookings. Reviews must reflect genuine experiences and must not contain abusive, misleading, discriminatory, or unlawful content. ServiceHub may review and take action on inappropriate content.",
  },
  {
    icon: BriefcaseBusiness,
    title: "7. Provider Responsibilities",
    content:
      "Service providers are responsible for providing accurate service descriptions, pricing, and availability. Providers must communicate professionally, honor confirmed bookings, and deliver services responsibly.",
  },
  {
    icon: AlertCircle,
    title: "8. Platform Limitations",
    content:
      "ServiceHub provides a platform to connect customers and service providers. We do not guarantee the quality, availability, or outcome of every service. Users should communicate clearly and make informed decisions before entering into service arrangements.",
  },
  {
    icon: FileText,
    title: "9. Changes to These Terms",
    content:
      "ServiceHub may update these Terms and Conditions when necessary. Updated terms will be published on this page. Continued use of the platform after changes are published indicates acceptance of the updated terms, subject to applicable law.",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-base-100">

      {/* Hero Section */}
      <section className="bg-primary px-5 py-16 text-primary-content sm:py-20">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <FileText size={34} />
          </div>

          <span className="text-sm font-bold uppercase tracking-widest text-primary-content/70">
            Platform Guidelines
          </span>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-primary-content/80 sm:text-base">
            Please read these terms carefully before using
            ServiceHub and its local service booking features.
          </p>

          <p className="mt-5 text-xs text-primary-content/60">
            Last Updated: December 21, 2026
          </p>

        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl">

          <div className="rounded-2xl border border-base-300 bg-base-200/40 p-6 sm:p-9">

            <div className="flex items-center gap-3">
              <FileText size={25} className="text-primary" />

              <h2 className="text-xl font-extrabold">
                Introduction
              </h2>
            </div>

            <p className="mt-5 text-sm leading-8 text-base-content/70">
              Welcome to ServiceHub. These Terms and Conditions
              govern your access to and use of the ServiceHub
              platform. By registering an account or using our
              services, you agree to follow these terms. If you
              do not agree with any part of these terms, please
              discontinue using the platform.
            </p>

          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl">

          <h2 className="mb-8 text-2xl font-extrabold sm:text-3xl">
            Terms of Service
          </h2>

          <div className="space-y-5">

            {termsSections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.title}
                  className="rounded-2xl border border-base-300 bg-base-100 p-6 transition hover:border-primary/40 sm:p-8"
                >
                  <div className="flex items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        {section.title}
                      </h3>

                      <p className="mt-3 text-sm leading-8 text-base-content/70">
                        {section.content}
                      </p>
                    </div>

                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-base-200 p-8 text-center sm:p-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck size={28} />
          </div>

          <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
            Need More Information?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-base-content/60">
            If you have questions about these Terms and
            Conditions, our support team is ready to help.
          </p>

          <Link
            href="/contact"
            className="btn btn-primary mt-7"
          >
            Contact Support
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
}
