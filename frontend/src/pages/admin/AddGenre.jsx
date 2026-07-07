import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createGenre } from "../../services/genreService";

function AddGenre() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
      await createGenre(formData);

      toast.success("Genre Created Successfully");
      navigate("/admin/genres");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create genre");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[550px]"
      >
        <h1 className="text-4xl text-white font-bold mb-8">
          Add Genre
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Genre Name"
          value={formData.name}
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
          Create Genre
        </button>
      </form>
    </div>
  );
}

export default AddGenre;