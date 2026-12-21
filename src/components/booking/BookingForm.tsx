
"use client";

import { useState } from "react";
import { CalendarDays, Clock, MapPin, FileText, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import API_URL from "@/lib/api";

interface BookingFormProps {
  serviceId: string;
  serviceName: string;
}

export default function BookingForm({
  serviceId,
  serviceName,
}: BookingFormProps) {
  const [bookingDate, setBookingDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const getToken = () =>
    localStorage.getItem("servicehub_token") ||
    sessionStorage.getItem("servicehub_token");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = getToken();

    if (!token) {
      toast.error("Please login to book this service.");
      window.location.href = "/login";
      return;
    }

    if (!bookingDate || !timeSlot || !address.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          serviceId,
          bookingDate,
          timeSlot,
          address: address.trim(),
          note: note.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed.");
      }

      toast.success("Your service booking has been submitted!");

      setBookingDate("");
      setTimeSlot("");
      setAddress("");
      setNote("");

      window.location.href = "/customer/bookings";
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Book This Service</h2>
        <p className="mt-1 text-sm text-base-content/60">
          Complete the form to request your service.
        </p>
        <p className="mt-3 rounded-lg bg-primary/10 p-3 text-sm font-semibold text-primary">
          {serviceName}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <CalendarDays size={17} />
            Booking Date *
          </label>
          <input
            type="date"
            min={today}
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Clock size={17} />
            Preferred Time *
          </label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="select select-bordered w-full"
            required
          >
            <option value="">Select a time slot</option>
            <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
            <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
            <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
            <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
          </select>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <MapPin size={17} />
            Service Address *
          </label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your complete service address"
            className="textarea textarea-bordered min-h-24 w-full"
            required
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <FileText size={17} />
            Additional Note (Optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Any special instructions..."
            className="textarea textarea-bordered min-h-20 w-full"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            "Confirm Booking"
          )}
        </button>
      </form>
    </div>
  );
}
