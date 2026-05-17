import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const navigate = (page: string) => setCurrentPage(page);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "login":
        return <LoginPage onNavigate={navigate} />;
      case "dashboard":
        return (
          <PrivateRoute onRedirect={() => navigate("login")}>
            <DashboardPage />
          </PrivateRoute>
        );
      default:
        return <HomePage />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar currentPage={currentPage} onNavigate={navigate} />
        {renderPage()}
      </div>
    </AuthProvider>
  );
}
