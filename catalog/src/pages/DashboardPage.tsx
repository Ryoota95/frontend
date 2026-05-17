import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import type { Product } from "../types";

export default function DashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ totalProducts: 0, categories: 0 });

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then((data: Product[]) => {
        const cats = new Set(data.map((p) => p.category));
        setStats({ totalProducts: data.length, categories: cats.size });
      });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">Dashboard</h1>
      <p className="text-gray-400 text-sm mt-1 mb-6">
        Halaman khusus user login (Private Route)
      </p>

      {/* Token Info */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
        <p className="text-sm font-medium text-green-700 mb-1">
          ✅ Kamu berhasil login!
        </p>
        <p className="text-xs text-green-600 font-mono break-all">
          Token: {token}
        </p>
        <p className="text-xs text-green-500 mt-1">
          Token tersimpan di Local Storage
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-indigo-500">
          <p className="text-gray-500 text-sm">Total Produk</p>
          <p className="text-4xl font-bold text-indigo-600 mt-1">
            {stats.totalProducts}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-purple-500">
          <p className="text-gray-500 text-sm">Kategori</p>
          <p className="text-4xl font-bold text-purple-600 mt-1">
            {stats.categories}
          </p>
        </div>
      </div>

      {/* Konsep */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold text-gray-700 mb-3">
          📚 Konsep yang Dipelajari
        </h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>✅ <strong>AuthContext</strong> — Global state untuk auth</li>
          <li>✅ <strong>Private Route</strong> — Proteksi halaman dengan cek token</li>
          <li>✅ <strong>Local Storage</strong> — Simpan token login</li>
          <li>✅ <strong>Fetch API</strong> — Ambil data dari external API</li>
          <li>✅ <strong>Tailwind CSS</strong> — Styling dengan utility classes</li>
        </ul>
      </div>
    </div>
  );
}
