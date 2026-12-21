
"use client";

import { useState } from "react";
import { Star, X, Loader2, Send } from "lucide-react";
import { toast } from "react-toastify";
import API_URL from "@/lib/api";

interface ReviewFormModalProps {
  bookingId: string;
  serviceName: string;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ReviewFormModal({
  bookingId,
  serviceName,
  onClose,
  onSuccess,
}: ReviewFormModalProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (rating < 1 || rating > 5) {
      toast.error("Please select a rating.");
      return;
    }

    if (comment.trim().length < 5) {
      toast.error("Review must be at least 5 characters.");
      return;
    }

    if (comment.trim().length > 1000) {
      toast.error("Review cannot exceed 1000 characters.");
      return;
    }

    const token =
      localStorage.getItem("servicehub_token") ||
      sessionStorage.getItem("servicehub_token");

    if (!token) {
      toast.error("Please login to submit a review.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId,
          rating,
          comment: comment.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit review.");
      }

      toast.success("Your review has been submitted successfully.");
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-base-300 px-6 py-5">
          <div>
            <h2 className="text-xl font-bold">Write a Review</h2>
            <p className="mt-1 text-sm text-base-content/60">
              Share your experience with this service.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="btn btn-circle btn-ghost btn-sm"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div>
            <p className="text-sm font-semibold text-base-content/60">
              Service
            </p>
            <h3 className="mt-1 text-lg font-bold">{serviceName}</h3>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">
              Your Rating
            </p>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="rounded-md p-1 transition-transform hover:scale-110"
                  aria-label={`Rate ${star} out of 5`}
                >
                  <Star
                    size={32}
                    className={
                      star <= (hoverRating || rating)
                        ? "fill-warning text-warning"
                        : "text-base-300"
                    }
                  />
                </button>
              ))}

              <span className="ml-2 text-sm font-semibold">
                {rating}/5
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="review-comment"
              className="mb-2 block text-sm font-semibold"
            >
              Your Review
            </label>

            <textarea
              id="review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about your experience..."
              rows={5}
              maxLength={1000}
              required
              className="textarea textarea-bordered w-full resize-none"
            />

            <p className="mt-1 text-right text-xs text-base-content/50">
              {comment.length}/1000 characters
            </p>
          </div>

          <div className="flex justify-end gap-3 border-t border-base-300 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="btn btn-ghost"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || comment.trim().length < 5}
              className="btn btn-primary"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Submit Review
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
