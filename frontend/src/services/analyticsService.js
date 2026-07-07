import api from "./api";

export const getAnalytics = async () => {
  const [users, contents, payments] = await Promise.all([
    api.get("/auth/users"),
    api.get("/contents/"),
    api.get("/subscription-payments/"),
  ]);

  const paymentList = payments.data || [];

  const revenue = paymentList.reduce(
    (total, payment) => total + Number(payment.amount || 0),
    0
  );

  return {
    totalUsers: users.data.length,
    totalContents: contents.data.length,
    totalPayments: paymentList.length,
    totalRevenue: revenue,
  };
};