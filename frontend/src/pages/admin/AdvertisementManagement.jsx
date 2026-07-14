import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getAdvertisements,
  createAdvertisement,
  deleteAdvertisement,
} from "../../services/advertisementService";

function AdvertisementManagement() {
  const [ads, setAds] = useState([]);

  const [form, setForm] = useState({
    ad_title: "",
    ad_type: "PRE_ROLL",
    media_url: "",
    redirect_url: "",
    skip_enabled: true,
    display_order: 1,
    start_date: "",
    end_date: "",
    is_active: true,
  });

  useEffect(() => {
    loadAds();
  }, []);

  const loadAds = async () => {
    try {
      const data = await getAdvertisements();
      setAds(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load advertisements");
    }
  };

  const handleCreate = async () => {
    if (!form.ad_title || !form.media_url) {
      toast.error("Fill required fields");
      return;
    }

    try {
      await createAdvertisement(form);

      toast.success("Advertisement created");

      setForm({
        ad_title: "",
        ad_type: "PRE_ROLL",
        media_url: "",
        redirect_url: "",
        skip_enabled: true,
        display_order: 1,
        start_date: "",
        end_date: "",
        is_active: true,
      });

      loadAds();
    } catch (error) {
      console.error(error);
      toast.error("Creation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete advertisement?")) return;

    try {
      await deleteAdvertisement(id);
      toast.success("Deleted");
      loadAds();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-8">
        Advertisement Management
      </h1>

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <input
          type="text"
          placeholder="Advertisement Title"
          value={form.ad_title}
          onChange={(e) =>
            setForm({ ...form, ad_title: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <select
          value={form.ad_type}
          onChange={(e) =>
            setForm({ ...form, ad_type: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        >
          <option value="PRE_ROLL">Pre-roll</option>
          <option value="MID_ROLL">Mid-roll</option>
          <option value="BANNER">Banner</option>
        </select>

        <input
          type="text"
          placeholder="Media URL"
          value={form.media_url}
          onChange={(e) =>
            setForm({ ...form, media_url: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Redirect URL"
          value={form.redirect_url}
          onChange={(e) =>
            setForm({ ...form, redirect_url: e.target.value })
          }
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <label className="flex items-center gap-3 mb-4">
          <input
            type="checkbox"
            checked={form.skip_enabled}
            onChange={(e) =>
              setForm({
                ...form,
                skip_enabled: e.target.checked,
              })
            }
          />
          Skip Enabled
        </label>

        <button
          onClick={handleCreate}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Create Advertisement
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {ads.map((ad) => (

          <div
            key={ad.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              {ad.ad_title}
            </h2>

            <p className="mt-3">
              Type: {ad.ad_type}
            </p>

            <p>
              Skip: {ad.skip_enabled ? "Yes" : "No"}
            </p>

            <p>
              Status: {ad.is_active ? "Active" : "Inactive"}
            </p>

            <button
              onClick={() => handleDelete(ad.id)}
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

export default AdvertisementManagement;