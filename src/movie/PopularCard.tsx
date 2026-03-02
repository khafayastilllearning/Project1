interface Movie {
  id: number;
  title: string;
  backdrop_path?: string;
  vote_average: number;
  release_date?: string;
}

interface Props {
  movie: Movie;
}

function PopularCard({ movie }: Props) {
  const imageUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "https://via.placeholder.com/1920x1080?text=No+Image";

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <div className="relative h-[80vh] w-full">

      <img
        src={imageUrl}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-10 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {movie.title}
        </h1>

        <div className="flex gap-4 text-lg text-gray-300 mb-4">
          <span>⭐ {movie.vote_average.toFixed(1)}</span>
          <span>{year}</span>
        </div>

        <button className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-lg font-semibold w-fit">
          Watch Now
        </button>
      </div>
    </div>
  );
}

export default PopularCard;