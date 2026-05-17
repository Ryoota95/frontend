import React, { useState, useEffect } from "react";
import type { Movie, TVMazeResult } from "../types";
import { useAuth } from "../context/AuthContext";
import MovieCard from "../components/MovieCard";

interface HomePageProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

export default function HomePage({ favorites, onToggleFavorite }: HomePageProps) {
  const { isLoggedIn } = useAuth();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("action");

  const fetchMovies = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
      if (!res.ok) throw new Error("Gagal fetch");
      const data: TVMazeResult[] = await res.json();
      setMovies(data.map((r) => r.show));
    } catch {
      setError("Gagal memuat film. Cek koneksi internet kamu.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies("action");
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) fetchMovies(search.trim());
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-white mb-1">🎬 Movie List</h1>
      <p className="text-gray-400 text-sm mb-6">
        Data dari{" "}
        <span className="font-mono text-rose-400">api.tvmaze.com</span>
        {!isLoggedIn && (
          <span className="ml-2 text-yellow-400">
            (Login untuk tambah favorit)
          </span>
        )}
      </p>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari film..."
          className="flex-1 bg-gray-800 border border-gray-600 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <button
          type="submit"
          className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 text-sm font-medium"
        >
          Cari
        </button>
      </form>

      {loading && (
        <div className="text-center py-20 text-gray-400 text-xl animate-pulse">
          Loading film...
        </div>
      )}
      {error && (
        <div className="text-center py-20 text-red-400">{error}</div>
      )}

      {!loading && !error && (
        <>
          <p className="text-gray-500 text-sm mb-4">{movies.length} film ditemukan</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={favorites.includes(movie.id)}
                onToggleFavorite={onToggleFavorite}
                isLoggedIn={isLoggedIn}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
