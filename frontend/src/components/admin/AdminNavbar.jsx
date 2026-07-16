import { Link, useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function AdminNavbar() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="h-20 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-8">

      {/* Logo */}

      <Link
        to="/admin"
        className="text-3xl font-bold text-red-600"
      >
        StreamFlix Pro
      </Link>

      {/* Search */}

      <div className="relative w-[420px]">

        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-red-500"
        />

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        <button className="relative hover:text-red-500">

          <FaBell size={22} />

          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-600 text-xs flex items-center justify-center">
            3
          </span>

        </button>

        <div className="flex items-center gap-3">

          <FaUserCircle size={30} />

          <div>
            <p className="font-semibold">
              {user?.full_name}
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg flex items-center gap-2"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </header>
  );
}

export default AdminNavbar;