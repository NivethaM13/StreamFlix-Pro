import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getContentById,
  updateContent,
} from "../../services/contentService";

import { getCategories } from "../../services/categoryService";
import { getGenres } from "../../services/genreService";
import { useAuth } from "../../context/AuthContext";

function EditContent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/contents"
      : "/admin/contents";

  const [categories, setCategories] = useState([]);
  const [genres, setGenres] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
    genre_id: "",
    content_type: "Movie",
    language: "",
    release_year: "",
    duration_minutes: "",
    age_rating: "U",
    poster_url: "",
    video_url: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [content, categoryData, genreData] =
  await Promise.all([
    getContentById(id),
    getCategories(),
    getGenres(),
  ]);

      setCategories(categoryData);
      setGenres(genreData);

      setFormData({
        title: content.title || "",
        description: content.description || "",
        category_id: content.category_id || "",
        genre_id: content.genre_id || "",
        content_type: content.content_type || "Movie",
        language: content.language || "",
        release_year: content.release_year || "",
        duration_minutes:
          content.duration_minutes || "",
        age_rating: content.age_rating || "U",
        poster_url: content.poster_url || "",
        video_url: content.video_url || "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load content");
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
      await updateContent(id, {
        ...formData,
        category_id: Number(formData.category_id),
        genre_id: Number(formData.genre_id),
        release_year: Number(formData.release_year),
        duration_minutes: Number(
          formData.duration_minutes
        ),
      });

      toast.success("Content updated successfully");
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
          Edit Content
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-6"
        >

          <div>
            <label className="block mb-2">Title</label>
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
            <label className="block mb-2">Language</label>
            <input
              type="text"
              name="language"
              value={formData.language}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2">Description</label>
            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">Category</label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2">Genre</label>
            <select
              name="genre_id"
              value={formData.genre_id}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="">Select Genre</option>

              {genres.map((genre) => (
                <option
                  key={genre.id}
                  value={genre.id}
                >
                  {genre.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2">Content Type</label>
            <select
              name="content_type"
              value={formData.content_type}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="Movie">Movie</option>
              <option value="Series">Series</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Release Year</label>
            <input
              type="number"
              name="release_year"
              value={formData.release_year}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">Duration (Minutes)</label>
            <input
              type="number"
              name="duration_minutes"
              value={formData.duration_minutes}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">Age Rating</label>
            <select
              name="age_rating"
              value={formData.age_rating}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="U">U</option>
              <option value="U/A">U/A</option>
              <option value="A">A</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2">Poster URL</label>
            <input
              type="text"
              name="poster_url"
              value={formData.poster_url}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2">Video URL</label>
            <input
              type="text"
              name="video_url"
              value={formData.video_url}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="md:col-span-2 flex gap-4 mt-4">

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg"
            >
              Update Content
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

export default EditContent;