
"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";
import API_URL from "@/lib/api";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialForm: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "support@servicehub.com",
    description: "Send us an email anytime.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+880 1700-000000",
    description: "Available during business hours.",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Barishal, Bangladesh",
    description: "Serving customers across Bangladesh.",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Saturday – Thursday",
    description: "9:00 AM – 6:00 PM",
  },
];

export default function ContactPage() {
  const [formData, setFormData] =
    useState<ContactFormData>(initialForm);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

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
      toast.error("Message must be at least 10 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/support`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to send your message."
        );
      }

      toast.success(
        "Your message has been sent successfully!"
      );

      setFormData(initialForm);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200/30">

      {/* Hero Section */}
      <section className="bg-primary py-16 text-primary-content sm:py-20">
        <div className="mx-auto max-w-7xl px-5 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <MessageCircle size={34} />
          </div>

          <span className="text-sm font-bold uppercase tracking-widest text-primary-content/70">
            Get In Touch
          </span>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-primary-content/80 sm:text-base">
            Have questions, feedback, or need assistance?
            Our team is always ready to help you.
          </p>

        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-16">

        <div className="grid gap-10 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="lg:col-span-2">

            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Contact Information
            </span>

            <h2 className="mt-3 text-3xl font-extrabold">
              Let&apost;s Talk About Your Needs
            </h2>

            <p className="mt-4 leading-7 text-base-content/60">
              Whether you need help booking a service or have
              questions about your account, reach out to us.
            </p>

            <div className="mt-8 space-y-5">

              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-base-300 bg-base-100 p-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-1 break-words text-sm font-semibold text-primary">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs text-base-content/50">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">

            <div className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-9">

              <h2 className="text-2xl font-extrabold">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm text-base-content/60">
                Fill out the form below and we will get back to you.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={100}
                      required
                      disabled={loading}
                      className="input input-bordered w-full"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={150}
                      required
                      disabled={loading}
                      className="input input-bordered w-full"
                    />
                  </div>

                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={20}
                      disabled={loading}
                      className="input input-bordered w-full"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Subject *
                    </label>

                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="select select-bordered w-full"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      <option value="General Inquiry">
                        General Inquiry
                      </option>
                      <option value="Booking Support">
                        Booking Support
                      </option>
                      <option value="Payment Issue">
                        Payment Issue
                      </option>
                      <option value="Service Provider">
                        Service Provider
                      </option>
                      <option value="Account Issue">
                        Account Issue
                      </option>
                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Your Message *
                  </label>

                  <textarea
                    name="message"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    minLength={10}
                    maxLength={2000}
                    required
                    disabled={loading}
                    className="textarea textarea-bordered w-full resize-none"
                  />

                  <p className="mt-1 text-right text-xs text-base-content/40">
                    {formData.message.length}/2000
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={19}
                        className="animate-spin"
                      />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
