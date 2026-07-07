import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getMyPayments } from "../../services/subscriptionPaymentService";

function PaymentHistory() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const data = await getMyPayments();
      setPayments(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load payment history");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">
        Payment History
      </h1>

      <div className="space-y-6">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="bg-zinc-900 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold">
              ₹{payment.amount}
            </h2>

            <p>Status: {payment.payment_status}</p>
            <p>Method: {payment.payment_method}</p>
            <p>Transaction: {payment.transaction_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PaymentHistory;