import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getParentalControlById,
  updateParentalControl,
} from "../../services/parentalControlService";

function EditParentalControl() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    profile_id: "",
    pin: "",
    max_age_rating: "U",
    screen_time_limit: 120,
    allow_live_tv: true,
    allow_downloads: true,
    profile_locked: false,
  });

  useEffect(() => {
    loadControl();
  }, []);

  const loadControl = async () => {
    try {
      const data = await getParentalControlById(id);

      setFormData({
        profile_id: data.profile_id,
        pin: data.pin,
        max_age_rating: data.max_age_rating,
        screen_time_limit: data.screen_time_limit,
        allow_live_tv: data.allow_live_tv,
        allow_downloads: data.allow_downloads,
        profile_locked: data.profile_locked,
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load parental control");
    }
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateParentalControl(id, formData);

      toast.success("Parental Control Updated");

      navigate("/admin/parental-controls");
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto bg-zinc-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Edit Parental Control
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-6"
        >

          <div>
            <label className="block mb-2">
              Profile ID
            </label>

            <input
              type="number"
              name="profile_id"
              value={formData.profile_id}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              PIN
            </label>

            <input
              type="password"
              name="pin"
              maxLength={10}
              value={formData.pin}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Maximum Age Rating
            </label>

            <select
              name="max_age_rating"
              value={formData.max_age_rating}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            >
              <option value="U">U</option>
              <option value="U/A 7+">U/A 7+</option>
              <option value="U/A 13+">U/A 13+</option>
              <option value="U/A 16+">U/A 16+</option>
              <option value="A">A</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              Screen Time Limit (minutes)
            </label>

            <input
              type="number"
              name="screen_time_limit"
              value={formData.screen_time_limit}
              onChange={handleChange}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="allow_live_tv"
              checked={formData.allow_live_tv}
              onChange={handleChange}
            />
            <label>Allow Live TV</label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="allow_downloads"
              checked={formData.allow_downloads}
              onChange={handleChange}
            />
            <label>Allow Downloads</label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="profile_locked"
              checked={formData.profile_locked}
              onChange={handleChange}
            />
            <label>Lock Profile</label>
          </div>

          <div></div>

          <div className="md:col-span-2 flex gap-4 mt-6">

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg"
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/parental-controls")}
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

export default EditParentalControl;