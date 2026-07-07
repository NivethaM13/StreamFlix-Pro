function GenresSection() {
  const genres = [
    "Action",
    "Comedy",
    "Drama",
    "Sci-Fi",
    "Thriller",
    "Romance",
  ];

  return (
    <section className="px-10 mt-14 mb-14">
      <h2 className="text-3xl font-bold text-white mb-6">
        Browse by Genre
      </h2>

      <div className="flex flex-wrap gap-4">
        {genres.map((genre, index) => (
          <button
            key={index}
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full text-white"
          >
            {genre}
          </button>
        ))}
      </div>
    </section>
  );
}

export default GenresSection;