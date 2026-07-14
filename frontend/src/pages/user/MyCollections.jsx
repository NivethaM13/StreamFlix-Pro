import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getUserCollections,
  createCollection,
  deleteCollection,
} from "../../services/collectionService";

function MyCollections() {
  // Replace with logged-in user later
  const userId = 1;

  const [collections, setCollections] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(true);

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
    try {
      const data = await getUserCollections(userId);
      setCollections(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load collections");
    }
  };

  const handleCreate = async () => {
    if (!name.trim()) {
      toast.error("Collection name is required");
      return;
    }

    try {
      await createCollection({
        user_id: userId,
        name,
        description,
        is_private: isPrivate,
      });

      toast.success("Collection created");

      setName("");
      setDescription("");
      setIsPrivate(true);

      loadCollections();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create collection");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this collection?")) return;

    try {
      await deleteCollection(id);
      toast.success("Collection deleted");
      loadCollections();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        My Collections
      </h1>

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Create Collection
        </h2>

        <input
          type="text"
          placeholder="Collection Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 mb-4"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 rounded-lg bg-zinc-800 mb-4"
        />

        <label className="flex items-center gap-3 mb-6">
          <input
            type="checkbox"
            checked={isPrivate}
            onChange={(e) => setIsPrivate(e.target.checked)}
          />
          Private Collection
        </label>

        <button
          onClick={handleCreate}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Create Collection
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {collections.map((collection) => (

          <div
            key={collection.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              {collection.name}
            </h2>

            <p className="mt-3">
              {collection.description}
            </p>

            <p className="mt-4">
              {collection.is_private ? (
                <span className="bg-purple-600 px-3 py-1 rounded-full">
                  🔒 Private
                </span>
              ) : (
                <span className="bg-green-600 px-3 py-1 rounded-full">
                  🌍 Public
                </span>
              )}
            </p>

            <button
              onClick={() => handleDelete(collection.id)}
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

export default MyCollections;