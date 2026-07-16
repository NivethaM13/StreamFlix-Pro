import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
  getModerationRecords,
  approveContent,
  rejectContent,
  hideContent,
  unhideContent,
  flagContent,
  deleteModeration,
} from "../../services/contentModerationService";

function ContentModeration() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const data = await getModerationRecords();
      setRecords(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load moderation records");
    }
  };

  const filteredRecords = useMemo(() => {
    return records.filter((item) =>
      String(item.content_id)
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [records, search]);

  const pending = records.filter(
    (r) => r.moderation_status === "Pending"
  ).length;

  const approved = records.filter(
    (r) => r.moderation_status === "Approved"
  ).length;

  const rejected = records.filter(
    (r) => r.moderation_status === "Rejected"
  ).length;

  const hidden = records.filter((r) => r.is_hidden).length;

  const handleAction = async (callback, id, message) => {
    try {
      await callback(id);
      toast.success(message);
      loadRecords();
    } catch {
      toast.error("Operation failed");
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-600";
      case "Rejected":
        return "bg-red-600";
      default:
        return "bg-yellow-500 text-black";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        🛡 Content Moderation Dashboard
      </h1>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <div className="bg-zinc-900 rounded-xl p-6 shadow">
          <p className="text-gray-400">Pending</p>
          <h2 className="text-3xl font-bold text-yellow-400">
            {pending}
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow">
          <p className="text-gray-400">Approved</p>
          <h2 className="text-3xl font-bold text-green-500">
            {approved}
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow">
          <p className="text-gray-400">Rejected</p>
          <h2 className="text-3xl font-bold text-red-500">
            {rejected}
          </h2>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 shadow">
          <p className="text-gray-400">Hidden</p>
          <h2 className="text-3xl font-bold text-blue-400">
            {hidden}
          </h2>
        </div>

      </div>

      {/* Search */}

      <div className="mb-6">

        <input
          type="text"
          placeholder="Search by Content ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-3 outline-none focus:border-red-500"
        />

      </div>

      {/* Table */}

      <div className="overflow-x-auto rounded-xl border border-zinc-800">

        <table className="w-full">

          <thead className="bg-zinc-900">

            <tr>

              <th className="p-4 text-left">Content ID</th>
              <th>Status</th>
              <th>Reports</th>
              <th>Hidden</th>
              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredRecords.map((item) => (

              <tr
                key={item.id}
                className="border-b border-zinc-800 hover:bg-zinc-900"
              >

                <td className="p-4">
                  #{item.content_id}
                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${statusColor(
                      item.moderation_status
                    )}`}
                  >
                    {item.moderation_status}
                  </span>

                </td>

                <td>{item.report_count}</td>

                <td>
                  {item.is_hidden ? "Yes" : "No"}
                </td>

                <td>

                  <div className="flex flex-wrap gap-2">

                    <button
                      onClick={() =>
                        handleAction(
                          approveContent,
                          item.id,
                          "Approved"
                        )
                      }
                      className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        handleAction(
                          rejectContent,
                          item.id,
                          "Rejected"
                        )
                      }
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                    >
                      Reject
                    </button>

                    {item.is_hidden ? (
                      <button
                        onClick={() =>
                          handleAction(
                            unhideContent,
                            item.id,
                            "Content Visible"
                          )
                        }
                        className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
                      >
                        Unhide
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          handleAction(
                            hideContent,
                            item.id,
                            "Content Hidden"
                          )
                        }
                        className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded"
                      >
                        Hide
                      </button>
                    )}

                    <button
                      onClick={() =>
                        handleAction(
                          flagContent,
                          item.id,
                          "Content Flagged"
                        )
                      }
                      className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded"
                    >
                      Flag
                    </button>

                    <button
                      onClick={() =>
                        handleAction(
                          deleteModeration,
                          item.id,
                          "Deleted"
                        )
                      }
                      className="bg-gray-700 hover:bg-gray-800 px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {filteredRecords.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-400"
                >
                  No moderation records found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ContentModeration;