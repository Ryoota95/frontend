import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import FavoritesPage from "./pages/FavoritesPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("movie_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const navigate = (page: string) => setCurrentPage(page);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      localStorage.setItem("movie_favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage favorites={favorites} onToggleFavorite={toggleFavorite} />;
      case "login":
        return <LoginPage onNavigate={navigate} />;
      case "favorites":
        return (
          <PrivateRoute onRedirect={() => navigate("login")}>
            <FavoritesPage favorites={favorites} onToggleFavorite={toggleFavorite} />
          </PrivateRoute>
        );
      default:
        return <HomePage favorites={favorites} onToggleFavorite={toggleFavorite} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900">
        <Navbar currentPage={currentPage} onNavigate={navigate} />
        {renderPage()}
      </div>
    </AuthProvider>
  );
}
