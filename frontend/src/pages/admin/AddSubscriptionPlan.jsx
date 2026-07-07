import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createSubscriptionPlan } from "../../services/subscriptionPlanService";

function AddSubscriptionPlan() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    plan_name: "",
    description: "",
    price: "",
    duration_days: "",
    max_profiles: "",
    screens: "",
    video_quality: "HD",
    ads_enabled: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createSubscriptionPlan({
        ...formData,
        price: Number(formData.price),
        duration_days: Number(formData.duration_days),
        max_profiles: Number(formData.max_profiles),
        screens: Number(formData.screens),
      });

      toast.success("Subscription Plan Created");
      navigate("/admin/subscription-plans");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create plan");
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[650px]"
      >
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Add Subscription Plan
        </h1>

        <input
          name="plan_name"
          placeholder="Plan Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          rows="3"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="number"
          name="duration_days"
          placeholder="Duration (Days)"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="number"
          name="max_profiles"
          placeholder="Maximum Profiles"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="number"
          name="screens"
          placeholder="Screens"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          required
        />

        <select
          name="video_quality"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        >
          <option>SD</option>
          <option>HD</option>
          <option>Full HD</option>
          <option>4K</option>
        </select>

        <label className="flex items-center text-white mb-6">
          <input
            type="checkbox"
            name="ads_enabled"
            onChange={handleChange}
            className="mr-3"
          />
          Ads Enabled
        </label>

        <button className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg text-white font-semibold">
          Create Plan
        </button>
      </form>
    </div>
  );
}

export default AddSubscriptionPlan;