import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaArrowLeft, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function AdminNavbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-zinc-900 text-white px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-red-500">
        StreamFlix Pro
      </h1>

      <div className="flex gap-4 items-center">
        <Link
          to="/admin"
          className="bg-blue-600 px-4 py-2 rounded"
        >
          <FaHome className="inline mr-2" />
          Home
        </Link>


        <Link
  to="/admin/content-scheduler"
  className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
>
  📅 Content Scheduler
</Link>

<Link
  to="/admin/trailers"
  className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
>
  🎬 Trailer Management
</Link>

<Link
  to="/admin/advertisements"
  className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded"
>
  📢 Advertisements
</Link>


<Link
  to="/admin/audio-subtitles"
  className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded"
>
  🌍 Audio & Subtitles
</Link>


<Link
  to="/admin/live-streaming-analytics"
  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
>
  📺 Live Analytics
</Link>


        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 px-4 py-2 rounded"
        >
          <FaArrowLeft className="inline mr-2" />
          Back
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-4 py-2 rounded"
        >
          <FaSignOutAlt className="inline mr-2" />
          Logout
        </button>

      </div>

    </nav>
  );
}

export default AdminNavbar;