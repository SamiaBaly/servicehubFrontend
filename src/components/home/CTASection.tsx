
import Link from "next/link";
import { ArrowRight, Users, BriefcaseBusiness } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-base-100 px-5 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-content sm:px-12 md:py-20">

          {/* Decorative Shapes */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border-[40px] border-white/10" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium">
              <Users size={17} />
              Join the ServiceHub Community
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              Ready to Make Your Life Easier?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-primary-content/80">
              Find trusted professionals for your everyday needs or
              grow your business by joining our service provider
              community. Get started with ServiceHub today!
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                href="/register"
                className="btn btn-lg border-white bg-white text-primary hover:border-white hover:bg-white/90"
              >
                Get Started
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/register?role=PROVIDER"
                className="btn btn-lg border-white/50 bg-transparent text-white hover:border-white hover:bg-white/10"
              >
                <BriefcaseBusiness size={19} />
                Become a Provider
              </Link>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
