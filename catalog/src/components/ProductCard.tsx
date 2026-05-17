import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="h-48 bg-gray-50 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full w-fit mb-2 capitalize">
          {product.category}
        </span>
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 flex-1">
          {product.title}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-indigo-600 font-bold text-lg">
            ${product.price}
          </span>
          <span className="text-xs text-yellow-500">
            ⭐ {product.rating.rate} ({product.rating.count})
          </span>
        </div>
      </div>
    </div>
  );
}
