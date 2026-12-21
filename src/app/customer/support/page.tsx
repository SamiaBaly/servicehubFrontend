
"use client";

import { useState } from "react";
import {
  HelpCircle,
  MessageSquare,
  Mail,
  Phone,
  Clock,
  ChevronDown,
  Send,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-toastify";

const faqs = [
  {
    question: "How can I book a service?",
    answer:
      "Browse available services, select the service you need, click Book This Service, and complete the booking form with your preferred date, time, and address.",
  },
  {
    question: "How can I check my booking status?",
    answer:
      "Visit My Bookings from your customer dashboard. You can view your booking details and check whether your booking is pending, confirmed, completed, or cancelled.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "You can request cancellation for eligible bookings from your My Bookings page. Cancellation availability depends on the current booking status.",
  },
  {
    question: "How do I contact a service provider?",
    answer:
      "Open your booking details to find the available provider information. You can use the provided contact details when available.",
  },
  {
    question: "How can I update my account information?",
    answer:
      "Go to My Profile from your dashboard. You can update your name and phone number from the profile information section.",
  },
  {
    question: "How can I get help with a problem?",
    answer:
      "Use the contact form below to describe your issue. Include relevant booking information when necessary so the support team can understand your request.",
  },
];

const helpCategories = [
  {
    title: "Booking Assistance",
    description: "Help with booking, scheduling and cancellations.",
    icon: CalendarCheck,
  },
  {
    title: "Payment & Refund",
    description: "Questions about payments, charges and refunds.",
    icon: CreditCard,
  },
  {
    title: "Account Security",
    description: "Get help with your account and privacy.",
    icon: ShieldCheck,
  },
];

export default function CustomerSupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}/support`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit your request.");
      }

      toast.success("Your support request has been submitted.");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <HelpCircle size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Help & Support
            </h1>
            <p className="mt-1 text-sm text-base-content/60">
              Find answers and get assistance from our support team.
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-2xl bg-primary p-6 text-primary-content sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              How can we help you?
            </h2>
            <p className="mt-3 text-sm opacity-85 sm:text-base">
              Have a question or facing an issue? Explore our help topics
              or send us a message. We are here to help.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="mb-5 text-xl font-bold">
            Browse Help Topics
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {helpCategories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-bold">{category.title}</h3>
                  <p className="mt-2 text-sm text-base-content/60">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-10">
          <h2 className="mb-5 text-xl font-bold">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="rounded-xl border border-base-300 bg-base-100"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold sm:p-5"
                >
                  <span>{faq.question}</span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform ${openFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-base-300 px-4 py-4 text-sm leading-7 text-base-content/65 sm:px-5">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <div>
              <h2 className="text-xl font-bold">Contact Support</h2>
              <p className="mt-2 text-sm text-base-content/60">
                Reach out to our team if you need further assistance.
              </p>
            </div>

            <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-base-content/60">
                    Email Support
                  </p>
                  <p className="font-semibold">
                    support@servicehub.com
                  </p>
                </div>
              </div>

              <div className="my-5 border-t border-base-300" />

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-base-content/60">
                    Phone Support
                  </p>
                  <p className="font-semibold">
                    Contact details coming soon
                  </p>
                </div>
              </div>

              <div className="my-5 border-t border-base-300" />

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-sm text-base-content/60">
                    Support Hours
                  </p>
                  <p className="font-semibold">24/7 Online Requests</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6 lg:col-span-3">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <MessageSquare size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">
                  Send Us a Message
                </h2>
                <p className="text-sm text-base-content/60">
                  Describe your issue and we will assist you.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What do you need help with?"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your issue..."
                  className="textarea textarea-bordered min-h-32 w-full"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary w-full"
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    <Send size={17} />
                    Submit Support Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
