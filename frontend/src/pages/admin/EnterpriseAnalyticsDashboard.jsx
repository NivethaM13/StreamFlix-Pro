import { useEffect, useState } from "react";
import {
  getEnterpriseAnalytics,
} from "../../services/enterpriseAnalyticsService";

function EnterpriseAnalyticsDashboard() {

  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getEnterpriseAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error(error);
    }
  };

  const latest =
    analytics.length > 0
      ? analytics[analytics.length - 1]
      : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        📊 Enterprise Analytics Dashboard
      </h1>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-gray-400">
            Daily Users
          </p>

          <h2 className="text-3xl font-bold text-red-500">
            {latest?.daily_active_users ?? 0}
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-gray-400">
            Monthly Users
          </p>

          <h2 className="text-3xl font-bold text-green-500">
            {latest?.monthly_active_users ?? 0}
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-gray-400">
            Revenue
          </p>

          <h2 className="text-3xl font-bold text-yellow-500">
            ₹{latest?.total_revenue ?? 0}
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-gray-400">
            Watch Time
          </p>

          <h2 className="text-3xl font-bold text-blue-500">
            {latest?.watch_time_hours ?? 0} hrs
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <p className="text-gray-400">
            Business Growth
          </p>

          <h2 className="text-3xl font-bold text-purple-500">
            {latest?.business_growth ?? 0}%
          </h2>
        </div>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-xl font-bold mb-5">
            Platform Statistics
          </h2>

          <div className="space-y-3">

            <p>
              📱 Device Usage :
              <span className="float-right">
                {latest?.device_usage ?? 0}
              </span>
            </p>

            <p>
              🌍 Region Users :
              <span className="float-right">
                {latest?.region_users ?? 0}
              </span>
            </p>

            <p>
              🎬 Top Movies :
              <span className="float-right">
                {latest?.top_movies ?? 0}
              </span>
            </p>

            <p>
              🎭 Top Categories :
              <span className="float-right">
                {latest?.top_categories ?? 0}
              </span>
            </p>

            <p>
              📺 Streaming Performance :
              <span className="float-right">
                {latest?.streaming_performance ?? 0}%
              </span>
            </p>

          </div>

        </div>

        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-xl font-bold mb-5">
            Platform Health
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>API Status</span>
              <span className="text-green-500">
                Healthy
              </span>
            </div>

            <div className="flex justify-between">
              <span>Database</span>
              <span className="text-green-500">
                Connected
              </span>
            </div>

            <div className="flex justify-between">
              <span>Streaming</span>
              <span className="text-green-500">
                Running
              </span>
            </div>

            <div className="flex justify-between">
              <span>Recommendation Engine</span>
              <span className="text-green-500">
                Active
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EnterpriseAnalyticsDashboard;