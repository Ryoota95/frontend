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
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400 text-lg">🔒 Halaman ini khusus member!</p>
        <button
          onClick={onRedirect}
          className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700"
        >
          Login Dulu
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
