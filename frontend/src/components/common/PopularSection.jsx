import MovieCard from "./MovieCard";

function PopularSection() {
  const movies = [
    {
      title: "The Dark Knight",
      year: "2008",
      rating: "9.0",
      image: "https://picsum.photos/300/450?5",
    },
    {
      title: "Joker",
      year: "2019",
      rating: "8.5",
      image: "https://picsum.photos/300/450?6",
    },
    {
      title: "Dune",
      year: "2024",
      rating: "8.8",
      image: "https://picsum.photos/300/450?7",
    },
    {
      title: "Top Gun Maverick",
      year: "2022",
      rating: "8.6",
      image: "https://picsum.photos/300/450?8",
    },
  ];

  return (
    <section className="bg-black py-10">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-white mb-10">
          🎬 Popular Movies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <MovieCard key={movie.title} {...movie} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default PopularSection;