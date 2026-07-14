import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getSchedules,
  createSchedule,
  deleteSchedule,
} from "../../services/contentSchedulerService";

function ContentScheduler() {
  const [schedules, setSchedules] = useState([]);

  const [contentId, setContentId] = useState("");

  const [publishDate, setPublishDate] = useState("");

  const [expiryDate, setExpiryDate] = useState("");

  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = async () => {
    try {
      const data = await getSchedules();
      setSchedules(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load schedules");
    }
  };

  const handleCreate = async () => {
    if (!contentId || !publishDate) {
      toast.error("Fill required fields");
      return;
    }

    try {
      await createSchedule({
        content_id: Number(contentId),
        publish_date: publishDate,
        expiry_date: expiryDate || null,
      });

      toast.success("Schedule created");

      setContentId("");
      setPublishDate("");
      setExpiryDate("");

      loadSchedules();
    } catch (error) {
      console.error(error);
      toast.error("Creation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete schedule?")) return;

    try {
      await deleteSchedule(id);

      toast.success("Deleted");

      loadSchedules();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const getCountdown = (date) => {
    const diff =
      new Date(date).getTime() - new Date().getTime();

    if (diff <= 0) return "Released";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (diff / (1000 * 60 * 60)) % 24
    );

    return `${days}d ${hours}h`;
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        Content Availability Scheduler
      </h1>

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Schedule New Content
        </h2>

        <input
          type="number"
          placeholder="Content ID"
          value={contentId}
          onChange={(e) => setContentId(e.target.value)}
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          type="datetime-local"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          type="datetime-local"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          className="w-full bg-zinc-800 p-3 rounded mb-6"
        />

        <button
          onClick={handleCreate}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Schedule Content
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {schedules.map((item) => (

          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              Content #{item.content_id}
            </h2>

            <p className="mt-4">
              Publish:
              {" "}
              {new Date(item.publish_date).toLocaleString()}
            </p>

            <p>
              Expiry:
              {" "}
              {item.expiry_date
                ? new Date(item.expiry_date).toLocaleString()
                : "Never"}
            </p>

            <p className="mt-3">
              Countdown:
              {" "}
              {getCountdown(item.publish_date)}
            </p>

            <p className="mt-3">
              {item.is_published ? "🟢 Published" : "🟡 Scheduled"}
            </p>

            <p>
              {item.is_expired ? "🔴 Expired" : "🟢 Active"}
            </p>

            <button
              onClick={() => handleDelete(item.id)}
              className="mt-6 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ContentScheduler;