import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getPayments } from "../../services/paymentService";

function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const data = await getPayments();
      setPayments(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load payments");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        Payment Management
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-zinc-900 rounded-xl">
          <thead className="bg-red-600">
            <tr>
              <th className="p-4">Payment ID</th>
              <th className="p-4">User ID</th>
              <th className="p-4">Plan ID</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment.id}
                className="border-b border-zinc-800 text-center"
              >
                <td className="p-4">{payment.id}</td>
                <td className="p-4">{payment.user_id}</td>
                <td className="p-4">{payment.plan_id}</td>
                <td className="p-4">₹{payment.amount}</td>
                <td className="p-4">{payment.payment_status}</td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="py-8 text-center text-gray-400"
                >
                  No payments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payments;