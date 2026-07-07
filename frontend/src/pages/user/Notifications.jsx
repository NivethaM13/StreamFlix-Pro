import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getNotifications,
  markAsRead,
} from "../../services/notificationService";
import { useAuth } from "../../context/AuthContext";

function Notifications() {
  const { user } = useAuth();

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (user?.id) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications(user.id);
      setNotifications(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load notifications");
    }
  };

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
      toast.success("Notification marked as read");
      loadNotifications();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update notification");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        🔔 Notifications
      </h1>

      {notifications.length === 0 ? (
        <p className="text-gray-400">
          No notifications available.
        </p>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-5 rounded-xl ${
                notification.is_read
                  ? "bg-zinc-900"
                  : "bg-red-900"
              }`}
            >
              <h2 className="text-xl font-bold">
                {notification.title}
              </h2>

              <p className="text-gray-300 mt-2">
                {notification.message}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Type: {notification.notification_type}
              </p>

              {!notification.is_read && (
                <button
                  onClick={() => handleRead(notification.id)}
                  className="mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                  Mark as Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;