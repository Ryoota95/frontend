import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            {/* Basic Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />

            {/* Dynamic Route - :id berubah sesuai produk yang dipilih */}
            <Route path="/products/:id" element={<ProductDetailPage />} />

            {/* Fallback 404 */}
            <Route
              path="*"
              element={
                <div className="text-center py-20">
                  <p className="text-5xl mb-4">404</p>
                  <p className="text-gray-500">Halaman tidak ditemukan</p>
                </div>
              }
            />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
