
import Link from "next/link";
import {
  Wrench,
  Sparkles,
  Zap,
  Droplets,
  Paintbrush,
  Snowflake,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    name: "Home Repair",
    description: "Fix your home with expert hands.",
    icon: Wrench,
    color: "bg-blue-500/10 text-blue-500",
    slug: "home-repair",
  },
  {
    name: "Cleaning",
    description: "Keep your space fresh and clean.",
    icon: Sparkles,
    color: "bg-emerald-500/10 text-emerald-500",
    slug: "cleaning",
  },
  {
    name: "Electrical",
    description: "Safe electrical solutions.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-500",
    slug: "electrical",
  },
  {
    name: "Plumbing",
    description: "Reliable plumbing professionals.",
    icon: Droplets,
    color: "bg-cyan-500/10 text-cyan-500",
    slug: "plumbing",
  },
  {
    name: "Painting",
    description: "Give your walls a fresh look.",
    icon: Paintbrush,
    color: "bg-purple-500/10 text-purple-500",
    slug: "painting",
  },
  {
    name: "AC Repair",
    description: "Stay cool with expert AC care.",
    icon: Snowflake,
    color: "bg-sky-500/10 text-sky-500",
    slug: "ac-repair",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-base-100 px-5 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">
            Explore Categories
          </span>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Services for Every Need
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base-content/60">
            From everyday maintenance to professional home solutions,
            find the right service for your needs.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/services?category=${encodeURIComponent(category.name)}`}
                className="group rounded-2xl border border-base-300 bg-base-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">

                  <div className={`rounded-2xl p-4 ${category.color}`}>
                    <Icon size={28} />
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="text-base-content/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-base-content/60">
                  {category.description}
                </p>

                <div className="mt-5 text-sm font-semibold text-primary">
                  Explore Services →
                </div>
              </Link>
            );
          })}

        </div>
      </div>
    </section>
  );
}
