import type { CartItem } from "../types";
import { useCart } from "../context/CartContext";

interface CartItemCardProps {
  item: CartItem;
}

export default function CartItemCard({ item }: CartItemCardProps) {
  const { updateQuantity, removeItem, loadingIds } = useCart();
  const isLoading = loadingIds.includes(item.product.id);

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border p-4 flex gap-4 items-center transition-opacity ${
        isLoading ? "opacity-60" : "opacity-100"
      }`}
    >
      {/* Gambar produk */}
      <div className="w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center p-1">
        <img
          src={item.product.image}
          alt={item.product.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 line-clamp-1">
          {item.product.title}
        </p>
        <p className="text-orange-600 font-bold text-sm mt-0.5">
          ${item.product.price}
        </p>
        {isLoading && (
          <p className="text-xs text-orange-400 animate-pulse mt-0.5">
            memperbarui...
          </p>
        )}
      </div>

      {/* Quantity Control */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          disabled={isLoading || item.quantity <= 1}
          className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 disabled:opacity-40 disabled:cursor-not-allowed font-bold text-lg leading-none"
        >
          −
        </button>
        <span className="w-6 text-center font-semibold text-gray-800">
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          disabled={isLoading}
          className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 disabled:opacity-40 disabled:cursor-not-allowed font-bold text-lg leading-none"
        >
          +
        </button>
      </div>

      {/* Subtotal + Remove */}
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-bold text-gray-800">
          ${(item.product.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={() => removeItem(item.product.id)}
          disabled={isLoading}
          className="text-xs text-red-400 hover:text-red-600 mt-1 disabled:cursor-not-allowed"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}
