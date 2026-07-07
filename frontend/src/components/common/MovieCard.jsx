function MovieCard({ image, title, year, rating }) {
  return (
    <div className="group cursor-pointer">

      <div className="overflow-hidden rounded-xl">

        <img
          src={image}
          alt={title}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
        />

      </div>

      <div className="mt-3">

        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>

        <div className="flex justify-between text-gray-400 text-sm mt-1">

          <span>{year}</span>

          <span>⭐ {rating}</span>

        </div>

      </div>

    </div>
  );
}

export default MovieCard;