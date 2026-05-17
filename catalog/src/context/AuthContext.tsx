import { createContext, useContext, useState} from "react";
import type { ReactNode } from "react";
import type { AuthContextType } from "../types";


const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("auth_token")
  );

  const isLoggedIn = token !== null;

  const login = (username: string, password: string): boolean => {
    if (username === "admin" && password === "admin123") {
      const fakeToken = "fake-jwt-token-" + Date.now();
      localStorage.setItem("auth_token", fakeToken);
      setToken(fakeToken);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth harus dipakai dalam AuthProvider");
  return context;
}
