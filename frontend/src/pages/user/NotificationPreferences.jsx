import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getNotificationPreference,
  updateNotificationPreference,
} from "../../services/notificationPreferenceService";

function NotificationPreferences() {
  const userId = 1;

  const [settings, setSettings] = useState(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await getNotificationPreference(userId);
      setSettings(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load preferences");
    }
  };

  const handleToggle = async (field) => {
    try {
      const updated = {
        [field]: !settings[field],
      };

      const response = await updateNotificationPreference(
        userId,
        updated
      );

      setSettings(response);

      toast.success("Preference updated");
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  if (!settings) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading...
      </div>
    );
  }

  const options = [
    {
      key: "episode_alerts",
      label: "📺 Episode Alerts",
    },
    {
      key: "season_alerts",
      label: "🎬 Season Alerts",
    },
    {
      key: "renewal_reminders",
      label: "💳 Renewal Reminders",
    },
    {
      key: "recommendation_notifications",
      label: "🤖 Personalized Recommendations",
    },
    {
      key: "promotional_notifications",
      label: "🎁 Promotional Notifications",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Notification Preferences
      </h1>

      <div className="max-w-2xl bg-zinc-900 rounded-xl p-8">

        {options.map((item) => (
          <div
            key={item.key}
            className="flex justify-between items-center py-4 border-b border-zinc-700"
          >
            <span>{item.label}</span>

            <button
              onClick={() => handleToggle(item.key)}
              className={`px-5 py-2 rounded-lg ${
                settings[item.key]
                  ? "bg-green-600"
                  : "bg-red-600"
              }`}
            >
              {settings[item.key] ? "ON" : "OFF"}
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default NotificationPreferences;