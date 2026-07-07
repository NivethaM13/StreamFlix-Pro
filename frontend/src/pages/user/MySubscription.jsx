function MySubscription() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-zinc-900 p-10 rounded-2xl text-center">
        <h1 className="text-4xl font-bold text-white mb-6">
          My Subscription
        </h1>

        <p className="text-gray-300 text-xl">
          No active subscription found.
        </p>
      </div>
    </div>
  );
}

export default MySubscription;