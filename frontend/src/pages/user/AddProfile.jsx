import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createProfile } from "../../services/profileService";

function AddProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    profile_name: "",
    avatar: "",
    kids_profile: false,
    profile_pin: "",
    language: "English",
    date_of_birth: "",
    gender: "",
    country: "",
    bio: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProfile(formData);
      toast.success("Profile Created Successfully");
      navigate("/profiles");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.detail || "Failed to create profile"
      );
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[600px]"
      >
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Add New Profile
        </h1>

        <input
          type="text"
          name="profile_name"
          placeholder="Profile Name"
          value={formData.profile_name}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="text"
          name="avatar"
          placeholder="Avatar Image URL"
          value={formData.avatar}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="password"
          name="profile_pin"
          placeholder="Profile PIN (Optional)"
          value={formData.profile_pin}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="language"
          placeholder="Language"
          value={formData.language}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="date"
          name="date_of_birth"
          value={formData.date_of_birth}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <textarea
          name="bio"
          placeholder="Bio"
          value={formData.bio}
          onChange={handleChange}
          rows="3"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <label className="flex items-center text-white mb-6">
          <input
            type="checkbox"
            name="kids_profile"
            checked={formData.kids_profile}
            onChange={handleChange}
            className="mr-3"
          />
          Kids Profile
        </label>

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg text-white font-semibold"
        >
          Create Profile
        </button>
      </form>
    </div>
  );
}

export default AddProfile;