import { Link } from "react-router-dom";

function ManagerDashboard() {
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
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-7xl mx-auto">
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