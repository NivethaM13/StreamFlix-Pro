import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createEpisode } from "../../services/episodeService";

function AddEpisode() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    season_id: "",
    episode_number: "",
    title: "",
    description: "",
    duration_minutes: "",
    thumbnail_url: "",
    video_url: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createEpisode({
        ...formData,
        season_id: Number(formData.season_id),
        episode_number: Number(formData.episode_number),
        duration_minutes: Number(formData.duration_minutes),
      });

      toast.success("Episode Created Successfully");
      navigate("/admin/episodes");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create episode");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[600px]"
      >
        <h1 className="text-4xl text-white font-bold mb-8">
          Add Episode
        </h1>

        <input
          type="number"
          name="season_id"
          placeholder="Season ID"
          value={formData.season_id}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="number"
          name="episode_number"
          placeholder="Episode Number"
          value={formData.episode_number}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Episode Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="number"
          name="duration_minutes"
          placeholder="Duration (Minutes)"
          value={formData.duration_minutes}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="text"
          name="thumbnail_url"
          placeholder="Thumbnail URL"
          value={formData.thumbnail_url}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="video_url"
          placeholder="Video URL"
          value={formData.video_url}
          onChange={handleChange}
          className="w-full p-6 mb-6 rounded bg-zinc-800 text-white"
        />

        <button className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg">
          Create Episode
        </button>
      </form>
    </div>
  );
}

export default AddEpisode;