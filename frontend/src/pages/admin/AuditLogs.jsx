import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getAuditLogs } from "../../services/auditLogService";

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const data = await getAuditLogs();
      setLogs(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load audit logs");
    }
  };

  const filteredLogs = logs.filter(
    (log) =>
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.module.toLowerCase().includes(search.toLowerCase()) ||
      log.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-5xl font-bold">
          Audit Logs & Security
        </h1>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />
      </div>

      <div className="overflow-x-auto">

        <table className="w-full border border-zinc-700">

          <thead className="bg-zinc-800">

            <tr>
              <th className="p-3">User</th>
              <th>Action</th>
              <th>Module</th>
              <th>IP Address</th>
              <th>Status</th>
              <th>Date</th>
            </tr>

          </thead>

          <tbody>

            {filteredLogs.map((log) => (

              <tr
                key={log.id}
                className="border-t border-zinc-700 text-center hover:bg-zinc-800"
              >

                <td className="p-3">
                  {log.user_id}
                </td>

                <td>{log.action}</td>

                <td>{log.module}</td>

                <td>{log.ip_address}</td>

                <td>
                  {log.status === "Success" ? (
                    <span className="bg-green-600 px-3 py-1 rounded-full">
                      Success
                    </span>
                  ) : (
                    <span className="bg-red-600 px-3 py-1 rounded-full">
                      Failed
                    </span>
                  )}
                </td>

                <td>
                  {new Date(log.created_at).toLocaleString()}
                </td>

              </tr>

            ))}

            {filteredLogs.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="py-8 text-zinc-400"
                >
                  No audit logs found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AuditLogs;