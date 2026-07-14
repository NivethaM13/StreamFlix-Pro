import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getAudioSubtitles,
  createAudioSubtitle,
  deleteAudioSubtitle,
} from "../../services/audioSubtitleService";

function AudioSubtitleManagement() {
  const [contentId, setContentId] = useState(2);

  const [records, setRecords] = useState([]);

  const [form, setForm] = useState({
    language: "",
    audio_url: "",
    subtitle_url: "",
    is_default: false,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getAudioSubtitles(contentId);
      setRecords(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreate = async () => {
    try {
      await createAudioSubtitle({
        content_id: Number(contentId),
        ...form,
      });

      toast.success("Language added");

      setForm({
        language: "",
        audio_url: "",
        subtitle_url: "",
        is_default: false,
      });

      loadData();
    } catch {
      toast.error("Creation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete?")) return;

    try {
      await deleteAudioSubtitle(id);
      toast.success("Deleted");
      loadData();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        Audio & Subtitle Management
      </h1>

      <div className="bg-zinc-900 p-6 rounded-xl mb-8">

        <input
          placeholder="Language"
          value={form.language}
          onChange={(e) =>
            setForm({
              ...form,
              language: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          placeholder="Audio URL"
          value={form.audio_url}
          onChange={(e) =>
            setForm({
              ...form,
              audio_url: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          placeholder="Subtitle URL"
          value={form.subtitle_url}
          onChange={(e) =>
            setForm({
              ...form,
              subtitle_url: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <label className="flex gap-3 mb-6">
          <input
            type="checkbox"
            checked={form.is_default}
            onChange={(e) =>
              setForm({
                ...form,
                is_default: e.target.checked,
              })
            }
          />
          Default Language
        </label>

        <button
          onClick={handleCreate}
          className="bg-red-600 px-6 py-3 rounded-lg"
        >
          Save
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {records.map((item) => (

          <div
            key={item.id}
            className="bg-zinc-900 p-6 rounded-xl"
          >

            <h2 className="text-2xl font-bold text-red-500">
              {item.language}
            </h2>

            <p className="mt-2">
              Audio Available:
              {item.audio_url ? " Yes" : " No"}
            </p>

            <p>
              Subtitle Available:
              {item.subtitle_url ? " Yes" : " No"}
            </p>

            <p>
              Default:
              {item.is_default ? " Yes" : " No"}
            </p>

            <button
              onClick={() => handleDelete(item.id)}
              className="mt-5 bg-red-600 px-4 py-2 rounded"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AudioSubtitleManagement;