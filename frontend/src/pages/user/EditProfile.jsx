import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getProfileById,
  updateProfile,
} from "../../services/profileService";

function EditProfile() {
  const [profile, setProfile] = useState({
    profile_name: "",
    avatar: "",
    date_of_birth: "",
    gender: "",
    language: "",
    country: "",
    bio: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfileById(1); // Temporary
      setProfile(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load profile");
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProfile(1, profile); // Temporary
      toast.success("Profile Updated Successfully");
    } catch (error) {
      console.error(error);
      toast.error("Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[550px]"
      >
        <h1 className="text-4xl text-white font-bold mb-8">
          Edit Profile
        </h1>

        <input
          type="text"
          name="profile_name"
          value={profile.profile_name}
          onChange={handleChange}
          placeholder="Profile Name"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="avatar"
          value={profile.avatar}
          onChange={handleChange}
          placeholder="Avatar URL"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="date"
          name="date_of_birth"
          value={profile.date_of_birth}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="gender"
          value={profile.gender}
          onChange={handleChange}
          placeholder="Gender"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="language"
          value={profile.language}
          onChange={handleChange}
          placeholder="Language"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="text"
          name="country"
          value={profile.country}
          onChange={handleChange}
          placeholder="Country"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <textarea
          name="bio"
          value={profile.bio}
          onChange={handleChange}
          placeholder="Bio"
          rows="4"
          className="w-full p-3 mb-6 rounded bg-zinc-800 text-white"
        />

        <button
          type="submit"
          className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700 text-white font-semibold"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditProfile;