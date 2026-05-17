import { useState, useEffect } from "react";
import type { Movie } from "../types";
import { useAuth } from "../context/AuthContext";
import MovieCard from "../components/MovieCard";

interface FavoritesPageProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

export default function FavoritesPage({ favorites, onToggleFavorite }: FavoritesPageProps) {
  const { token } = useAuth();
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (favorites.length === 0) {
      setLoading(false);
      return;
    }

    const fetchFavorites = async () => {
      try {
        const results = await Promise.all(
          favorites.map((id) =>
            fetch(`https://api.tvmaze.com/shows/${id}`).then((r) => r.json())
          )
        );
        setFavoriteMovies(results);
      } catch {
        console.error("Gagal fetch favorit");
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [favorites]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-white mb-1">❤️ Favorit Kamu</h1>
      <p className="text-gray-400 text-sm mb-2">
        Halaman ini dilindungi Private Route
      </p>
      <div className="bg-green-900/30 border border-green-700 rounded-lg px-4 py-2 text-xs text-green-300 mb-6 font-mono">
        Token: {token}
      </div>

      {loading && (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      )}

      {!loading && favorites.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-xl mb-2">Belum ada film favorit</p>
          <p className="text-gray-600 text-sm">
            Tambahkan film dari halaman Semua Film
          </p>
        </div>
      )}

      {!loading && favoriteMovies.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              isLoggedIn={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
