
import {
  ShieldCheck,
  Clock,
  BadgeCheck,
  Wallet,
  Star,
  Headset,
} from "lucide-react";

const benefits = [
  {
    title: "Verified Professionals",
    description:
      "Connect with trusted and verified local service providers.",
    icon: ShieldCheck,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Easy & Fast Booking",
    description:
      "Book your preferred service in just a few simple steps.",
    icon: Clock,
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    title: "Quality Service",
    description:
      "Get reliable services from experienced professionals.",
    icon: BadgeCheck,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Transparent Pricing",
    description:
      "Know the service cost clearly before confirming your booking.",
    icon: Wallet,
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "Customer Satisfaction",
    description:
      "Share your experience and help others choose better services.",
    icon: Star,
    color: "bg-pink-500/10 text-pink-500",
  },
  {
    title: "Reliable Support",
    description:
      "Get assistance whenever you need help with your booking.",
    icon: Headset,
    color: "bg-cyan-500/10 text-cyan-500",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-base-200 px-5 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">
            Why ServiceHub
          </span>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Why Choose Us?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base-content/60">
            We make finding and booking local services simple,
            reliable and convenient for everyone.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-base-300 bg-base-100 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={`mb-5 inline-flex rounded-2xl p-4 ${item.color}`}>
                  <Icon size={29} />
                </div>

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-base-content/60">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
