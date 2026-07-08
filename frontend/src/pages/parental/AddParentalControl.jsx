import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createParentalControl } from "../../services/parentalControlService";

function AddParentalControl() {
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createParentalControl(formData);

      toast.success("Parental Control Added");

      navigate("/admin/parental-controls");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add parental control");
    }
  };

    return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto bg-zinc-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Add Parental Control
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
              className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg"
            >
              Save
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

export default AddParentalControl;