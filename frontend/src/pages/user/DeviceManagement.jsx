import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getUserDevices,
  removeDevice,
  updateDevice,
} from "../../services/deviceService";

function DeviceManagement() {
  // Replace with logged-in user later
  const userId = 1;

  const [devices, setDevices] = useState([]);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const data = await getUserDevices(userId);
      setDevices(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load devices");
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm("Remove this device?")) return;

    try {
      await removeDevice(id);
      toast.success("Device removed");
      loadDevices();
    } catch (error) {
      toast.error("Failed to remove device");
    }
  };

  const handleTrusted = async (device) => {
    try {
      await updateDevice(device.id, {
        trusted: !device.trusted,
      });

      toast.success("Device updated");
      loadDevices();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Device Management
      </h1>

      <div className="mb-6">
        <p className="text-lg">
          Active Devices:{" "}
          <span className="text-red-500 font-bold">
            {devices.filter((d) => d.active).length}/5
          </span>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {devices.map((device) => (

          <div
            key={device.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold">
              {device.device_name}
            </h2>

            <p className="mt-3">
              Device Type: {device.device_type}
            </p>

            <p>
              OS: {device.operating_system}
            </p>

            <p>
              Browser: {device.browser}
            </p>

            <p>
              IP: {device.ip_address}
            </p>

            <p>
              Last Login:
              {" "}
              {new Date(device.last_login).toLocaleString()}
            </p>

            <div className="mt-4">

              {device.trusted ? (
                <span className="bg-green-600 px-3 py-1 rounded-full">
                  Trusted Device
                </span>
              ) : (
                <span className="bg-yellow-600 px-3 py-1 rounded-full">
                  Untrusted
                </span>
              )}

            </div>

            <div className="flex gap-4 mt-6">

              <button
                onClick={() => handleTrusted(device)}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Toggle Trusted
              </button>

              <button
                onClick={() => handleRemove(device.id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default DeviceManagement;