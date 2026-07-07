import MovieCard from "./MovieCard";

function TVShowsSection() {
  const shows = [
    {
      title: "Stranger Things",
      year: "2025",
      rating: "8.9",
      image: "https://picsum.photos/300/450?9",
    },
    {
      title: "Wednesday",
      year: "2022",
      rating: "8.3",
      image: "https://picsum.photos/300/450?10",
    },
    {
      title: "The Boys",
      year: "2024",
      rating: "8.7",
      image: "https://picsum.photos/300/450?11",
    },
    {
      title: "Dark",
      year: "2020",
      rating: "8.8",
      image: "https://picsum.photos/300/450?12",
    },
  ];

  return (
    <section className="bg-black py-10">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-white mb-10">
          📺 TV Shows
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {shows.map((show) => (
            <MovieCard key={show.title} {...show} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default TVShowsSection;