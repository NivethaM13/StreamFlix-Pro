import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getCoupons,
  deleteCoupon,
} from "../../../services/couponService";

function CouponList() {
  const [coupons, setCoupons] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    try {
      const data = await getCoupons();
      setCoupons(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load coupons");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this coupon?")) return;

    try {
      await deleteCoupon(id);
      toast.success("Coupon deleted");
      loadCoupons();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const filteredCoupons = coupons.filter(
    (coupon) =>
      coupon.code.toLowerCase().includes(search.toLowerCase()) ||
      coupon.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Coupon Management
        </h1>

        <Link
          to="/admin/coupons/add"
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          + Add Coupon
        </Link>

      </div>

      {/* Search */}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search Coupon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 p-3 rounded-lg bg-zinc-800 border border-zinc-700"
        />
      </div>

      <div className="overflow-x-auto">

        <table className="w-full border border-zinc-700">

          <thead className="bg-zinc-800">

            <tr>

              <th className="p-3">Code</th>

              <th>Description</th>

              <th>Discount</th>

              <th>Expiry</th>

              <th>Status</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredCoupons.map((coupon) => (

              <tr
                key={coupon.id}
                className="border-t border-zinc-700 text-center hover:bg-zinc-800"
              >

                <td className="p-3 font-semibold text-red-400">
                  {coupon.code}
                </td>

                <td>
                  {coupon.description}
                </td>

                <td>
                  {coupon.discount_percentage}%
                </td>

                <td
                  className={
                    new Date(coupon.expiry_date) < new Date()
                      ? "text-red-500 font-bold"
                      : "text-green-400"
                  }
                >
                  {coupon.expiry_date}
                </td>

                <td>
                  {coupon.is_active ? (
                    <span className="bg-green-600 px-3 py-1 rounded-full text-sm">
                      Active
                    </span>
                  ) : (
                    <span className="bg-red-600 px-3 py-1 rounded-full text-sm">
                      Inactive
                    </span>
                  )}
                </td>

                <td className="space-x-4">

                  <Link
                    to={`/admin/coupons/edit/${coupon.id}`}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(coupon.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

            {filteredCoupons.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-8 text-zinc-400"
                >
                  No coupons found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default CouponList;