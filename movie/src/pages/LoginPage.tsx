import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const { login, isLoggedIn } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoggedIn) onNavigate("home");
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      onNavigate("home");
    } else {
      setError("Login gagal! Coba: user / movie123");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 rounded-2xl p-8 w-full max-w-sm border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-1">🔐 Login</h2>
        <p className="text-sm text-gray-400 mb-6">
          Simulasi login + simpan token di Local Storage
        </p>

        {error && (
          <div className="bg-red-900/40 border border-red-700 text-red-300 text-sm px-3 py-2 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="user"
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="movie123"
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>
          <button
            type="submit"
            className="bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 mt-1"
          >
            Login
          </button>
        </form>

        <div className="mt-4 p-3 bg-gray-700 rounded-lg text-xs text-gray-300">
          💡 <strong>Hint:</strong> user:{" "}
          <code className="text-rose-400">user</code> / password:{" "}
          <code className="text-rose-400">movie123</code>
        </div>
      </div>
    </div>
  );
}
