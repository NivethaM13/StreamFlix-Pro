import MovieCard from "./MovieCard";

function TrendingSection() {

  const movies = [
    {
      title: "Inception",
      year: "2010",
      rating: "8.8",
      image: "https://picsum.photos/300/450?1",
    },
    {
      title: "Interstellar",
      year: "2014",
      rating: "8.7",
      image: "https://picsum.photos/300/450?2",
    },
    {
      title: "Avatar",
      year: "2022",
      rating: "8.1",
      image: "https://picsum.photos/300/450?3",
    },
    {
      title: "John Wick",
      year: "2023",
      rating: "8.4",
      image: "https://picsum.photos/300/450?4",
    },
  ];

  return (
    <section className="bg-black py-20">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-white mb-10">
          🔥 Trending Now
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

export default TrendingSection;