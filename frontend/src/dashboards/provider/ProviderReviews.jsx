import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Star,
  MessageSquare,
  Loader2,
  TrendingUp,
  Award,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderReviews() {
  const { user } = useOutletContext();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [user]);

  const fetchReviews = async () => {
    try {
      setLoading(true);

      // Reviews will be loaded when the reviews table is configured.
      // For now, we display an empty review state.
      setReviews([]);
    } catch (error) {
      console.error("Error loading reviews:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={18}
        className={
          index < rating
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <Loader2 size={32} className="animate-spin text-[#641E32]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#292329]">
          Customer Reviews
        </h1>

        <p className="text-gray-500 mt-1">
          View customer feedback and monitor your service quality.
        </p>
      </div>

      {/* Rating Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* Average Rating */}
        <div className="bg-white rounded-2xl border p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Average Rating</p>
            <Star className="text-yellow-500" size={22} />
          </div>

          <div className="flex items-center gap-2 mt-3">
            <h2 className="text-3xl font-bold">{averageRating}</h2>
            <div className="flex">
              {renderStars(Math.round(Number(averageRating)))}
            </div>
          </div>

          <p className="text-sm text-gray-500 mt-2">
            Based on customer feedback
          </p>
        </div>

        {/* Total Reviews */}
        <div className="bg-white rounded-2xl border p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Reviews</p>
            <MessageSquare className="text-[#641E32]" size={22} />
          </div>

          <h2 className="text-3xl font-bold mt-3">{reviews.length}</h2>

          <p className="text-sm text-gray-500 mt-2">
            Customer feedback received
          </p>
        </div>

        {/* Reputation */}
        <div className="bg-white rounded-2xl border p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Service Reputation</p>
            <Award className="text-[#D4A373]" size={22} />
          </div>

          <h2 className="text-2xl font-bold mt-3">
            {reviews.length === 0 ? "Building..." : "Excellent"}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Grow your reputation with quality work
          </p>
        </div>

      </div>

      {/* Rating Breakdown */}
      <div className="bg-white rounded-2xl border p-6">

        <h2 className="text-lg font-bold text-gray-800 mb-5">
          Rating Breakdown
        </h2>

        <div className="space-y-4">

          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter(
              (review) => review.rating === star
            ).length;

            const percentage =
              reviews.length > 0
                ? (count / reviews.length) * 100
                : 0;

            return (
              <div key={star} className="flex items-center gap-3">

                <div className="flex items-center gap-1 w-14">
                  <span className="text-sm font-medium">{star}</span>
                  <Star
                    size={15}
                    className="fill-yellow-400 text-yellow-400"
                  />
                </div>

                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <span className="text-sm text-gray-500 w-8 text-right">
                  {count}
                </span>

              </div>
            );
          })}

        </div>

      </div>

      {/* Reviews List */}
      <div className="bg-white rounded-2xl border overflow-hidden">

        <div className="p-5 sm:p-6 border-b">
          <h2 className="text-lg font-bold text-gray-800">
            Recent Customer Reviews
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Feedback from customers who used your services
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="py-14 px-6 text-center">

            <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
              <Star size={28} className="text-yellow-500" />
            </div>

            <h3 className="font-semibold text-gray-800">
              No reviews yet
            </h3>

            <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
              Once customers complete services and leave feedback,
              their reviews will appear here.
            </p>

          </div>
        ) : (
          <div className="divide-y divide-gray-100">

            {reviews.map((review) => (
              <div key={review.id} className="p-5 sm:p-6">

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {review.customer_name || "Customer"}
                    </h3>

                    <div className="flex items-center gap-1 mt-2">
                      {renderStars(review.rating)}
                    </div>
                  </div>

                  <p className="text-xs text-gray-400">
                    {review.created_at
                      ? new Date(review.created_at).toLocaleDateString("en-IN")
                      : ""}
                  </p>

                </div>

                {review.comment && (
                  <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                    {review.comment}
                  </p>
                )}

              </div>
            ))}

          </div>
        )}

      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-[#641E32]/5 to-[#D4A373]/10 rounded-2xl border border-[#D4A373]/20 p-5 sm:p-6">

        <div className="flex items-start gap-3">
          <TrendingUp className="text-[#641E32] mt-1" size={22} />

          <div>
            <h3 className="font-semibold text-[#641E32]">
              Build a Strong Reputation
            </h3>

            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Deliver quality work, arrive on time, communicate clearly,
              and treat every customer professionally. Positive experiences
              help you build trust and attract more customers.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}