import avatar from "../../assets/images/movies/avatar.jpg";
import interstellar from "../../assets/images/movies/interstellar.jpg";
import inception from "../../assets/images/movies/inception.jpg";
import johnwick from "../../assets/images/movies/johnwick.jpg";

function ContinueWatching() {
  const movies = [
    {
      title: "Avatar",
      image: avatar,
    },
    {
      title: "Interstellar",
      image: interstellar,
    },
    {
      title: "Inception",
      image: inception,
    },
    {
      title: "John Wick",
      image: johnwick,
    },
  ];

  return (
    <section className="px-10 mt-10">
      <h2 className="text-3xl font-bold text-white mb-6">
        Continue Watching
      </h2>

      <div className="grid grid-cols-4 gap-6">
        {movies.map((movie, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-4">
              <h3 className="text-white text-xl font-bold">
                {movie.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ContinueWatching;