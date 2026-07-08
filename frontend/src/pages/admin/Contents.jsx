import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getContents,
  deleteContent,
} from "../../services/contentService";

import { useAuth } from "../../context/AuthContext";

function Contents() {
  const { user } = useAuth();

  const [contents, setContents] = useState([]);

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/contents"
      : "/admin/contents";

  useEffect(() => {
    loadContents();
  }, []);

  const loadContents = async () => {
    try {
      const data = await getContents();
      setContents(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load content");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this content?")) return;

    try {
      await deleteContent(id);
      toast.success("Content deleted");
      loadContents();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Content Management
        </h1>

        <Link
          to={`${basePath}/add`}
          className="bg-red-600 px-5 py-3 rounded-lg"
        >
          + Add Content
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {contents.map((content) => (
          <div
            key={content.id}
            className="bg-zinc-900 rounded-xl overflow-hidden"
          >
            <img
              src={
                content.poster_url ||
                "https://placehold.co/400x600?text=Poster"
              }
              alt={content.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold">
                {content.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {content.description}
              </p>

              <div className="flex gap-3 mt-6">
                <Link
                  to={`${basePath}/edit/${content.id}`}
                  className="flex-1 bg-blue-600 py-2 rounded text-center"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(content.id)}
                  className="flex-1 bg-red-600 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contents;