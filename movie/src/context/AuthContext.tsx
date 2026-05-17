import { createContext, useContext, useState} from "react";
import type { ReactNode } from "react";
import type { AuthContextType } from "../types";


const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("movie_auth_token")
  );

  const isLoggedIn = token !== null;

  const login = (username: string, password: string): boolean => {
    if (username === "user" && password === "movie123") {
      const fakeToken = "movie-token-" + Date.now();
      localStorage.setItem("movie_auth_token", fakeToken);
      setToken(fakeToken);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("movie_auth_token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dalam AuthProvider");
  return ctx;
}
