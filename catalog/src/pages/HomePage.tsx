import { useState, useEffect } from "react";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const url =
          category === "all"
            ? "https://fakestoreapi.com/products"
            : `https://fakestoreapi.com/products/category/${category}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Gagal fetch data");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch {
        setError("Gagal memuat produk. Coba lagi nanti.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Product Catalog</h1>
      <p className="text-gray-500 mb-6">
        Data dari{" "}
        <span className="font-mono text-indigo-600">fakestoreapi.com</span>
      </p>

      {/* Filter Category */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors capitalize ${
              category === cat
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-gray-600 border-gray-300 hover:border-indigo-400"
            }`}
          >
            {cat === "all" ? "Semua" : cat}
          </button>
        ))}
      </div>

      {loading && (
        <div className="text-center py-20 text-gray-400 text-xl">
          Loading produk...
        </div>
      )}
      {error && (
        <div className="text-center py-20 text-red-500">{error}</div>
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
