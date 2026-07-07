function HeroSection() {
  return (
    <section
      className="h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1920')",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-10">

        <h1 className="text-7xl font-extrabold text-white leading-tight">
          Unlimited Movies,
          <br />
          TV Shows & More
        </h1>

        <p className="mt-6 text-xl text-gray-300 max-w-xl">
          Watch anywhere. Cancel anytime.
          Enjoy thousands of blockbuster movies,
          exclusive originals and premium entertainment.
        </p>

        <div className="mt-10 flex gap-5">

          <button className="bg-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition">
            Get Started
          </button>

          <button className="bg-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-600 transition">
            Browse Movies
          </button>

        </div>

      </div>
    </section>
  );
}

export default HeroSection;