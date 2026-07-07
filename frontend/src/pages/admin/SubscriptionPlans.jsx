import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getSubscriptionPlans,
  deleteSubscriptionPlan,
} from "../../services/subscriptionPlanService";

function SubscriptionPlans() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      const data = await getSubscriptionPlans();
      setPlans(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load subscription plans");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this subscription plan?")) return;

    try {
      await deleteSubscriptionPlan(id);
      toast.success("Plan deleted successfully");
      loadPlans();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Subscription Plans
        </h1>

        <Link
          to="/admin/subscription-plans/add"
          className="bg-red-600 px-5 py-3 rounded-lg hover:bg-red-700"
        >
          + Add Plan
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-zinc-900 rounded-2xl p-6 shadow-lg"
          >
            <h2 className="text-3xl font-bold text-red-500">
              {plan.plan_name}
            </h2>

            <p className="text-gray-300 mt-4">
              {plan.description}
            </p>

            <h3 className="text-4xl font-bold mt-6">
              ₹{plan.price}
            </h3>

            <ul className="mt-6 space-y-2">
              <li>📅 {plan.duration_days} Days</li>
              <li>👤 {plan.max_profiles} Profiles</li>
              <li>📺 {plan.screens} Screens</li>
              <li>🎞 {plan.video_quality}</li>
              <li>
                Ads: {plan.ads_enabled ? "Yes" : "No"}
              </li>
            </ul>

            <div className="flex gap-3 mt-8">

              <Link
                to={`/admin/subscription-plans/edit/${plan.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(plan.id)}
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

export default SubscriptionPlans;