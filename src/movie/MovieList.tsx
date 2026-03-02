import { useRef } from "react";
import MovieCard from "./MovieCard";
import PopularCard from "./PopularCard";

type Movie = {
  id: number;
  title: string;
  backdrop_path?: string;
  poster_path: string;
  vote_average: number;
  release_date?: string;
};

type Props = {
  movies: Movie[];
  showHero?: boolean;
};

function MovieList({ movies, showHero = false }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!movies || movies.length === 0) return null;

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: dir === "left" ? -window.innerWidth : window.innerWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full">

      {showHero && (
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
          >
            {movies.map(movie => (
              <div key={movie.id} className="min-w-full snap-center">
                <PopularCard movie={movie} />
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll("left")}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 px-4 py-2 rounded-full"
          >
            ◀
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 px-4 py-2 rounded-full"
          >
            ▶
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieList;