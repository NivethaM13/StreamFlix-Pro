import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  getContentAnalytics,
} from "../../../services/contentAnalyticsService";

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getContentAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load analytics");
    }
  };

  const totalViews = analytics.reduce(
    (sum, item) => sum + item.total_views,
    0
  );

  const totalWatchTime = analytics.reduce(
    (sum, item) => sum + item.total_watch_time,
    0
  );

  const averageRating =
    analytics.length > 0
      ? (
          analytics.reduce(
            (sum, item) => sum + item.average_rating,
            0
          ) / analytics.length
        ).toFixed(1)
      : 0;

  const topRated = [...analytics]
    .sort((a, b) => b.average_rating - a.average_rating)
    .slice(0, 5);

  const mostWatched = [...analytics]
    .sort((a, b) => b.total_views - a.total_views)
    .slice(0, 5);

  const trending = [...analytics]
    .sort((a, b) => b.total_watch_time - a.total_watch_time)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Content Analytics Dashboard
      </h1>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400">
            Total Views
          </h2>

          <p className="text-4xl font-bold mt-4 text-red-500">
            {totalViews}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400">
            Watch Time
          </h2>

          <p className="text-4xl font-bold mt-4 text-red-500">
            {totalWatchTime}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400">
            Average Rating
          </h2>

          <p className="text-4xl font-bold mt-4 text-yellow-400">
            ⭐ {averageRating}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-gray-400">
            Total Contents
          </h2>

          <p className="text-4xl font-bold mt-4 text-green-400">
            {analytics.length}
          </p>
        </div>

      </div>

      {/* Views Chart */}

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <h2 className="text-3xl font-bold mb-6">
          Views by Content
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={analytics}>

            <XAxis dataKey="content_id" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="total_views"
              fill="#ef4444"
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Top Lists */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold text-yellow-400 mb-4">
            ⭐ Top Rated
          </h2>

          {topRated.map((item) => (
            <div
              key={item.id}
              className="border-b border-zinc-700 py-2"
            >
              <p>
                Content #{item.content_id}
              </p>

              <p className="text-sm text-gray-400">
                Rating : ⭐ {item.average_rating}
              </p>
            </div>
          ))}

        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold text-blue-400 mb-4">
            👁 Most Watched
          </h2>

          {mostWatched.map((item) => (
            <div
              key={item.id}
              className="border-b border-zinc-700 py-2"
            >
              <p>
                Content #{item.content_id}
              </p>

              <p className="text-sm text-gray-400">
                {item.total_views} Views
              </p>
            </div>
          ))}

        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">

          <h2 className="text-2xl font-bold text-red-500 mb-4">
            🔥 Trending
          </h2>

          {trending.map((item) => (
            <div
              key={item.id}
              className="border-b border-zinc-700 py-2"
            >
              <p>
                Content #{item.content_id}
              </p>

              <p className="text-sm text-gray-400">
                {item.total_watch_time} mins watched
              </p>
            </div>
          ))}

        </div>

      </div>

      {/* Analytics Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {analytics.map((item) => (

          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-6 shadow-lg hover:scale-105 transition"
          >

            <h2 className="text-2xl font-bold text-red-500">
              Content #{item.content_id}
            </h2>

            <div className="mt-5 space-y-2">

              <p>
                👁 <strong>Views:</strong> {item.total_views}
              </p>

              <p>
                ⏱ <strong>Watch Time:</strong> {item.total_watch_time}
              </p>

              <p>
                ⭐ <strong>Rating:</strong> {item.average_rating}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AnalyticsDashboard;