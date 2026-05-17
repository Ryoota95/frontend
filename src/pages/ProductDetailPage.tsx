import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";
import { Button } from "../components/Navbar";

export default function ProductDetailPage() {
  // useParams ambil :id dari URL /products/:id
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Produk tidak ditemukan");
        const data: Product = await res.json();
        setProduct(data);
      } catch {
        setError("Produk tidak ditemukan.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-400 animate-pulse text-xl">
        Loading produk...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-gray-500 mb-6">{error}</p>
        <Button onClick={() => navigate("/products")}>Kembali ke Produk</Button>
      </div>
    );
  }

  const inCart = cartItems.find((i) => i.product.id === product.id);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate("/products")}
        className="text-sm text-emerald-600 hover:text-emerald-800 mb-6 flex items-center gap-1 font-medium"
      >
        ← Kembali ke Produk
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Gambar */}
          <div className="bg-gray-50 flex items-center justify-center p-10 h-80 md:h-auto">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-64 w-full object-contain"
            />
          </div>

          {/* Detail Info */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium capitalize">
                {product.category}
              </span>
              <h1 className="text-2xl font-bold text-gray-900 mt-4 mb-3">
                {product.title}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-emerald-700">
                  ${product.price}
                </span>
                <span className="text-sm text-yellow-500">
                  ⭐ {product.rating.rate}
                </span>
                <span className="text-xs text-gray-400">
                  ({product.rating.count} ulasan)
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Action Buttons — ShadCN-style */}
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => addToCart(product)}
                className="flex-1 justify-center py-3"
              >
                {inCart ? `🛒 Tambah Lagi (${inCart.quantity})` : "🛒 Add to Cart"}
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/cart")}
                className="justify-center py-3"
              >
                Lihat Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
