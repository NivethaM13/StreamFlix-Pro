import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getUserAchievements } from "../../services/achievementService";

function AchievementDashboard() {
  const userId = 1;

  const [badges, setBadges] = useState([]);

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const data = await getUserAchievements(userId);
      setBadges(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load achievements");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        🏆 Achievement Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {badges.map((badge) => (

          <div
            key={badge.id}
            className={`rounded-xl p-6 shadow-lg ${
              badge.earned
                ? "bg-yellow-600"
                : "bg-zinc-900"
            }`}
          >

            <div className="text-6xl text-center">
              {badge.badge_icon}
            </div>

            <h2 className="text-2xl font-bold text-center mt-4">
              {badge.badge_name}
            </h2>

            <p className="text-center mt-3">
              {badge.description}
            </p>

            <div className="mt-5 text-center">

              {badge.earned ? (
                <span className="bg-green-600 px-4 py-2 rounded-full">
                  Earned
                </span>
              ) : (
                <span className="bg-red-600 px-4 py-2 rounded-full">
                  Locked
                </span>
              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AchievementDashboard;