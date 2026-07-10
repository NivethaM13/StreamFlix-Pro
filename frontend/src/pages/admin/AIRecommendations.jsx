import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  getRecommendations,
} from "../../services/aiRecommendationService";

function AIRecommendations() {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    try {
      const data = await getRecommendations();
      setRecommendations(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load recommendations");
    }
  };

  const averageScore =
    recommendations.length > 0
      ? (
          recommendations.reduce(
            (sum, item) => sum + item.recommendation_score,
            0
          ) / recommendations.length
        ).toFixed(2)
      : 0;

  const highestScore =
    recommendations.length > 0
      ? Math.max(
          ...recommendations.map(
            (item) => item.recommendation_score
          )
        )
      : 0;

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        AI Recommendations
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2>Total Recommendations</h2>

          <p className="text-4xl font-bold text-red-500 mt-4">
            {recommendations.length}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2>Average Score</h2>

          <p className="text-4xl font-bold text-green-500 mt-4">
            {averageScore}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">
          <h2>Highest Score</h2>

          <p className="text-4xl font-bold text-blue-500 mt-4">
            {highestScore}
          </p>
        </div>

      </div>

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <h2 className="text-2xl font-bold mb-5">
          Recommendation Scores
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={recommendations}>
            <XAxis dataKey="content_id" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="recommendation_score"
              fill="#ef4444"
            />
          </BarChart>
        </ResponsiveContainer>

      </div>

      <div className="bg-zinc-900 rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-5">
          Recommendation List
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b border-zinc-700">

              <th className="p-3">User</th>

              <th>Content</th>

              <th>Score</th>

              <th>Date</th>

            </tr>

          </thead>

          <tbody>

            {recommendations.map((item) => (

              <tr
                key={item.id}
                className="border-b border-zinc-800 text-center"
              >

                <td className="p-3">
                  {item.user_id}
                </td>

                <td>
                  {item.content_id}
                </td>

                <td className="text-yellow-400 font-bold">
                  {item.recommendation_score}
                </td>

                <td>
                  {new Date(item.created_at).toLocaleString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AIRecommendations;