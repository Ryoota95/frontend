import { useState, useEffect } from "react";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products?limit=12");
        if (!res.ok) throw new Error("Gagal fetch");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch {
        setError("Gagal memuat produk.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">Daftar Produk</h1>
      <p className="text-gray-400 text-sm mb-6">
        Klik <strong>Add to Cart</strong> untuk menambah produk ke keranjang
      </p>

      {loading && (
        <div className="text-center py-20 text-gray-400 animate-pulse text-xl">
          Loading produk...
        </div>
      )}
      {error && (
        <div className="text-center py-20 text-red-400">{error}</div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
