function HeroBanner() {
  return (
    <section
      className="h-[500px] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
      }}
    >
      <div className="bg-black/60 w-full h-full flex items-center">

        <div className="ml-16 max-w-2xl">

          <h1 className="text-6xl font-bold text-white mb-6">
            Unlimited Movies,
            <br />
            TV Shows & More
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Watch anywhere. Cancel anytime.
          </p>

          <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg text-white font-bold">
            Start Watching
          </button>

        </div>

      </div>
    </section>
  );
}

export default HeroBanner;