import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { deleteProfile } from "../../services/profileService";

function ProfileSelectorCard({ profile, refreshProfiles }) {
  const navigate = useNavigate();
  const { setActiveProfile } = useAuth();

  const handleSelect = () => {
    setActiveProfile(profile);
    localStorage.setItem(
      "activeProfile",
      JSON.stringify(profile)
    );
    navigate("/user");
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    navigate(`/edit-profile?id=${profile.id}`);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();

    if (!window.confirm("Delete this profile?")) return;

    try {
      await deleteProfile(profile.id);
      toast.success("Profile Deleted");
      refreshProfiles();
    } catch (error) {
      console.error(error);
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="relative flex flex-col items-center">

      <div
        onClick={handleSelect}
        className="cursor-pointer group"
      >
        <img
          src={
            profile.avatar && profile.avatar.trim() !== ""
              ? profile.avatar
              : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  profile.profile_name
                )}&background=dc2626&color=ffffff&size=256`
          }
          alt={profile.profile_name}
          className="w-40 h-40 rounded-full border-4 border-transparent object-cover group-hover:border-red-600 group-hover:scale-105 transition-all duration-300"
        />
      </div>

      <h2 className="mt-4 text-white text-xl font-semibold">
        {profile.profile_name}
      </h2>

      {profile.kids_profile && (
        <span className="mt-2 px-3 py-1 bg-green-600 rounded-full text-white text-sm">
          Kids
        </span>
      )}

      <div className="flex gap-4 mt-5">

        <button
          onClick={handleEdit}
          className="text-blue-400 hover:text-blue-600"
        >
          <FaEdit size={20} />
        </button>

        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700"
        >
          <FaTrash size={20} />
        </button>

      </div>

    </div>
  );
}

export default ProfileSelectorCard;