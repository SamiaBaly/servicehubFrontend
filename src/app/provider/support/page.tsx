
"use client";

import { useState } from "react";
import {
  Headset,
  ChevronDown,
  Send,
  MessageCircle,
  Mail,
  Clock,
  BriefcaseBusiness,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-toastify";

import API_URL from "@/lib/api";

interface SupportFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialFormData: SupportFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const faqs = [
  {
    question: "How can I add a new service?",
    answer:
      "Go to My Services from your provider dashboard and click Add New Service. Complete the service information and submit it. Your service will be reviewed by the admin before it becomes publicly available.",
  },
  {
    question: "Why is my service still pending?",
    answer:
      "New services and updated services require admin approval. Your service will appear as pending until the admin reviews it.",
  },
  {
    question: "How can I manage customer bookings?",
    answer:
      "Visit the Bookings page from your provider dashboard. You can review booking details and update the booking status according to its progress.",
  },
  {
    question: "Can I edit or delete an existing service?",
    answer:
      "Yes. Visit My Services and use the Edit or Delete option on your service card. Updated services may require admin approval again.",
  },
  {
    question: "How can I change my account password?",
    answer:
      "Open Account Settings and select Change Password. Enter your current password and provide your new password to update it.",
  },
  {
    question: "What should I do if I face a technical issue?",
    answer:
      "Submit a support request using the form on this page. Include a clear subject and detailed description so the support team can investigate your issue.",
  },
];

export default function ProviderSupportPage() {
  const [formData, setFormData] =
    useState<SupportFormData>(() => {
      if (typeof window === "undefined") {
        return initialFormData;
      }

      const storedUser =
        localStorage.getItem("servicehub_user") ||
        sessionStorage.getItem("servicehub_user");

      if (!storedUser) {
        return initialFormData;
      }

      try {
        const user = JSON.parse(storedUser);

        return {
          ...initialFormData,
          name: user.name || "",
          email: user.email || "",
        };
      } catch {
        return initialFormData;
      }
    });

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    field: keyof SupportFormData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (formData.message.trim().length < 10) {
      toast.error("Message must be at least 10 characters long.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/support`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit support request."
        );
      }

      toast.success(
        data.message || "Support request submitted successfully."
      );

      setFormData((previous) => ({
        ...previous,
        subject: "",
        message: "",
      }));
    } catch (error) {
      console.error("Provider Support Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to submit support request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-2xl bg-primary p-6 text-primary-content shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-xl bg-white/15 p-3">
                  <Headset size={28} />
                </div>

                <span className="text-sm font-semibold">
                  PROVIDER SUPPORT CENTER
                </span>
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl">
                How Can We Help You?
              </h1>

              <p className="mt-2 max-w-xl text-sm text-primary-content/80 sm:text-base">
                Get help with your services, bookings, account and other
                provider-related issues.
              </p>
            </div>

            <div className="hidden rounded-2xl bg-white/10 p-5 sm:block">
              <MessageCircle size={58} />
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
            <BriefcaseBusiness className="mb-3 text-primary" size={25} />
            <h3 className="font-bold">Service Management</h3>
            <p className="mt-1 text-sm text-base-content/60">
              Help with adding, editing and managing services.
            </p>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
            <CalendarCheck className="mb-3 text-primary" size={25} />
            <h3 className="font-bold">Booking Assistance</h3>
            <p className="mt-1 text-sm text-base-content/60">
              Get help with customer bookings and their status.
            </p>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
            <CreditCard className="mb-3 text-primary" size={25} />
            <h3 className="font-bold">Account Assistance</h3>
            <p className="mt-1 text-sm text-base-content/60">
              Get assistance with your provider account.
            </p>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5">
            <ShieldCheck className="mb-3 text-primary" size={25} />
            <h3 className="font-bold">Technical Support</h3>
            <p className="mt-1 text-sm text-base-content/60">
              Report technical problems and unexpected errors.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <MessageCircle size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Frequently Asked Questions
                </h2>
                <p className="text-sm text-base-content/60">
                  Find answers to common provider questions.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl border border-base-300"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedFaq(
                        expandedFaq === index ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 p-4 text-left"
                  >
                    <span className="text-sm font-semibold">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 transition-transform ${expandedFaq === index ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {expandedFaq === index && (
                    <div className="border-t border-base-300 bg-base-200/50 p-4">
                      <p className="text-sm leading-6 text-base-content/70">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <Mail size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Submit a Support Request
                </h2>
                <p className="text-sm text-base-content/60">
                  Describe your issue and contact our support team.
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
                  value={formData.name}
                  onChange={(event) =>
                    handleChange("name", event.target.value)
                  }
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
                  value={formData.email}
                  onChange={(event) =>
                    handleChange("email", event.target.value)
                  }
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
                  value={formData.subject}
                  onChange={(event) =>
                    handleChange("subject", event.target.value)
                  }
                  placeholder="What do you need help with?"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Describe Your Issue
                </label>

                <textarea
                  value={formData.message}
                  onChange={(event) =>
                    handleChange("message", event.target.value)
                  }
                  placeholder="Explain your issue in detail..."
                  rows={5}
                  minLength={10}
                  className="textarea textarea-bordered w-full"
                  required
                />
                <p className="mt-1 text-xs text-base-content/50">
                  Minimum 10 characters.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary w-full"
              >
                {submitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-success/10 p-3 text-success">
                <Clock size={23} />
              </div>

              <div>
                <h3 className="font-bold">Need Additional Assistance?</h3>
                <p className="mt-1 text-sm text-base-content/60">
                  Submit a support request with sufficient details so our
                  team can assist you.
                </p>
              </div>
            </div>

            <span className="badge badge-success badge-outline">
              Support Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
