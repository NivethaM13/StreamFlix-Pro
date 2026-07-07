import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getSubscriptionPlans } from "../../services/subscriptionPlanService";
import { subscribePlan } from "../../services/subscriptionPaymentService";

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
      toast.error("Failed to load plans");
    }
  };

  const handleSubscribe = async (plan) => {
    try {
      await subscribePlan({
        plan_id: plan.id,
        amount: plan.price,
        payment_method: "Demo Payment",
        auto_renew: true,
      });

      toast.success("Subscription Activated Successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Subscription Failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold text-center mb-12">
        Choose Your Plan
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-zinc-900 rounded-2xl p-6 shadow-lg"
          >
            <h2 className="text-3xl font-bold text-red-500">
              {plan.plan_name}
            </h2>

            <p className="mt-4 text-gray-300">
              {plan.description}
            </p>

            <h3 className="text-5xl font-bold mt-6">
              ₹{plan.price}
            </h3>

            <ul className="mt-6 space-y-2">
              <li>📅 {plan.duration_days} Days</li>
              <li>👤 {plan.max_profiles} Profiles</li>
              <li>📺 {plan.screens} Screens</li>
              <li>🎞 {plan.video_quality}</li>
            </ul>

            <button
              onClick={() => handleSubscribe(plan)}
              className="w-full mt-8 bg-red-600 hover:bg-red-700 py-3 rounded-lg"
            >
              Subscribe
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default SubscriptionPlans;