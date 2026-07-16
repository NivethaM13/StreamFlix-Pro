import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getRevenueAnalytics,
  createRevenueAnalytics,
  deleteRevenueAnalytics,
} from "../../services/revenueAnalyticsService";

function RevenueAnalytics() {

  const [records, setRecords] = useState([]);

  const [form, setForm] = useState({
    month: "",
    total_revenue: "",
    subscription_growth: "",
    active_subscribers: "",
    churn_rate: "",
    plan_name: "",
    plan_revenue: "",
  });

  useEffect(() => {
    loadRevenue();
  }, []);

  const loadRevenue = async () => {
    try {
      const data = await getRevenueAnalytics();
      setRecords(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load revenue analytics");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreate = async () => {
    try {
      await createRevenueAnalytics({
        month: form.month,
        total_revenue: Number(form.total_revenue),
        subscription_growth: Number(form.subscription_growth),
        active_subscribers: Number(form.active_subscribers),
        churn_rate: Number(form.churn_rate),
        plan_name: form.plan_name,
        plan_revenue: Number(form.plan_revenue),
      });

      toast.success("Revenue Analytics Added");

      setForm({
        month: "",
        total_revenue: "",
        subscription_growth: "",
        active_subscribers: "",
        churn_rate: "",
        plan_name: "",
        plan_revenue: "",
      });

      loadRevenue();

    } catch (error) {
      console.error(error);
      toast.error("Failed to save");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    try {
      await deleteRevenueAnalytics(id);
      toast.success("Deleted");
      loadRevenue();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        💰 Revenue & Subscription Analytics
      </h1>

      <div className="grid grid-cols-2 gap-4 bg-zinc-900 p-6 rounded-xl mb-10">

        <input
          name="month"
          placeholder="Month"
          value={form.month}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="plan_name"
          placeholder="Plan Name"
          value={form.plan_name}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="total_revenue"
          placeholder="Total Revenue"
          value={form.total_revenue}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="plan_revenue"
          placeholder="Plan Revenue"
          value={form.plan_revenue}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="subscription_growth"
          placeholder="Subscription Growth (%)"
          value={form.subscription_growth}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="active_subscribers"
          placeholder="Active Subscribers"
          value={form.active_subscribers}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <input
          name="churn_rate"
          placeholder="Churn Rate (%)"
          value={form.churn_rate}
          onChange={handleChange}
          className="bg-zinc-800 p-3 rounded"
        />

        <button
          onClick={handleCreate}
          className="bg-red-600 rounded p-3"
        >
          Save
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {records.map((item) => (
          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              {item.month}
            </h2>

            <p className="mt-2">
              💰 Revenue: ₹{item.total_revenue}
            </p>

            <p>
              📈 Growth: {item.subscription_growth}%
            </p>

            <p>
              👥 Subscribers: {item.active_subscribers}
            </p>

            <p>
              📉 Churn: {item.churn_rate}%
            </p>

            <p>
              💳 Plan: {item.plan_name}
            </p>

            <p>
              💵 Plan Revenue: ₹{item.plan_revenue}
            </p>

            <button
              onClick={() => handleDelete(item.id)}
              className="mt-5 bg-red-600 px-4 py-2 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RevenueAnalytics;