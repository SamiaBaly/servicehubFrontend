
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Database,
  Eye,
  Cookie,
  UserCheck,
  Mail,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    id: "information",
    icon: Database,
    title: "1. Information We Collect",
    content:
      "When you use ServiceHub, we may collect information you provide during registration and while using the platform. This includes your name, email address, phone number, profile information, service bookings, reviews, and support messages.",
  },
  {
    id: "usage",
    icon: Eye,
    title: "2. How We Use Your Information",
    content:
      "We use collected information to create and manage accounts, connect customers with service providers, process booking requests, display reviews, improve platform functionality, communicate important updates, and respond to support requests.",
  },
  {
    id: "protection",
    icon: Lock,
    title: "3. Data Protection",
    content:
      "ServiceHub takes reasonable measures to protect user information from unauthorized access, alteration, disclosure, or destruction. However, no online platform or electronic storage system can guarantee absolute security.",
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "4. Cookies and Local Storage",
    content:
      "ServiceHub may use browser storage technologies to support authentication, remember user preferences, and improve the user experience. You can manage browser storage through your browser settings, although some platform features may not work correctly if storage is disabled.",
  },
  {
    id: "sharing",
    icon: UserCheck,
    title: "5. Information Sharing",
    content:
      "Information necessary to complete a booking may be shared between the customer and the relevant service provider. We do not intend to sell personal information to third parties. Information may also be disclosed when required by applicable law.",
  },
  {
    id: "rights",
    icon: ShieldCheck,
    title: "6. Your Privacy Rights",
    content:
      "You can review and update supported profile information through your account. If you have questions or concerns about your personal information, you can contact the ServiceHub support team.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-base-100">

      {/* Hero Section */}
      <section className="bg-primary px-5 py-16 text-primary-content sm:py-20">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <ShieldCheck size={34} />
          </div>

          <span className="text-sm font-bold uppercase tracking-widest text-primary-content/70">
            Your Privacy Matters
          </span>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-primary-content/80 sm:text-base">
            Learn how ServiceHub collects, uses, and protects
            your information when you use our platform.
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
              <Lock className="text-primary" size={25} />

              <h2 className="text-xl font-extrabold">
                Introduction
              </h2>
            </div>

            <p className="mt-5 text-sm leading-8 text-base-content/70">
              Welcome to ServiceHub, a local service booking
              and management platform. We respect your privacy
              and are committed to handling your personal
              information responsibly. This policy explains
              what information we collect, why we collect it,
              and how it is used when you access our services.
            </p>

          </div>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl">

          <h2 className="mb-8 text-2xl font-extrabold sm:text-3xl">
            Our Privacy Practices
          </h2>

          <div className="space-y-5">

            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.id}
                  id={section.id}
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

      {/* Contact Section */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-base-200 p-8 text-center sm:p-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Mail size={28} />
          </div>

          <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
            Questions About Your Privacy?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-base-content/60">
            If you have any questions about this Privacy Policy
            or how your information is handled, please contact
            our support team.
          </p>

          <Link
            href="/contact"
            className="btn btn-primary mt-7"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
}
