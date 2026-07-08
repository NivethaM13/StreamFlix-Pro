import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getDownloads,
  deleteDownload,
} from "../../services/downloadService";

import { useAuth } from "../../context/AuthContext";

function MyDownloads() {
  const { user } = useAuth();

  const [downloads, setDownloads] = useState([]);

  useEffect(() => {
    if (user?.id) {
      loadDownloads();
    }
  }, [user]);

  const loadDownloads = async () => {
    try {
      const data = await getDownloads(user.id);
      setDownloads(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load downloads");
    }
  };

  const removeDownload = async (downloadId) => {
    try {
      await deleteDownload(downloadId);
      toast.success("Download removed");
      loadDownloads();
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove download");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        My Downloads
      </h1>

      {downloads.length === 0 ? (
        <div className="text-gray-400 text-xl">
          No downloaded movies.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {downloads.map((download) => (
            <div
              key={download.id}
              className="bg-zinc-900 rounded-xl overflow-hidden"
            >
              <img
                src={download.content.poster_url}
                alt={download.content.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h3 className="text-xl font-bold">
                  {download.content.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  Status: {download.status}
                </p>

                <div className="flex gap-3 mt-5">

                  <Link
                    to={`/watch/${download.content.id}`}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-center py-2 rounded-lg"
                  >
                    ▶ Play
                  </Link>

                  <button
                    onClick={() => removeDownload(download.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg"
                  >
                    Remove
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyDownloads;