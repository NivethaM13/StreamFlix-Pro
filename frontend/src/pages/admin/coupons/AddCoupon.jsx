import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createCoupon } from "../../../services/couponService";

function AddCoupon() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    code: "",
    description: "",
    discount_percentage: "",
    expiry_date: "",
    usage_limit: "",
    is_active: true,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createCoupon({
        ...formData,
        discount_percentage: Number(formData.discount_percentage),
        usage_limit: Number(formData.usage_limit),
      });

      toast.success("Coupon Created Successfully");

      navigate("/admin/coupons");
    } catch (error) {
      console.error(error);
      toast.error("Failed to Create Coupon");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-3xl mx-auto bg-zinc-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Add Coupon
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6"
        >

          <div>
            <label className="block mb-2">
              Coupon Code
            </label>

            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Discount Percentage
            </label>

            <input
              type="number"
              name="discount_percentage"
              value={formData.discount_percentage}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Expiry Date
            </label>

            <input
              type="date"
              name="expiry_date"
              value={formData.expiry_date}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Usage Limit
            </label>

            <input
              type="number"
              name="usage_limit"
              value={formData.usage_limit}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
            />

            <label>Active Coupon</label>
          </div>

          <div className="flex gap-4">

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg"
            >
              Save
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/coupons")}
              className="bg-zinc-700 hover:bg-zinc-600 px-8 py-3 rounded-lg"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddCoupon;