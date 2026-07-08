import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

import { getDashboardStatistics } from "../../services/dashboardService";

function DashboardStatistics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await getDashboardStatistics();
      setStats(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load dashboard statistics");
    }
  };

  if (!stats) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const cards = [
    {
      title: "Users",
      value: stats.total_users,
      color: "text-blue-400",
      icon: "👥",
    },
    {
      title: "Contents",
      value: stats.total_contents,
      color: "text-red-400",
      icon: "🎬",
    },
    {
      title: "Plans",
      value: stats.total_subscription_plans,
      color: "text-green-400",
      icon: "💳",
    },
    {
      title: "Revenue",
      value: `₹${stats.total_revenue}`,
      color: "text-yellow-400",
      icon: "💰",
    },
    {
      title: "Live Streams",
      value: stats.total_live_streams,
      color: "text-pink-400",
      icon: "📺",
    },
    {
      title: "Languages",
      value: stats.total_languages,
      color: "text-purple-400",
      icon: "🌐",
    },
    {
      title: "Notifications",
      value: stats.total_notifications,
      color: "text-orange-400",
      icon: "🔔",
    },
    {
      title: "Payments",
      value: stats.total_payments,
      color: "text-emerald-400",
      icon: "💵",
    },
  ];

  const pieData = [
    {
      name: "Users",
      value: stats.total_users,
    },
    {
      name: "Contents",
      value: stats.total_contents,
    },
    {
      name: "Payments",
      value: stats.total_payments,
    },
    {
      name: "Languages",
      value: stats.total_languages,
    },
  ];

  const barData = [
    {
      name: "Users",
      value: stats.total_users,
    },
    {
      name: "Contents",
      value: stats.total_contents,
    },
    {
      name: "Plans",
      value: stats.total_subscription_plans,
    },
    {
      name: "Payments",
      value: stats.total_payments,
    },
    {
      name: "Streams",
      value: stats.total_live_streams,
    },
  ];

  const colors = [
    "#3b82f6",
    "#ef4444",
    "#22c55e",
    "#facc15",
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Dashboard Statistics
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-zinc-900 rounded-xl p-6 shadow-lg hover:scale-105 transition"
          >
            <div className="text-5xl mb-4">
              {card.icon}
            </div>

            <h2 className="text-gray-400">
              {card.title}
            </h2>

            <p className={`text-4xl font-bold mt-4 ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8">

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">
            Platform Distribution
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={120}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Pie>

              <Tooltip />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">
            Platform Overview
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barData}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="value"
                fill="#ef4444"
              />

            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default DashboardStatistics;