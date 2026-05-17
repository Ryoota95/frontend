export interface Movie {
  id: number;
  name: string;
  summary: string;
  genres: string[];
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
  status: string;
  premiered: string | null;
  language: string;
}

export interface TVMazeResult {
  score: number;
  show: Movie;
}

export interface AuthContextType {
  isLoggedIn: boolean;
  token: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}
