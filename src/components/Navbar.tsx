import { useCart } from "../context/CartContext";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { totalItems } = useCart();

  return (
    <nav className="bg-orange-600 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <span
        className="font-bold text-xl cursor-pointer"
        onClick={() => onNavigate("products")}
      >
        🛒 CartApp
      </span>
      <div className="flex items-center gap-4">
        <button
          onClick={() => onNavigate("products")}
          className={`text-sm hover:underline ${currentPage === "products" ? "font-semibold" : ""}`}
        >
          Produk
        </button>
        <button
          onClick={() => onNavigate("cart")}
          className={`relative text-sm hover:underline ${currentPage === "cart" ? "font-semibold" : ""}`}
        >
          🛒 Cart
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-white text-orange-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
