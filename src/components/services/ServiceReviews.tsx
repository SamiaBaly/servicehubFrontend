
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star, MessageSquare, Loader2, UserRound } from "lucide-react";
import API_URL from "@/lib/api";

interface ServiceReview {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  customer?: {
    name: string;
    profileImage?: string;
  };
}

interface ServiceReviewsProps {
  serviceId: string;
}

interface ReviewsResponse {
  success: boolean;
  totalReviews: number;
  reviews: ServiceReview[];
}

export default function ServiceReviews({
  serviceId,
}: ServiceReviewsProps) {
  const [reviews, setReviews] = useState<ServiceReview[]>([]);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/reviews/service/${serviceId}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result: ReviewsResponse = await response.json();

        if (!response.ok) {
          throw new Error("Failed to load service reviews.");
        }

        setReviews(result.reviews || []);
        setTotalReviews(result.totalReviews || 0);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [serviceId]);

  const averageRating =
    totalReviews > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) /
      totalReviews
      : 0;

  const getImageUrl = (image?: string) => {
    if (!image) return "";

    return image.startsWith("http")
      ? image
      : `${API_URL.replace(/\/api\/?$/, "")}${image.startsWith("/") ? image : `/${image}`}`;
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="border-t border-base-300 pt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-base-content/60">
              Feedback from customers who booked this service.
            </p>
          </div>

          {totalReviews > 0 && (
            <div className="rounded-xl bg-base-200 px-5 py-3">
              <div className="flex items-center gap-2">
                <Star className="fill-warning text-warning" size={22} />
                <span className="text-2xl font-extrabold">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-sm text-base-content/60">
                  / 5
                </span>
              </div>
              <p className="mt-1 text-xs text-base-content/60">
                {totalReviews} customer reviews
              </p>
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-primary" size={32} />
          </div>
        ) : error ? (
          <div className="mt-6 rounded-xl border border-error/30 bg-error/5 p-6 text-center">
            <p className="text-sm text-error">{error}</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-base-300 bg-base-100 px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MessageSquare size={26} />
            </div>

            <h3 className="mt-4 text-lg font-bold">
              No Reviews Yet
            </h3>

            <p className="mt-2 text-sm text-base-content/60">
              Be the first customer to share your experience with this service.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {reviews.map((review) => {
              const profileImage = getImageUrl(
                review.customer?.profileImage
              );

              return (
                <div
                  key={review._id}
                  className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-primary">
                        {profileImage ? (
                          <Image
                            src={profileImage}
                            alt={review.customer?.name || "Customer"}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        ) : (
                          <UserRound size={22} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold">
                          {review.customer?.name || "Customer"}
                        </h3>
                        <p className="text-xs text-base-content/50">
                          {new Date(review.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 rounded-lg bg-warning/10 px-2 py-1">
                      <Star
                        size={15}
                        className="fill-warning text-warning"
                      />
                      <span className="text-sm font-bold">
                        {review.rating}/5
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        className={
                          star <= review.rating
                            ? "fill-warning text-warning"
                            : "text-base-300"
                        }
                      />
                    ))}
                  </div>

                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-base-content/70">
                    {review.comment}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
