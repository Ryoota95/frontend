import type { Product } from "../types";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, loadingIds, cartItems } = useCart();
  const isLoading = loadingIds.includes(product.id);
  const inCart = cartItems.find((i) => i.product.id === product.id);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow flex flex-col overflow-hidden">
      <div className="h-44 bg-gray-50 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-orange-500 capitalize mb-1">
          {product.category}
        </span>
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">
          {product.title}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-orange-600 font-bold">${product.price}</span>
          {inCart && (
            <span className="text-xs text-green-600 font-medium">
              ✓ {inCart.quantity} di cart
            </span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          disabled={isLoading}
          className={`mt-3 w-full py-2 rounded-lg text-sm font-medium transition-all ${
            isLoading
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-orange-500 text-white hover:bg-orange-600 active:scale-95"
          }`}
        >
          {isLoading ? "Menambahkan..." : inCart ? "Tambah Lagi" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
