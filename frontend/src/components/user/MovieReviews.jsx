import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import {
  addReview,
  getReviews,
  getAverageRating,
} from "../../services/reviewService";

function MovieReviews({ contentId }) {
  const { user } = useAuth();

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(0);

  useEffect(() => {
    loadReviews();
    loadAverage();
  }, [contentId]);

  const loadReviews = async () => {
    try {
      const data = await getReviews(contentId);
      setReviews(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadAverage = async () => {
    try {
      const data = await getAverageRating(contentId);
      setAverage(data.average_rating);
    } catch (error) {
      console.error(error);
    }
  };

  const submitReview = async () => {
    if (!user) {
      toast.error("Please login");
      return;
    }

    try {
      await addReview({
        user_id: user.id,
        content_id: contentId,
        rating,
        review,
      });

      toast.success("Review submitted");

      setReview("");
      setRating(5);

      loadReviews();
      loadAverage();
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit review");
    }
  };

  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold mb-4 text-white">
        ⭐ Reviews
      </h2>

      <p className="text-yellow-400 text-xl mb-6">
        Average Rating: {average} ⭐
      </p>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="bg-zinc-800 text-white p-3 rounded-lg w-full mb-4"
        >
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r} Star
            </option>
          ))}
        </select>

        <textarea
          rows="4"
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="w-full bg-zinc-800 text-white p-4 rounded-lg"
        />

        <button
          onClick={submitReview}
          className="mt-4 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Submit Review
        </button>
      </div>

      <div className="mt-10 space-y-4">
        {reviews.map((item) => (
          <div
            key={item.id}
            className="bg-zinc-900 p-5 rounded-xl"
          >
            <h3 className="text-yellow-400">
              {"⭐".repeat(item.rating)}
            </h3>

            <p className="text-white mt-2">
              {item.review}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MovieReviews;