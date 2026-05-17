import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button } from "../components/Navbar";

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Cart Kosong</h2>
        <p className="text-gray-400 text-sm mb-6">
          Tambahkan produk dari halaman Produk
        </p>
        <Button onClick={() => navigate("/products")}>Lihat Produk</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">🛒 Cart</h1>
      <p className="text-gray-400 text-sm mb-6">{totalItems} item</p>

      {/* Cart Items */}
      <div className="flex flex-col gap-3 mb-6">
        {cartItems.map((item) => (
          <div
            key={item.product.id}
            className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4 items-center shadow-sm"
          >
            {/* Gambar */}
            <div
              className="w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center p-1 cursor-pointer"
              onClick={() => navigate(`/products/${item.product.id}`)}
            >
              <img
                src={item.product.image}
                alt={item.product.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium text-gray-800 line-clamp-1 cursor-pointer hover:text-emerald-700"
                onClick={() => navigate(`/products/${item.product.id}`)}
              >
                {item.product.title}
              </p>
              <p className="text-emerald-600 font-bold text-sm mt-0.5">
                ${item.product.price}
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-emerald-100 hover:text-emerald-700 disabled:opacity-40 font-bold text-lg flex items-center justify-center"
              >
                −
              </button>
              <span className="w-6 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-emerald-100 hover:text-emerald-700 font-bold text-lg flex items-center justify-center"
              >
                +
              </button>
            </div>

            {/* Subtotal & Remove */}
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-sm text-gray-800">
                ${(item.product.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="text-xs text-red-400 hover:text-red-600 mt-1"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex justify-between mb-2 text-sm text-gray-500">
          <span>Total Item</span>
          <span className="font-medium text-gray-800">{totalItems} item</span>
        </div>
        <div className="flex justify-between mb-5">
          <span className="font-semibold text-gray-700">Total Harga</span>
          <span className="text-emerald-700 font-bold text-xl">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        {/* ShadCN-style Button */}
        <Button className="w-full justify-center py-3 text-base">
          Checkout
        </Button>
      </div>
    </div>
  );
}
