import { useEffect } from "react";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

interface PrivateRouteProps {
  children: ReactNode;
  onRedirect: () => void;
}

export default function PrivateRoute({ children, onRedirect }: PrivateRouteProps) {
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    if (!isLoggedIn) onRedirect();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Kamu harus login dulu!</p>
          <button
            onClick={onRedirect}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Ke Halaman Login
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
