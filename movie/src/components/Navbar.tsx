import { useAuth } from "../context/AuthContext";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <span
        className="font-bold text-xl cursor-pointer"
        onClick={() => onNavigate("home")}
      >
        🎬 MovieList
      </span>
      <div className="flex items-center gap-4 text-sm">
        <button
          onClick={() => onNavigate("home")}
          className={`hover:text-rose-400 transition-colors ${currentPage === "home" ? "text-rose-400 font-semibold" : ""}`}
        >
          Semua Film
        </button>
        <button
          onClick={() => onNavigate("favorites")}
          className={`hover:text-rose-400 transition-colors ${currentPage === "favorites" ? "text-rose-400 font-semibold" : ""}`}
        >
          ❤️ Favorit
        </button>
        {isLoggedIn ? (
          <button
            onClick={() => { logout(); onNavigate("home"); }}
            className="bg-rose-600 px-3 py-1 rounded-lg hover:bg-rose-700"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => onNavigate("login")}
            className="bg-rose-600 px-3 py-1 rounded-lg hover:bg-rose-700"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
