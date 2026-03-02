import { useEffect, useState } from "react";
import MovieList from "../movie/MovieList";
import Navbar from "../components/Navbar";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
}

function MainLayout() {
  const API_KEY = import.meta.env.VITE_TMDB_KEY;

  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const topRes = await fetch(
          `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
        );
        const topData = await topRes.json();
        setTopRated(topData.results);

        const nowRes = await fetch(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`
        );
        const nowData = await nowRes.json();
        setNowPlaying(nowData.results);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="bg-[#0a0a0c] text-white min-h-screen">
      <Navbar />

      {/* Section 1 - Top Rated (Hero aktif) */}
      <MovieList movies={topRated.slice(0, 6)} showHero />

      {/* Section 2 - Now Playing (Grid saja) */}
      <div className="px-6">
        <h2 className="text-2xl font-semibold mt-10 mb-6">
          Now Playing
        </h2>
        <MovieList movies={nowPlaying} />
      </div>
    </div>
  );
}

export default MainLayout;