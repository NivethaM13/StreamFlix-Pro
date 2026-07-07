import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAnalytics } from "../../services/analyticsService";

function Analytics() {
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalContents: 0,
    totalPayments: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load analytics");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">
        Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-gray-400">Total Users</h2>
          <p className="text-4xl font-bold text-red-500 mt-3">
            {analytics.totalUsers}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-gray-400">Total Content</h2>
          <p className="text-4xl font-bold text-red-500 mt-3">
            {analytics.totalContents}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-gray-400">Total Payments</h2>
          <p className="text-4xl font-bold text-red-500 mt-3">
            {analytics.totalPayments}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-gray-400">Total Revenue</h2>
          <p className="text-4xl font-bold text-green-500 mt-3">
            ₹{analytics.totalRevenue}
          </p>
        </div>

      </div>
    </div>
  );
}

export default Analytics;