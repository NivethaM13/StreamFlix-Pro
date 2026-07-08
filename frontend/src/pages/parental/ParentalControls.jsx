import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getParentalControls,
  deleteParentalControl,
} from "../../services/parentalControlService";

function ParentalControls() {
  const [controls, setControls] = useState([]);

  useEffect(() => {
    loadControls();
  }, []);

  const loadControls = async () => {
    try {
      const data = await getParentalControls();
      setControls(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load parental controls");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this parental control?")) return;

    try {
      await deleteParentalControl(id);
      toast.success("Deleted successfully");
      loadControls();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Parental Controls
        </h1>

        <Link
          to="/admin/parental-controls/add"
          className="bg-red-600 px-5 py-3 rounded-lg"
        >
          + Add Control
        </Link>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {controls.map((control) => (

          <div
            key={control.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold">
              Profile #{control.profile_id}
            </h2>

            <div className="mt-4 space-y-2">

              <p>
                <strong>PIN:</strong> ••••
              </p>

              <p>
                <strong>Age Rating:</strong>{" "}
                {control.max_age_rating}
              </p>

              <p>
                <strong>Screen Time:</strong>{" "}
                {control.screen_time_limit} mins
              </p>

              <p>
                <strong>Live TV:</strong>{" "}
                {control.allow_live_tv ? "Allowed" : "Blocked"}
              </p>

              <p>
                <strong>Downloads:</strong>{" "}
                {control.allow_downloads ? "Allowed" : "Blocked"}
              </p>

              <p>
                <strong>Locked:</strong>{" "}
                {control.profile_locked ? "Yes" : "No"}
              </p>

            </div>

            <div className="flex gap-3 mt-6">

              <Link
                to={`/admin/parental-controls/edit/${control.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(control.id)}
                className="flex-1 bg-red-600 py-2 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ParentalControls;