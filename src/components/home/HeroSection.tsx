
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const banners = [
  {
    title: "Home Repair Services",
    subtitle: "Expert help for every corner of your home.",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1800&q=85",
  },
  {
    title: "Professional Cleaning",
    subtitle: "Enjoy a fresh, clean and comfortable space.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1800&q=85",
  },
  {
    title: "Reliable Plumbing",
    subtitle: "Quick solutions from trusted professionals.",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1800&q=85",
  },
  {
    title: "Electrical Services",
    subtitle: "Safe and professional electrical solutions.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1800&q=85",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + banners.length) % banners.length
    );
  };

  return (
    <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-base-200">

      {/* Background Banners */}
      {banners.map((banner, index) => (
        <div
          key={banner.title}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${activeIndex === index ? "opacity-100" : "opacity-0"
            }`}
          style={{ backgroundImage: `url('${banner.image}')` }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center text-white">

        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur-md">
          <ShieldCheck size={18} className="text-primary" />
          Trusted Local Service Platform
        </div>

        <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
          Your Home Deserves
          <span className="block text-primary">
            The Best Care
          </span>
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
          Find trusted professionals for all your everyday needs.
          Book reliable local services quickly, easily and confidently
          with ServiceHub.
        </p>

        {/* Current Banner Title */}
        <div className="mb-8 min-h-16">
          <p className="text-2xl font-bold transition-all duration-500 sm:text-3xl">
            {banners[activeIndex].title}
          </p>
          <p className="mt-2 text-sm text-white/80 sm:text-base">
            {banners[activeIndex].subtitle}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/services" className="btn btn-primary btn-lg">
            Explore Services
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/register"
            className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-black"
          >
            Become a Provider
          </Link>
        </div>

        {/* Slider Controls */}
        <div className="mt-12 flex items-center justify-center gap-5">

          <button
            onClick={prevSlide}
            aria-label="Previous banner"
            className="btn btn-circle btn-sm border-white/40 bg-white/10 text-white hover:bg-white hover:text-black"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-2">
            {banners.map((banner, index) => (
              <button
                key={banner.title}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to ${banner.title}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index
                    ? "w-9 bg-primary"
                    : "w-2.5 bg-white/60"
                  }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next banner"
            className="btn btn-circle btn-sm border-white/40 bg-white/10 text-white hover:bg-white hover:text-black"
          >
            <ChevronRight size={20} />
          </button>

        </div>

        <p className="mt-4 text-xs tracking-widest text-white/60">
          {String(activeIndex + 1).padStart(2, "0")} / 04
        </p>

      </div>
    </section>
  );
}
