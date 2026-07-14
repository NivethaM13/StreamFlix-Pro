import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getTrailers,
  createTrailer,
  deleteTrailer,
  incrementTrailerViews,
} from "../../services/trailerService";

function TrailerManagement() {
  const [trailers, setTrailers] = useState([]);

  const [form, setForm] = useState({
    content_id: "",
    trailer_title: "",
    trailer_url: "",
    auto_play: true,
  });

  useEffect(() => {
    loadTrailers();
  }, []);

  const loadTrailers = async () => {
    try {
      const data = await getTrailers();
      setTrailers(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load trailers");
    }
  };

  const handleCreate = async () => {
    if (
      !form.content_id ||
      !form.trailer_title ||
      !form.trailer_url
    ) {
      toast.error("Fill all required fields");
      return;
    }

    try {
      await createTrailer({
        ...form,
        content_id: Number(form.content_id),
      });

      toast.success("Trailer uploaded");

      setForm({
        content_id: "",
        trailer_title: "",
        trailer_url: "",
        auto_play: true,
      });

      loadTrailers();
    } catch (error) {
      console.error(error);
      toast.error("Upload failed");
    }
  };

  const handlePreview = async (id, url) => {
    try {
      await incrementTrailerViews(id);
      window.open(url, "_blank");
      loadTrailers();
    } catch {
      toast.error("Unable to open trailer");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete trailer?")) return;

    try {
      await deleteTrailer(id);
      toast.success("Trailer deleted");
      loadTrailers();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        Trailer Management
      </h1>

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Upload Trailer
        </h2>

        <input
          type="number"
          placeholder="Content ID"
          value={form.content_id}
          onChange={(e) =>
            setForm({ ...form, content_id: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Trailer Title"
          value={form.trailer_title}
          onChange={(e) =>
            setForm({ ...form, trailer_title: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Trailer URL"
          value={form.trailer_url}
          onChange={(e) =>
            setForm({ ...form, trailer_url: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <label className="flex items-center gap-3 mb-6">
          <input
            type="checkbox"
            checked={form.auto_play}
            onChange={(e) =>
              setForm({
                ...form,
                auto_play: e.target.checked,
              })
            }
          />
          Auto Play Trailer
        </label>

        <button
          onClick={handleCreate}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Upload Trailer
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {trailers.map((item) => (

          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-5"
          >

            <h2 className="text-2xl font-bold text-red-500">
              {item.trailer_title}
            </h2>

            <p className="mt-2">
              Content ID: {item.content_id}
            </p>

            <p className="mt-2">
              Auto Play: {item.auto_play ? "Yes" : "No"}
            </p>

            <p className="mt-2">
              Views: {item.total_views}
            </p>

            <div className="flex gap-3 mt-6">

              <button
                onClick={() =>
                  handlePreview(item.id, item.trailer_url)
                }
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                ▶ Preview
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default TrailerManagement;