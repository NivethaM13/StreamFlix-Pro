import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createSeason } from "../../services/seasonService";

function AddSeason() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    content_id: "",
    season_number: "",
    title: "",
    description: "",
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
      await createSeason({
        ...formData,
        content_id: Number(formData.content_id),
        season_number: Number(formData.season_number),
      });

      toast.success("Season Created Successfully");
      navigate("/admin/seasons");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create season");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[550px]"
      >
        <h1 className="text-4xl text-white font-bold mb-8">
          Add Season
        </h1>

        <input
          type="number"
          name="content_id"
          placeholder="Content ID"
          value={formData.content_id}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="number"
          name="season_number"
          placeholder="Season Number"
          value={formData.season_number}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Season Title"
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
          className="w-full p-3 mb-6 rounded bg-zinc-800 text-white"
        />

        <button className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg">
          Create Season
        </button>
      </form>
    </div>
  );
}

export default AddSeason;