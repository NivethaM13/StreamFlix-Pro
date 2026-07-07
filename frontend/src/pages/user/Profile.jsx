import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfiles } from "../../services/profileService";
import ProfileSelectorCard from "../../components/user/ProfileSelectorCard";

function Profile() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      const data = await getProfiles();
      setProfiles(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-10">

      <h1 className="text-5xl font-bold text-white mb-12">
        Who's Watching?
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

        {profiles.map((profile) => (
         <ProfileSelectorCard
    key={profile.id}
    profile={profile}
    refreshProfiles={loadProfiles}
/>


        ))}

        <Link
          to="/add-profile"
          className="w-40 h-40 rounded-full border-4 border-dashed border-gray-600 flex items-center justify-center text-6xl text-white hover:border-red-600 hover:text-red-600 transition-all duration-300"
        >
          +
        </Link>

      </div>

    </div>
  );
}

export default Profile;