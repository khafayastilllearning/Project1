interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date?: string;
}

interface Props {
  movie: Movie;
}

function MovieCard({ movie }: Props) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <div className="group relative cursor-pointer">
      <img
        src={imageUrl}
        alt={movie.title}
        className="rounded-lg w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 rounded-lg flex flex-col justify-end p-4">
        <h3 className="text-white font-semibold text-lg line-clamp-2">
          {movie.title}
        </h3>

        <div className="flex justify-between text-sm text-gray-300 mt-2">
          <span>⭐ {movie.vote_average.toFixed(1)}</span>
          <span>{year}</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;