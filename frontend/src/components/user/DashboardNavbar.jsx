import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaBell } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import LanguageSelector from "../LanguageSelector";

import { useEffect, useState } from "react";

import { getUnreadCount } from "../../services/notificationService";

function DashboardNavbar() {
  const { user, logout } = useAuth();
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

      <div className="flex items-center gap-6">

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