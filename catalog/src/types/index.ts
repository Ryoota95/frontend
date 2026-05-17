export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface AuthContextType {
  isLoggedIn: boolean;
  token: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}
