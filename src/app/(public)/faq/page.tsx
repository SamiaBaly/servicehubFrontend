
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  MessageCircle,
  HelpCircle,
  User,
  CalendarCheck,
  CreditCard,
  Wrench,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const faqCategories = [
  { name: "All Questions", icon: HelpCircle },
  { name: "General", icon: User },
  { name: "Bookings", icon: CalendarCheck },
  { name: "Services", icon: Wrench },
  { name: "Account", icon: ShieldCheck },
];

const faqs = [
  {
    category: "General",
    question: "What is ServiceHub?",
    answer:
      "ServiceHub is a local service booking platform that connects customers with service providers. Customers can explore services, submit booking requests, manage bookings, and share reviews.",
  },
  {
    category: "General",
    question: "How does ServiceHub work?",
    answer:
      "Browse available services, choose a service that meets your needs, and submit a booking request with your preferred date, time, and address. You can track your booking from your dashboard.",
  },
  {
    category: "General",
    question: "Is ServiceHub free to use?",
    answer:
      "Creating a customer account and browsing available services are free. Any service charges are displayed in the individual service listing.",
  },
  {
    category: "Bookings",
    question: "How can I book a service?",
    answer:
      "Sign in as a customer, open your preferred service, and select the Book Now option. Complete the booking form with your date, time, and address to submit your request.",
  },
  {
    category: "Bookings",
    question: "How can I track my booking?",
    answer:
      "Sign in to your customer account and visit My Bookings. You can view booking details and check the latest status of each booking.",
  },
  {
    category: "Bookings",
    question: "Can I cancel a booking?",
    answer:
      "You can request cancellation for an eligible booking from your My Bookings page. Availability of cancellation depends on the current booking status.",
  },
  {
    category: "Bookings",
    question: "Can I book the same service again?",
    answer:
      "You can book the same service again after your previous booking has been completed or cancelled. An active booking prevents duplicate requests for that service.",
  },
  {
    category: "Services",
    question: "How can I find a specific service?",
    answer:
      "Visit the Services page and use the search field, category filter, and sorting options to find services that match your requirements.",
  },
  {
    category: "Services",
    question: "How do service reviews work?",
    answer:
      "After a booking is marked as completed, the customer can submit a rating and written review. Reviews help other customers understand previous service experiences.",
  },
  {
    category: "Services",
    question: "How can I become a service provider?",
    answer:
      "Register for a provider account and complete your profile. You can then submit service listings for administrative review before they become available to customers.",
  },
  {
    category: "Account",
    question: "How do I create an account?",
    answer:
      "Click Get Started or Register, enter your information, choose the appropriate account type, and complete the registration process.",
  },
  {
    category: "Account",
    question: "How can I update my profile?",
    answer:
      "Sign in and visit My Profile from your dashboard. You can update the profile information supported by your account.",
  },
  {
    category: "Account",
    question: "How can I contact the support team?",
    answer:
      "Visit our Contact Us page and submit the contact form with your name, email, subject, and message. Our team can review your request.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] =
    useState("All Questions");

  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFAQs = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const matchesSearch =
        faq.question.toLowerCase().includes(searchTerm) ||
        faq.answer.toLowerCase().includes(searchTerm);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen bg-base-100">

      {/* Hero Section */}
      <section className="bg-primary px-5 py-16 text-primary-content sm:py-20">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <HelpCircle size={34} />
          </div>

          <span className="text-sm font-bold uppercase tracking-widest text-primary-content/70">
            Help Center
          </span>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-primary-content/80 sm:text-base">
            Find answers to common questions about ServiceHub,
            bookings, services, and your account.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <label className="flex items-center gap-3 rounded-xl bg-base-100 px-4 py-3 text-base-content shadow-lg">
              <Search size={21} className="shrink-0 text-primary" />

              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setOpenIndex(null);
                }}
                placeholder="Search your question..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </div>

        </div>
      </section>

      {/* FAQ Content */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 lg:grid-cols-4">

            {/* Categories */}
            <aside>
              <h2 className="mb-5 text-lg font-bold">
                Categories
              </h2>

              <div className="flex flex-wrap gap-2 lg:flex-col">

                {faqCategories.map((category) => {
                  const Icon = category.icon;
                  const isActive =
                    activeCategory === category.name;

                  return (
                    <button
                      key={category.name}
                      onClick={() => {
                        setActiveCategory(category.name);
                        setOpenIndex(null);
                      }}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${isActive
                          ? "bg-primary text-primary-content shadow-md"
                          : "border border-base-300 bg-base-100 hover:bg-base-200"
                        }`}
                    >
                      <Icon size={19} />
                      {category.name}
                    </button>
                  );
                })}

              </div>
            </aside>

            {/* Questions */}
            <div className="lg:col-span-3">

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold">
                    {activeCategory}
                  </h2>

                  <p className="mt-1 text-sm text-base-content/60">
                    {filteredFAQs.length} questions found
                  </p>
                </div>
              </div>

              {filteredFAQs.length > 0 ? (
                <div className="space-y-4">

                  {filteredFAQs.map((faq, index) => {
                    const isOpen = openIndex === index;

                    return (
                      <div
                        key={faq.question}
                        className={`overflow-hidden rounded-2xl border transition-colors ${isOpen
                            ? "border-primary/40 bg-primary/5"
                            : "border-base-300 bg-base-100"
                          }`}
                      >
                        <button
                          onClick={() =>
                            setOpenIndex(isOpen ? null : index)
                          }
                          className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                        >
                          <span className="font-bold">
                            {faq.question}
                          </span>

                          <ChevronDown
                            size={20}
                            className={`shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="border-t border-base-300/70 px-5 pb-6 pt-4 sm:px-6">
                            <p className="text-sm leading-7 text-base-content/70">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                </div>
              ) : (
                <div className="rounded-2xl border border-base-300 bg-base-200/40 px-5 py-16 text-center">

                  <Search
                    size={38}
                    className="mx-auto text-base-content/30"
                  />

                  <h3 className="mt-4 text-xl font-bold">
                    No Questions Found
                  </h3>

                  <p className="mt-2 text-sm text-base-content/60">
                    Try another search term or category.
                  </p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All Questions");
                      setOpenIndex(0);
                    }}
                    className="btn btn-primary btn-sm mt-5"
                  >
                    Clear Search
                  </button>

                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-base-200 p-8 text-center sm:p-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Headphones size={29} />
          </div>

          <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
            Still Have Questions?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-base-content/60">
            Can&apos;t find the answer you&apos;re looking for?
            Contact our support team and tell us how we can help.
          </p>

          <Link
            href="/contact"
            className="btn btn-primary mt-7"
          >
            <MessageCircle size={18} />
            Contact Support
          </Link>

        </div>
      </section>

    </div>
  );
}
