import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getActiveSubscription,
  getSubscriptionHistory,
  cancelSubscription,
  updateAutoRenew,
} from "../../services/subscriptionDashboardService";

function SubscriptionDashboard() {
  // Replace with logged-in user later
  const userId = 1;

  const [active, setActive] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const activeData = await getActiveSubscription(userId);
      const historyData = await getSubscriptionHistory(userId);

      setActive(activeData);
      setHistory(historyData);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load subscription");
    }
  };

  const handleCancel = async () => {
    if (!window.confirm("Cancel subscription?")) return;

    try {
      await cancelSubscription(active.id);
      toast.success("Subscription Cancelled");
      loadData();
    } catch (error) {
      toast.error("Cancellation Failed");
    }
  };

  const handleAutoRenew = async () => {
    try {
      await updateAutoRenew(
        active.id,
        !active.auto_renew
      );

      toast.success("Updated Successfully");
      loadData();
    } catch (error) {
      toast.error("Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        My Subscription
      </h1>

      {active && (
        <div className="bg-zinc-900 rounded-xl p-8 mb-10">

          <h2 className="text-3xl font-bold mb-6">
            Active Subscription
          </h2>

          <div className="space-y-3">

            <p>
              <strong>Payment ID:</strong> {active.id}
            </p>

            <p>
              <strong>Amount:</strong> ₹{active.amount}
            </p>

            <p>
              <strong>Status:</strong> {active.payment_status}
            </p>

            <p>
              <strong>Start:</strong> {active.start_date}
            </p>

            <p>
              <strong>End:</strong> {active.end_date}
            </p>

            <p>
              <strong>Auto Renewal:</strong>{" "}
              {active.auto_renew ? "Enabled" : "Disabled"}
            </p>

          </div>

          <div className="flex gap-4 mt-8">

            <button
              onClick={handleCancel}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
            >
              Cancel Subscription
            </button>

            <button
              onClick={handleAutoRenew}
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg"
            >
              Toggle Auto Renewal
            </button>

          </div>

        </div>
      )}

      <div className="bg-zinc-900 rounded-xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          Subscription History
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b border-zinc-700">

              <th className="py-3">Payment</th>

              <th>Amount</th>

              <th>Status</th>

              <th>Start</th>

              <th>End</th>

            </tr>

          </thead>

          <tbody>

            {history.map((item) => (

              <tr
                key={item.id}
                className="border-b border-zinc-800 text-center"
              >

                <td className="py-3">
                  #{item.id}
                </td>

                <td>
                  ₹{item.amount}
                </td>

                <td>
                  {item.payment_status}
                </td>

                <td>
                  {item.start_date}
                </td>

                <td>
                  {item.end_date}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default SubscriptionDashboard;