function GenreSection() {
  const genres = [
    "🎬 Action",
    "😂 Comedy",
    "❤️ Romance",
    "👻 Horror",
    "🚀 Sci-Fi",
    "🧙 Fantasy",
    "🕵️ Thriller",
    "🎭 Drama",
  ];

  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-white mb-10">
          Browse by Genre
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {genres.map((genre) => (
            <div
              key={genre}
              className="bg-zinc-900 hover:bg-red-600 transition duration-300 rounded-xl p-8 text-center cursor-pointer shadow-lg"
            >
              <h3 className="text-white text-xl font-semibold">
                {genre}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default GenreSection;