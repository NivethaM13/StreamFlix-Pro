import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  getStreamingAnalytics,
} from "../../services/streamingAnalyticsService";

function StreamingAnalytics() {
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getStreamingAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load streaming analytics");
    }
  };

  const totalBandwidth = analytics.reduce(
    (sum, item) => sum + item.bandwidth_usage,
    0
  );

  const totalPlayback = analytics.reduce(
    (sum, item) => sum + item.playback_time,
    0
  );

  const avgBuffer =
    analytics.length > 0
      ? (
          analytics.reduce(
            (sum, item) => sum + item.buffering_time,
            0
          ) / analytics.length
        ).toFixed(2)
      : 0;

  const qualityData = [
    {
      name: "1080p",
      value: analytics.filter(
        (x) => x.video_quality === "1080p"
      ).length,
    },
    {
      name: "720p",
      value: analytics.filter(
        (x) => x.video_quality === "720p"
      ).length,
    },
    {
      name: "480p",
      value: analytics.filter(
        (x) => x.video_quality === "480p"
      ).length,
    },
  ];

  const COLORS = [
    "#ef4444",
    "#22c55e",
    "#3b82f6",
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Streaming Analytics
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2>Total Bandwidth</h2>
          <p className="text-4xl text-red-500 font-bold mt-3">
            {totalBandwidth.toFixed(2)} MB
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2>Total Playback</h2>
          <p className="text-4xl text-green-500 font-bold mt-3">
            {totalPlayback.toFixed(0)} sec
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2>Average Buffer</h2>
          <p className="text-4xl text-blue-500 font-bold mt-3">
            {avgBuffer}s
          </p>
        </div>

      </div>

      <div className="grid lg:grid-cols-2 gap-10">

        <div className="bg-zinc-900 p-6 rounded-xl">

          <h2 className="text-2xl mb-5 font-bold">
            Bandwidth Usage
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={analytics}>
              <XAxis dataKey="content_id" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="bandwidth_usage"
                fill="#ef4444"
              />
            </BarChart>
          </ResponsiveContainer>

        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">

          <h2 className="text-2xl mb-5 font-bold">
            Video Quality
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={qualityData}
                dataKey="value"
                outerRadius={120}
                label
              >
                {qualityData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default StreamingAnalytics;