import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getReports,
  exportPDF,
  exportCSV,
} from "../../services/reportService";

function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const data = await getReports();
      setReport(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load reports");
    }
  };

  if (!report) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const cards = [
    {
      title: "Subscriptions",
      value: report.total_subscriptions,
      icon: "💳",
      color: "text-green-400",
    },
    {
      title: "Revenue",
      value: `₹${report.total_revenue}`,
      icon: "💰",
      color: "text-yellow-400",
    },
    {
      title: "Watch Records",
      value: report.total_watch_records,
      icon: "👀",
      color: "text-blue-400",
    },
    {
      title: "Watch Time",
      value: report.total_watch_time,
      icon: "⏱",
      color: "text-red-400",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Reports & Export
      </h1>

      {/* Report Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-zinc-900 rounded-xl p-6 shadow-lg hover:scale-105 transition duration-300"
          >
            <div className="text-5xl mb-4">
              {card.icon}
            </div>

            <h2 className="text-gray-400 text-lg">
              {card.title}
            </h2>

            <p className={`text-4xl font-bold mt-4 ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}

      </div>

      {/* Export Buttons */}

      <div className="flex flex-wrap gap-6 mt-10">

        <button
          onClick={exportPDF}
          className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition duration-300"
        >
          📄 Export PDF
        </button>

        <button
          onClick={exportCSV}
          className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold transition duration-300"
        >
          📊 Export CSV
        </button>

      </div>

      {/* Report Details */}

      <div className="mt-12 bg-zinc-900 rounded-xl p-8 shadow-lg">

        <h2 className="text-3xl font-bold mb-6">
          Report Summary
        </h2>

        <table className="w-full text-left border-collapse">

          <thead>

            <tr className="border-b border-zinc-700">

              <th className="py-3">Report</th>

              <th className="py-3">Value</th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b border-zinc-800">
              <td className="py-3">Total Subscriptions</td>
              <td>{report.total_subscriptions}</td>
            </tr>

            <tr className="border-b border-zinc-800">
              <td className="py-3">Total Revenue</td>
              <td>₹{report.total_revenue}</td>
            </tr>

            <tr className="border-b border-zinc-800">
              <td className="py-3">Watch Records</td>
              <td>{report.total_watch_records}</td>
            </tr>

            <tr>
              <td className="py-3">Watch Time</td>
              <td>{report.total_watch_time}</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Reports;