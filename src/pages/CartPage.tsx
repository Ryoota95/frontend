import { useCart } from "../context/CartContext";
import CartItemCard from "../components/CartItemCard";

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { cartItems, totalPrice, totalItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="text-5xl mb-4">🛒</p>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Cart kamu kosong
        </h2>
        <p className="text-gray-400 text-sm mb-6">
          Tambahkan produk dari halaman Produk
        </p>
        <button
          onClick={() => onNavigate("products")}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 font-medium"
        >
          Lihat Produk
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">🛒 Cart</h1>
      <p className="text-gray-400 text-sm mb-6">
        {totalItems} item dalam cart
      </p>

      {/* Cart Items */}
      <div className="flex flex-col gap-3 mb-6">
        {cartItems.map((item) => (
          <CartItemCard key={item.product.id} item={item} />
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow p-5 border-t-4 border-orange-500">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-500 text-sm">Total Item</span>
          <span className="font-semibold">{totalItems} item</span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-500 text-sm">Total Harga</span>
          <span className="text-orange-600 font-bold text-xl">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
          Checkout
        </button>
      </div>
    </div>
  );
}
