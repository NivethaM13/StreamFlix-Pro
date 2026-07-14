import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaBell } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import LanguageSelector from "../LanguageSelector";

import { useEffect, useState } from "react";

import { getUnreadCount } from "../../services/notificationService";

function DashboardNavbar() {
  const { user, logout } = useAuth();

  console.log("User:", user);
  const { t } = useLanguage();

  const navigate = useNavigate();

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user?.id) {
      loadUnreadCount();
    }
  }, [user]);

  const loadUnreadCount = async () => {
    try {
      const data = await getUnreadCount(user.id);
      setUnreadCount(data.unread_count);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-black border-b border-zinc-800 px-8 py-5 flex justify-between items-center">

      <Link
        to="/user"
        className="text-4xl font-bold text-red-600"
      >
        StreamFlix Pro
      </Link>

    <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-hide">

        <Link
          to="/user"
          className="text-white hover:text-red-500"
        >
          {t.home}
        </Link>

        <Link
          to="/watchlist"
          className="text-white hover:text-red-500"
        >
          ❤️ {t.watchlist}
        </Link>

        <Link
          to="/profile"
          className="text-white hover:text-red-500"
        >
          {t.profile}
        </Link>
<Link
  to="/subscription-dashboard"
  className="text-white hover:text-red-500"
>
  Subscription
</Link>

<Link
  to="/devices"
  className="text-white hover:text-red-500"
>
  Devices
</Link>

<Link
  to="/continue-watching"
  className="text-white hover:text-red-500"
>
  Continue Watching
</Link>



<Link
  to="/my-collections"
  className="text-white hover:text-red-500"
>
  My Collections
</Link>

<Link
  to="/smart-search"
  className="text-white hover:text-red-500"
>
  Smart Search
</Link>


<Link
  to="/watch-party"
  className="text-white hover:text-red-500"
>
  Watch Party
</Link>


<Link
  to="/achievements"
  className="text-white hover:text-yellow-400"
>
  🏆 Achievements
</Link>


<Link
  to="/notification-preferences"
  className="text-white hover:text-red-500"
>
  Notification Settings
</Link>


<Link
  to="/social-sharing"
  className="text-white hover:text-red-500"
>
  Share
</Link>




<Link
  to="/premium-content"
  className="text-white hover:text-yellow-400"
>
  Premium
</Link>

<Link
  to="/personalized-home"
  className="text-white hover:text-red-500"
>
  AI Home
</Link>
        <Link
          to="/notifications"
          className="relative text-white hover:text-red-500"
        >
          <FaBell size={24} />

          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">
              {unreadCount}
            </span>
          )}
        </Link>

        {/* Language Selector */}
        <LanguageSelector />

        <div className="flex items-center gap-2 text-white">
          <FaUserCircle size={28} />
          <span>{user?.full_name}</span>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          {t.logout}
        </button>

      </div>
    </nav>
  );
}

export default DashboardNavbar;