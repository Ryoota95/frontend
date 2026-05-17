import type { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  isLoggedIn: boolean;
}

export default function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
  isLoggedIn,
}: MovieCardProps) {
  const cleanSummary = movie.summary
    ? movie.summary.replace(/<[^>]*>/g, "").slice(0, 100) + "..."
    : "Tidak ada deskripsi.";

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-rose-900/30 hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Poster */}
      <div className="relative h-56 bg-gray-700 overflow-hidden">
        {movie.image ? (
          <img
            src={movie.image.medium}
            alt={movie.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500 text-4xl">
            🎬
          </div>
        )}
        {movie.rating.average && (
          <span className="absolute top-2 right-2 bg-black/70 text-yellow-400 text-xs px-2 py-1 rounded-full font-bold">
            ⭐ {movie.rating.average}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-white text-sm mb-1 line-clamp-1">
          {movie.name}
        </h3>
        <div className="flex gap-1 flex-wrap mb-2">
          {movie.genres.slice(0, 2).map((g) => (
            <span
              key={g}
              className="text-xs bg-rose-900/60 text-rose-300 px-2 py-0.5 rounded-full"
            >
              {g}
            </span>
          ))}
        </div>
        <p className="text-gray-400 text-xs flex-1">{cleanSummary}</p>

        {isLoggedIn && (
          <button
            onClick={() => onToggleFavorite(movie.id)}
            className={`mt-3 w-full py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isFavorite
                ? "bg-rose-600 text-white hover:bg-rose-700"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {isFavorite ? "❤️ Favorit" : "🤍 Tambah Favorit"}
          </button>
        )}
      </div>
    </div>
  );
}
