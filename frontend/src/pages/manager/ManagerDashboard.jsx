import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaArrowLeft, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function ManagerDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const cards = [
    {
      title: "Add Content",
      icon: "🎬",
      path: "/manager/contents/add",
    },
    {
      title: "Manage Contents",
      icon: "🎞️",
      path: "/manager/contents",
    },
    {
      title: "Live TV & Events",
      icon: "📡",
      path: "/manager/live-streams",
    },
    {
      title: "Categories",
      icon: "📂",
      path: "/manager/categories",
    },
    {
      title: "Genres",
      icon: "🎭",
      path: "/manager/genres",
    },
    {
      title: "Seasons",
      icon: "📺",
      path: "/manager/seasons",
    },
    {
      title: "Episodes",
      icon: "🎥",
      path: "/manager/episodes",
    },
    {
      title: "Reviews",
      icon: "⭐",
      path: "/manager/reviews",
    },
    {
      title: "Notifications",
      icon: "🔔",
      path: "/notifications",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Navbar */}

      <nav className="bg-zinc-900 px-8 py-4 flex justify-between items-center border-b border-zinc-800">

        <h1 className="text-2xl font-bold text-red-500">
          StreamFlix Pro
        </h1>

        <div className="flex gap-4">

          <Link
            to="/manager"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            <FaHome className="inline mr-2" />
            Home
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg"
          >
            <FaArrowLeft className="inline mr-2" />
            Back
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            <FaSignOutAlt className="inline mr-2" />
            Logout
          </button>

        </div>

      </nav>

      <div className="p-10 max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-3">
          Content Manager Dashboard
        </h1>

        <p className="text-zinc-400 mb-10">
          Manage movies, TV shows, categories, genres, seasons, episodes and live streaming events.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {cards.map((card) => (
            <Link
              key={card.title}
              to={card.path}
              className="bg-zinc-900 hover:bg-zinc-800 rounded-2xl p-8 shadow-lg transition duration-300 hover:scale-105 border border-zinc-800"
            >
              <div className="text-5xl mb-5">
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold">
                {card.title}
              </h2>

            </Link>
          ))}

        </div>

      </div>

    </div>
  );
}

export default ManagerDashboard;