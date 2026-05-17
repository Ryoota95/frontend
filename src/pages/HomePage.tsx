import { useNavigate } from "react-router-dom";
import { Button } from "../components/Navbar";

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    { emoji: "🚀", title: "React Router", desc: "Routing multi-halaman tanpa reload" },
    { emoji: "🎨", title: "Tailwind CSS", desc: "Styling cepat dengan utility classes" },
    { emoji: "🧩", title: "ShadCN UI", desc: "Komponen UI yang customizable" },
    { emoji: "🛒", title: "Cart Context", desc: "Global state management untuk cart" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      {/* Hero */}
      <div className="text-center mb-16">
        <span className="text-6xl mb-5 block">🛍️</span>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Belanja di{" "}
          <span className="text-emerald-700">ShopReact</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
          E-Commerce Store sederhana dengan React Router, Tailwind CSS, dan ShadCN UI.
        </p>
        {/* ShadCN-style Buttons */}
        <div className="flex gap-3 justify-center">
          <Button onClick={() => navigate("/products")} className="px-6 py-3 text-base">
            Lihat Produk →
          </Button>
          <Button variant="outline" onClick={() => navigate("/cart")} className="px-6 py-3 text-base">
            🛒 Lihat Cart
          </Button>
        </div>
      </div>

      {/* Features */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">
          Teknologi yang Dipakai
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-xl border border-gray-200 p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mb-3 block">{f.emoji}</span>
              <h3 className="font-bold text-gray-800 mb-1">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
