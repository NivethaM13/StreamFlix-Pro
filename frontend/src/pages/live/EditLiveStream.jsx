import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getLiveStreamById,
  updateLiveStream,
} from "../../services/liveStreamService";

import { useAuth } from "../../context/AuthContext";

function EditLiveStream() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/live-streams"
      : "/admin/live-streams";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    stream_type: "Live TV",
    thumbnail_url: "",
    stream_url: "",
    start_time: "",
    end_time: "",
    status: "Upcoming",
  });

  useEffect(() => {
    loadLiveStream();
  }, []);

  const loadLiveStream = async () => {
    try {
      const data = await getLiveStreamById(id);

      setFormData({
        title: data.title || "",
        description: data.description || "",
        stream_type: data.stream_type || "Live TV",
        thumbnail_url: data.thumbnail_url || "",
        stream_url: data.stream_url || "",
        start_time: data.start_time
          ? data.start_time.slice(0, 16)
          : "",
        end_time: data.end_time
          ? data.end_time.slice(0, 16)
          : "",
        status: data.status || "Upcoming",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load live stream");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateLiveStream(id, formData);

      toast.success("Live Stream Updated");

      navigate(basePath);
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };


    return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto bg-zinc-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Edit Live Stream
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-6"
        >

          <div>
            <label className="block mb-2">
              Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Stream Type
            </label>

            <select
              name="stream_type"
              value={formData.stream_type}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="Live TV">Live TV</option>
              <option value="Sports">Sports</option>
              <option value="Live Event">Live Event</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2">
              Description
            </label>

            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2">
              Thumbnail URL
            </label>

            <input
              type="text"
              name="thumbnail_url"
              value={formData.thumbnail_url}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2">
              Stream URL
            </label>

            <input
              type="text"
              name="stream_url"
              value={formData.stream_url}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Start Time
            </label>

            <input
              type="datetime-local"
              name="start_time"
              value={formData.start_time}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              End Time
            </label>

            <input
              type="datetime-local"
              name="end_time"
              value={formData.end_time}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Live">Live</option>
              <option value="Ended">Ended</option>
            </select>
          </div>

          <div></div>

          <div className="md:col-span-2 flex gap-4 mt-6">

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg"
            >
              Update Live Stream
            </button>

            <button
              type="button"
              onClick={() => navigate(basePath)}
              className="bg-zinc-700 hover:bg-zinc-600 px-8 py-3 rounded-lg"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditLiveStream;