import { Link } from "react-router-dom";
import { FaFileExport } from "react-icons/fa";
import { FaTicketAlt } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaVideo } from "react-icons/fa";
import { FaRobot } from "react-icons/fa";
import {
  FaUsers,
  FaFilm,
  FaTags,
  FaCreditCard,
  FaChartBar,
  FaMoneyBillWave,
  FaThLarge,
  FaLayerGroup,
  FaPlayCircle,
  FaBroadcastTower,
  FaLock,
  FaLanguage,
} from "react-icons/fa";

function AdminDashboard() {
  const cards = [
    {
      title: "Manage Users",
      icon: <FaUsers size={40} />,
      link: "/admin/users",
    },

    {
      title: "Content Management",
      icon: <FaFilm size={40} />,
      link: "/admin/contents",
    },

    {
      title: "Live TV & Events",
      icon: <FaBroadcastTower size={40} />,
      link: "/admin/live-streams",
    },

    {
      title: "Parental Controls",
      icon: <FaLock size={40} />,
      link: "/admin/parental-controls",
    },

    {
      title: "Season Management",
      icon: <FaLayerGroup size={40} />,
      link: "/admin/seasons",
    },

    {
      title: "Episode Management",
      icon: <FaPlayCircle size={40} />,
      link: "/admin/episodes",
    },

    {
  title: "Language Management",
  icon: <FaLanguage size={40} />,
  link: "/admin/languages",
},

{
  title: "Streaming Analytics",
  icon: <FaVideo size={40} />,
  link: "/admin/streaming-analytics",
},

{
  title: "AI Recommendations",
  icon: <FaRobot size={40} />,
  link: "/admin/ai-recommendations",
},

{
  title: "Content Analytics",
  icon: <FaChartBar size={40} />,
  link: "/admin/content-analytics",
},

{
  title: "Coupons",
  icon: <FaTicketAlt size={40} />,
  link: "/admin/coupons",
},

{
  title: "Audit Logs",
  icon: <FaShieldAlt size={40} />,
  link: "/admin/audit-logs",
},

{
  title: "Dashboard Statistics",
  icon: <FaChartBar size={40} />,
  link: "/admin/dashboard-statistics",
},

{
  title: "Reports & Export",
  icon: <FaFileExport size={40} />,
  link: "/admin/reports",
},

    {
      title: "Genre Management",
      icon: <FaTags size={40} />,
      link: "/admin/genres",
    },

    {
      title: "Category Management",
      icon: <FaThLarge size={40} />,
      link: "/admin/categories",
    },

    {
      title: "Subscription Plans",
      icon: <FaCreditCard size={40} />,
      link: "/admin/subscription-plans",
    },

    {
      title: "Payments",
      icon: <FaMoneyBillWave size={40} />,
      link: "/admin/payments",
    },

    {
      title: "Analytics",
      icon: <FaChartBar size={40} />,
      link: "/admin/analytics",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-12 text-center">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <Link
            key={index}
            to={card.link}
            className="bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 hover:scale-105 transition duration-300 shadow-lg"
          >
            <div className="flex flex-col items-center">
              <div className="text-red-500 mb-6">
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold text-center">
                {card.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;