import { useNavigate } from "react-router-dom";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";
import { Button } from "./Navbar";

// ShadCN-style Card
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow flex flex-col overflow-hidden">
      {children}
    </div>
  );
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  const inCart = cartItems.find((i) => i.product.id === product.id);

  return (
    <Card>
      {/* Gambar */}
      <div
        className="h-44 bg-gray-50 flex items-center justify-center p-4 cursor-pointer"
        onClick={() => navigate(`/products/${product.id}`)}
      >
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain hover:scale-105 transition-transform"
        />
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-emerald-600 capitalize mb-1 font-medium">
          {product.category}
        </span>
        <h3
          className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1 cursor-pointer hover:text-emerald-700"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          {product.title}
        </h3>
        <div className="flex items-center justify-between mt-2 mb-3">
          <span className="text-emerald-700 font-bold text-base">
            ${product.price}
          </span>
          <span className="text-xs text-yellow-500">
            ⭐ {product.rating.rate} ({product.rating.count})
          </span>
        </div>

        <div className="flex gap-2">
          {/* ShadCN-style Button */}
          <Button
            variant="outline"
            onClick={() => navigate(`/products/${product.id}`)}
            className="flex-1 justify-center"
          >
            Detail
          </Button>
          <Button
            onClick={() => addToCart(product)}
            className="flex-1 justify-center"
          >
            {inCart ? `+1 (${inCart.quantity})` : "Add to Cart"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
