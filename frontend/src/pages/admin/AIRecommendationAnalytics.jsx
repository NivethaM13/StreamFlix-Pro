import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getAIAnalytics,
  createAIAnalytics,
  deleteAIAnalytics,
} from "../../services/aiRecommendationAnalyticsService";

function AIRecommendationAnalytics() {
  const [records, setRecords] = useState([]);

  const [form, setForm] = useState({
    content_id: 2,
    recommendation_accuracy: "",
    user_engagement: "",
    click_through_rate: "",
    recommendation_count: "",
    report_name: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getAIAnalytics();
      setRecords(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load analytics");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreate = async () => {
    try {
      await createAIAnalytics({
        content_id: Number(form.content_id),
        recommendation_accuracy: Number(form.recommendation_accuracy),
        user_engagement: Number(form.user_engagement),
        click_through_rate: Number(form.click_through_rate),
        recommendation_count: Number(form.recommendation_count),
        report_name: form.report_name,
      });

      toast.success("AI Analytics Added");

      setForm({
        content_id: 2,
        recommendation_accuracy: "",
        user_engagement: "",
        click_through_rate: "",
        recommendation_count: "",
        report_name: "",
      });

      loadData();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    try {
      await deleteAIAnalytics(id);
      toast.success("Deleted");
      loadData();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        🤖 AI Recommendation Analytics
      </h1>

      <div className="grid grid-cols-2 gap-4 bg-zinc-900 p-6 rounded-xl mb-10">

        <input
          name="content_id"
          placeholder="Content ID"
          value={form.content_id}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="report_name"
          placeholder="Report Name"
          value={form.report_name}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="recommendation_accuracy"
          placeholder="Recommendation Accuracy (%)"
          value={form.recommendation_accuracy}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="user_engagement"
          placeholder="User Engagement (%)"
          value={form.user_engagement}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="click_through_rate"
          placeholder="Click Through Rate (%)"
          value={form.click_through_rate}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="recommendation_count"
          placeholder="Recommendation Count"
          value={form.recommendation_count}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <button
          onClick={handleCreate}
          className="bg-red-600 rounded p-3"
        >
          Save
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {records.map((item) => (
          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold text-red-500">
              Content #{item.content_id}
            </h2>

            <p className="mt-2">
              🎯 Accuracy: {item.recommendation_accuracy}%
            </p>

            <p>
              👤 Engagement: {item.user_engagement}%
            </p>

            <p>
              🖱️ CTR: {item.click_through_rate}%
            </p>

            <p>
              🎬 Recommendations: {item.recommendation_count}
            </p>

            <p>
              📊 {item.report_name}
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

export default AIRecommendationAnalytics;