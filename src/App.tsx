import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("products");

  const navigate = (page: string) => setCurrentPage(page);

  const renderPage = () => {
    switch (currentPage) {
      case "products":
        return <ProductsPage />;
      case "cart":
        return <CartPage onNavigate={navigate} />;
      default:
        return <ProductsPage />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar currentPage={currentPage} onNavigate={navigate} />
        {renderPage()}
      </div>
    </CartProvider>
  );
}
