import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getAllReviews,
  deleteReview,
} from "../../services/reviewService";



function ManagerReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
     const data = await getAllReviews();
      setReviews(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load reviews");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review?")) return;

    try {
      await deleteReview(id);
      toast.success("Review deleted successfully");
      loadReviews();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold">
            Review Management
          </h1>

          <span className="bg-red-600 px-4 py-2 rounded-lg">
            Total Reviews : {reviews.length}
          </span>
        </div>

        {reviews.length === 0 ? (
          <div className="bg-zinc-900 rounded-xl p-10 text-center text-gray-400 text-xl">
            No reviews available.
          </div>
        ) : (
          <div className="space-y-6">

            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-zinc-900 rounded-xl p-6 border border-zinc-800"
              >
                <div className="flex justify-between items-start">

                  <div className="space-y-3">

                    <h2 className="text-2xl font-bold text-red-500">
                      {review.content?.title || "Movie"}
                    </h2>

                    <p>
                      <span className="font-semibold">
                        User :
                      </span>{" "}
                      {review.user?.full_name || "Unknown"}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Rating :
                      </span>{" "}
                      ⭐ {review.rating}/5
                    </p>

                    <p className="text-gray-300">
                      {review.comment}
                    </p>

                  </div>

                  <button
                    onClick={() => handleDelete(review.id)}
                    className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default ManagerReviews;