function ProfileCard({ profile }) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-8 shadow-lg">

      <div className="flex flex-col items-center">

        <img
  src={
    profile.avatar && profile.avatar.trim() !== ""
      ? profile.avatar
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          profile.profile_name
        )}&background=dc2626&color=ffffff&size=256`
  }
  alt="Profile"
  className="w-36 h-36 rounded-full border-4 border-red-600 object-cover"
/>

        <h2 className="text-3xl font-bold text-white mt-6">
          {profile.profile_name}
        </h2>

        <p className="text-gray-400 mt-2">
          {profile.bio || "No bio available"}
        </p>

      </div>

      <div className="mt-8 space-y-3">

        <div className="flex justify-between text-white">
          <span>Gender</span>
          <span>{profile.gender || "-"}</span>
        </div>

        <div className="flex justify-between text-white">
          <span>Date of Birth</span>
          <span>{profile.date_of_birth || "-"}</span>
        </div>

        <div className="flex justify-between text-white">
          <span>Language</span>
          <span>{profile.language || "-"}</span>
        </div>

        <div className="flex justify-between text-white">
          <span>Country</span>
          <span>{profile.country || "-"}</span>
        </div>

      </div>

    </div>
  );
}

export default ProfileCard;