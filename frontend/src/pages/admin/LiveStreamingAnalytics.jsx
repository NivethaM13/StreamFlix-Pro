import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getAnalytics,
  createAnalytics,
  deleteAnalytics,
} from "../../services/liveStreamingAnalyticsService";

function LiveStreamingAnalytics() {
  const [analytics, setAnalytics] = useState([]);

  const [form, setForm] = useState({
    live_stream_id: 1,
    live_viewers: "",
    peak_viewers: "",
    stream_health: "Excellent",
    buffer_percentage: "",
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load analytics");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleCreate = async () => {
    try {
      await createAnalytics({
        live_stream_id: Number(form.live_stream_id),
        live_viewers: Number(form.live_viewers),
        peak_viewers: Number(form.peak_viewers),
        stream_health: form.stream_health,
        buffer_percentage: Number(form.buffer_percentage),
      });

      toast.success("Analytics Added");

      setForm({
        live_stream_id: 1,
        live_viewers: "",
        peak_viewers: "",
        stream_health: "Excellent",
        buffer_percentage: "",
      });

      loadAnalytics();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add analytics");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete analytics?")) {
      return;
    }

    try {
      await deleteAnalytics(id);
      toast.success("Deleted");
      loadAnalytics();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        📺 Live Streaming Analytics
      </h1>

      <div className="grid grid-cols-2 gap-4 bg-zinc-900 p-6 rounded-xl mb-10">

        <input
          name="live_stream_id"
          value={form.live_stream_id}
          onChange={handleChange}
          placeholder="Live Stream ID"
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="live_viewers"
          value={form.live_viewers}
          onChange={handleChange}
          placeholder="Live Viewers"
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="peak_viewers"
          value={form.peak_viewers}
          onChange={handleChange}
          placeholder="Peak Viewers"
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="buffer_percentage"
          value={form.buffer_percentage}
          onChange={handleChange}
          placeholder="Buffer %"
          className="bg-zinc-800 p-3 rounded"
        />

        <select
          name="stream_health"
          value={form.stream_health}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        >
          <option>Excellent</option>
          <option>Good</option>
          <option>Average</option>
          <option>Poor</option>
        </select>

        <button
          onClick={handleCreate}
          className="bg-red-600 rounded p-3"
        >
          Save
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {analytics.map((item) => (
          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold text-red-500">
              Stream #{item.live_stream_id}
            </h2>

            <p className="mt-2">
              👥 Live Viewers: {item.live_viewers}
            </p>

            <p>
              📈 Peak Viewers: {item.peak_viewers}
            </p>

            <p>
              💚 Health: {item.stream_health}
            </p>

            <p>
              ⏳ Buffer: {item.buffer_percentage}%
            </p>

            <button
              onClick={() => handleDelete(item.id)}
              className="mt-5 bg-red-600 px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default LiveStreamingAnalytics;