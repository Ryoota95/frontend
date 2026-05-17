import { useAuth } from "../context/AuthContext";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate("home");
  };

  return (
    <nav className="bg-indigo-700 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <span
        className="font-bold text-xl cursor-pointer"
        onClick={() => onNavigate("home")}
      >
        🛍️ ProductCatalog
      </span>
      <div className="flex items-center gap-4">
        <button
          onClick={() => onNavigate("home")}
          className={`hover:underline ${currentPage === "home" ? "font-semibold" : ""}`}
        >
          Produk
        </button>
        <button
          onClick={() => onNavigate("dashboard")}
          className={`hover:underline ${currentPage === "dashboard" ? "font-semibold" : ""}`}
        >
          Dashboard
        </button>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-white text-indigo-700 px-3 py-1 rounded-lg font-medium hover:bg-indigo-100"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => onNavigate("login")}
            className="bg-white text-indigo-700 px-3 py-1 rounded-lg font-medium hover:bg-indigo-100"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
